import List "mo:core/List";
import Nat "mo:core/Nat";
import Common "../types/common";
import T "../types/inventory";
import AuditT "../types/audit";
import Lib "../lib/inventory";

mixin (
  vendors : List.List<T.Vendor>,
  products : List.List<T.Product>,
  batches : List.List<T.InventoryBatch>,
  purchaseOrders : List.List<T.PurchaseOrder>,
  staffInventories : List.List<T.StaffInventory>,
  stockTransfers : List.List<T.StockTransfer>,
  auditLogs : List.List<AuditT.AuditLog>,
) {

  // ─────────────────────────────────────────────
  // VENDOR
  // ─────────────────────────────────────────────

  public shared ({ caller }) func createVendor(v : T.Vendor) : async Common.Result<T.Vendor, Text> {
    let result = Lib.createVendor(vendors, v);
    switch result {
      case (#ok(created)) {
        Lib.logAudit(auditLogs, v.distributorId, caller.toText(), "VENDOR_CREATED", "Vendor", created.id, "name=" # created.name);
      };
      case (#err(_)) {};
    };
    result
  };

  public query func getVendors(distributorId : Text) : async [T.Vendor] {
    Lib.getVendors(vendors, distributorId)
  };

  public shared ({ caller }) func updateVendor(v : T.Vendor) : async Common.Result<T.Vendor, Text> {
    let result = Lib.updateVendor(vendors, v);
    switch result {
      case (#ok(updated)) {
        Lib.logAudit(auditLogs, v.distributorId, caller.toText(), "VENDOR_UPDATED", "Vendor", updated.id, "name=" # updated.name);
      };
      case (#err(_)) {};
    };
    result
  };

  public shared ({ caller }) func deleteVendor(id : Text, distributorId : Text) : async Common.Result<Bool, Text> {
    let result = Lib.deleteVendor(vendors, id);
    switch result {
      case (#ok(_)) {
        Lib.logAudit(auditLogs, distributorId, caller.toText(), "VENDOR_DELETED", "Vendor", id, "soft_delete");
      };
      case (#err(_)) {};
    };
    result
  };

  // ─────────────────────────────────────────────
  // PRODUCT
  // ─────────────────────────────────────────────

  public shared ({ caller }) func createProduct(p : T.Product) : async Common.Result<T.Product, Text> {
    let result = Lib.createProduct(products, p);
    switch result {
      case (#ok(created)) {
        Lib.logAudit(auditLogs, p.distributorId, caller.toText(), "PRODUCT_CREATED", "Product", created.id, "sku=" # created.sku);
      };
      case (#err(_)) {};
    };
    result
  };

  public query func getProducts(distributorId : Text) : async [T.Product] {
    Lib.getProducts(products, distributorId)
  };

  public shared ({ caller }) func updateProduct(p : T.Product) : async Common.Result<T.Product, Text> {
    let result = Lib.updateProduct(products, p);
    switch result {
      case (#ok(updated)) {
        Lib.logAudit(auditLogs, p.distributorId, caller.toText(), "PRODUCT_UPDATED", "Product", updated.id, "sku=" # updated.sku);
      };
      case (#err(_)) {};
    };
    result
  };

  // ─────────────────────────────────────────────
  // PURCHASE ORDER
  // ─────────────────────────────────────────────

  public shared ({ caller }) func receivePurchaseOrder(po : T.PurchaseOrder) : async Common.Result<T.PurchaseOrder, Text> {
    let result = Lib.receivePurchaseOrder(batches, purchaseOrders, vendors, po);
    switch result {
      case (#ok(received)) {
        Lib.logAudit(auditLogs, po.distributorId, caller.toText(), "PO_RECEIVED", "PurchaseOrder", received.id, "vendorId=" # received.vendorId);
      };
      case (#err(_)) {};
    };
    result
  };

  // ─────────────────────────────────────────────
  // MASTER INVENTORY
  // ─────────────────────────────────────────────

  public query func getMasterInventory(distributorId : Text) : async [T.MasterInventoryItem] {
    Lib.getMasterInventory(batches, distributorId)
  };

  // ─────────────────────────────────────────────
  // STAFF INVENTORY
  // ─────────────────────────────────────────────

  public query func getStaffInventory(staffUserId : Text) : async [T.StaffInventory] {
    Lib.getStaffInventory(staffInventories, staffUserId)
  };

  public query func getAllStaffInventories(distributorId : Text) : async [(Text, [T.StaffInventory])] {
    Lib.getAllStaffInventories(staffInventories, distributorId)
  };

  // ─────────────────────────────────────────────
  // STOCK ISSUE
  // ─────────────────────────────────────────────

  public shared ({ caller }) func issueStock(transfer : T.StockTransfer) : async Common.Result<T.StockTransfer, Text> {
    let result = Lib.issueStock(batches, staffInventories, stockTransfers, transfer);
    switch result {
      case (#ok(stored)) {
        Lib.logAudit(
          auditLogs,
          stored.distributorId,
          caller.toText(),
          "STOCK_ISSUED",
          "StockTransfer",
          stored.id,
          "toStaff=" # stored.toStaffUserId,
        );
      };
      case (#err(_)) {};
    };
    result
  };

  public query func getStockTransfers(distributorId : Text) : async [T.StockTransfer] {
    Lib.getStockTransfers(stockTransfers, distributorId)
  };

  // ─────────────────────────────────────────────
  // CSV OPERATIONS
  // ─────────────────────────────────────────────

  public shared ({ caller }) func importInventoryCSV(data : Text, distributorId : Text, createdBy : Text) : async Common.Result<Nat, Text> {
    let result = Lib.importInventoryCSV(products, data, distributorId, createdBy);
    switch result {
      case (#ok(count)) {
        Lib.logAudit(auditLogs, distributorId, caller.toText(), "INVENTORY_CSV_IMPORTED", "Product", distributorId, "count=" # count.toText());
      };
      case (#err(_)) {};
    };
    result
  };

  public query func exportInventoryCSV(distributorId : Text) : async Text {
    Lib.exportInventoryCSV(products, batches, distributorId)
  };

  public shared ({ caller }) func importVendorsCSV(data : Text, distributorId : Text, createdBy : Text) : async Common.Result<Nat, Text> {
    let result = Lib.importVendorsCSV(vendors, data, distributorId, createdBy);
    switch result {
      case (#ok(count)) {
        Lib.logAudit(auditLogs, distributorId, caller.toText(), "VENDORS_CSV_IMPORTED", "Vendor", distributorId, "count=" # count.toText());
      };
      case (#err(_)) {};
    };
    result
  };

  public query func exportVendorsCSV(distributorId : Text) : async Text {
    Lib.exportVendorsCSV(vendors, distributorId)
  };
};
