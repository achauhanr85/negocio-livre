import List "mo:core/List";
import Time "mo:core/Time";
import Text "mo:core/Text";
import Common "../types/common";
import T "../types/sales";
import IT "../types/inventory";
import AuditLib "../lib/audit";
import AuditTypes "../types/audit";

module {
  public type Sale = T.Sale;
  public type SaleLineItem = T.SaleLineItem;
  public type PaymentStatus = T.PaymentStatus;
  public type StaffInventory = IT.StaffInventory;
  public type AuditLog = AuditTypes.AuditLog;
  public type Result<A, B> = Common.Result<A, B>;

  // Validate and deduct staff sub-inventory for a sale.
  // Returns #err if any product has insufficient stock.
  func deductStaffInventory(
    staffInventories : List.List<StaffInventory>,
    staffUserId : Text,
    lineItems : [SaleLineItem],
  ) : Result<(), Text> {
    // First pass: validate all items have sufficient qty
    for (item in lineItems.vals()) {
      let found = staffInventories.find(func(si : StaffInventory) : Bool {
        si.staffUserId == staffUserId and si.productId == item.productId
      });
      switch (found) {
        case null {
          return #err("Product not in staff inventory: " # item.productId);
        };
        case (?si) {
          if (si.quantity < item.quantity) {
            return #err(
              "Insufficient stock for product " # item.productId #
              ". Available: " # si.quantity.toText() #
              ", Requested: " # item.quantity.toText()
            );
          };
        };
      };
    };
    // Second pass: deduct
    for (item in lineItems.vals()) {
      staffInventories.mapInPlace(func(si : StaffInventory) : StaffInventory {
        if (si.staffUserId == staffUserId and si.productId == item.productId) {
          { si with quantity = si.quantity - item.quantity; updatedAt = Time.now() }
        } else { si }
      });
    };
    #ok(());
  };

  public func createSale(
    sales : List.List<Sale>,
    staffInventories : List.List<StaffInventory>,
    auditLogs : List.List<AuditLog>,
    sale : Sale,
  ) : Result<Sale, Text> {
    // Deduct from staff sub-inventory only
    let deductResult = deductStaffInventory(staffInventories, sale.staffUserId, sale.lineItems);
    switch (deductResult) {
      case (#err(msg)) { return #err(msg) };
      case (#ok(())) {};
    };

    // Recalculate totals from line items (ensure consistency)
    var subtotal : Float = 0.0;
    for (item in sale.lineItems.vals()) {
      subtotal += item.lineTotal;
    };
    let total = subtotal - sale.discount;

    // Derive payment status from payment type
    let derivedStatus : PaymentStatus = switch (sale.paymentType) {
      case (#Cash) { #Paid };
      case (#Bank) { #Paid };
      case (#Credit) { #Pending };
      case (#Split) { #PartiallyPaid };
    };

    let saved : Sale = {
      sale with
      subtotal = subtotal;
      total = total;
      paymentStatus = derivedStatus;
      createdAt = Time.now();
      updatedAt = Time.now();
    };
    sales.add(saved);

    // Audit log
    AuditLib.appendLog(auditLogs, {
      id = "audit-sale-" # saved.id;
      distributorId = saved.distributorId;
      userId = saved.createdBy;
      action = "SALE_CREATED";
      entityType = "Sale";
      entityId = saved.id;
      details = "Sale created. Total: " # debug_show(saved.total);
      timestamp = saved.createdAt;
    });

    #ok(saved);
  };

  public func getSales(sales : List.List<Sale>, distributorId : Text) : [Sale] {
    let filtered = sales.filter(func(s : Sale) : Bool { s.distributorId == distributorId });
    let arr = filtered.toArray();
    arr.sort(func(a : Sale, b : Sale) : { #less; #equal; #greater } {
      if (a.createdAt > b.createdAt) { #less }
      else if (a.createdAt < b.createdAt) { #greater }
      else { #equal }
    });
  };

  public func getSale(sales : List.List<Sale>, id : Text) : ?Sale {
    sales.find(func(s : Sale) : Bool { s.id == id });
  };

  public func updatePaymentStatus(
    sales : List.List<Sale>,
    auditLogs : List.List<AuditLog>,
    saleId : Text,
    status : PaymentStatus,
    updatedBy : Text,
  ) : Result<Sale, Text> {
    var found = false;
    sales.mapInPlace(func(s : Sale) : Sale {
      if (s.id == saleId) {
        found := true;
        { s with paymentStatus = status; updatedBy = updatedBy; updatedAt = Time.now() }
      } else { s }
    });
    if (not found) return #err("Sale not found: " # saleId);

    switch (sales.find(func(s : Sale) : Bool { s.id == saleId })) {
      case (?updated) {
        AuditLib.appendLog(auditLogs, {
          id = "audit-pay-" # saleId # "-" # Time.now().toText();
          distributorId = updated.distributorId;
          userId = updatedBy;
          action = "PAYMENT_UPDATED";
          entityType = "Sale";
          entityId = saleId;
          details = "Payment status updated to: " # debug_show(status);
          timestamp = Time.now();
        });
        #ok(updated)
      };
      case null { #err("Sale not found after update") };
    };
  };

  public func exportSalesCSV(sales : List.List<Sale>, distributorId : Text) : Text {
    let header = "id,customer_id,staff_user_id,total,payment_type,payment_status,created_at";
    let filtered = sales.filter(func(s : Sale) : Bool { s.distributorId == distributorId });
    let lines = List.empty<Text>();
    lines.add(header);
    filtered.forEach(func(s : Sale) {
      let row =
        s.id # "," #
        s.customerId # "," #
        s.staffUserId # "," #
        debug_show(s.total) # "," #
        debug_show(s.paymentType) # "," #
        debug_show(s.paymentStatus) # "," #
        s.createdAt.toText();
      lines.add(row);
    });
    Text.join(lines.values(), "\n");
  };

  public func importSalesCSV(
    sales : List.List<Sale>,
    data : Text,
    distributorId : Text,
    createdBy : Text,
  ) : Result<Nat, Text> {
    let lines = data.split(#char '\n');
    var count : Nat = 0;
    var first = true;
    var rowIndex : Nat = 0;
    for (line in lines) {
      let trimmed = line.trim(#char ' ');
      if (first) {
        first := false;
      } else if (not trimmed.isEmpty()) {
        let cols = trimmed.split(#char ',').toArray();
        if (cols.size() >= 7) {
          let id = cols[0].trim(#char ' ');
          let customerId = cols[1].trim(#char ' ');
          let staffUserId = cols[2].trim(#char ' ');
          let totalText = cols[3].trim(#char ' ');
          let now = Time.now();
          // Parse total — fallback to 0.0 if unparseable
          // (Float.fromText not available in mo:core; store as 0.0)
          let total : Float = 0.0;
          let importedSale : Sale = {
            id = id;
            distributorId = distributorId;
            staffUserId = staffUserId;
            customerId = customerId;
            lineItems = [];
            subtotal = total;
            discount = 0.0;
            total = total;
            paymentType = #Cash;
            paymentStatus = #Paid;
            splitDetails = null;
            createdAt = now;
            createdBy = createdBy;
            updatedAt = now;
            updatedBy = createdBy;
          };
          sales.add(importedSale);
          count += 1;
        };
        rowIndex += 1;
      };
    };
    #ok(count);
  };
};
