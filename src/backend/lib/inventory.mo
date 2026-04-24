import List "mo:core/List";
import Array "mo:core/Array";
import Time "mo:core/Time";
import Int "mo:core/Int";
import Nat "mo:core/Nat";
import Float "mo:core/Float";
import Text "mo:core/Text";
import Common "../types/common";
import T "../types/inventory";
import AuditT "../types/audit";

module {
  public type Vendor = T.Vendor;
  public type Product = T.Product;
  public type InventoryBatch = T.InventoryBatch;
  public type MasterInventoryItem = T.MasterInventoryItem;
  public type StaffInventory = T.StaffInventory;
  public type PurchaseOrder = T.PurchaseOrder;
  public type StockTransfer = T.StockTransfer;
  public type POLineItem = T.POLineItem;
  public type TransferLineItem = T.TransferLineItem;
  public type AuditLog = AuditT.AuditLog;
  public type Result<A, B> = Common.Result<A, B>;

  // --- ID generation ---
  func genId(prefix : Text, seed : Text) : Text {
    let t = Time.now().toText();
    prefix # "-" # t # "-" # seed
  };

  // --- Audit helper ---
  public func logAudit(
    auditLogs : List.List<AuditLog>,
    distributorId : Text,
    userId : Text,
    action : Text,
    entityType : Text,
    entityId : Text,
    details : Text,
  ) {
    let entry : AuditLog = {
      id = genId("audit", action # entityId);
      distributorId;
      userId;
      action;
      entityType;
      entityId;
      details;
      timestamp = Time.now();
    };
    auditLogs.add(entry);
  };

  // ─────────────────────────────────────────────
  // VENDOR CRUD
  // ─────────────────────────────────────────────

  public func createVendor(vendors : List.List<Vendor>, v : Vendor) : Result<Vendor, Text> {
    let dup = vendors.find(func(x : Vendor) : Bool {
      x.name == v.name and x.distributorId == v.distributorId and x.isActive
    });
    switch dup {
      case (?_) { #err("Vendor with this name already exists in the distributor") };
      case null {
        let newV : Vendor = {
          v with
          isActive = true;
          createdAt = Time.now();
          updatedAt = Time.now();
        };
        vendors.add(newV);
        #ok(newV);
      };
    };
  };

  public func getVendors(vendors : List.List<Vendor>, distributorId : Text) : [Vendor] {
    vendors.filter(func(v : Vendor) : Bool {
      v.distributorId == distributorId and v.isActive
    }).toArray()
  };

  public func updateVendor(vendors : List.List<Vendor>, v : Vendor) : Result<Vendor, Text> {
    var found = false;
    vendors.mapInPlace(func(x : Vendor) : Vendor {
      if (x.id == v.id and x.isActive) {
        found := true;
        { x with
          name = v.name;
          contact = v.contact;
          phone = v.phone;
          email = v.email;
          taxId = v.taxId;
          updatedAt = Time.now();
          updatedBy = v.updatedBy;
        }
      } else x
    });
    if (found) {
      switch (vendors.find(func(x : Vendor) : Bool { x.id == v.id })) {
        case (?updated) { #ok(updated) };
        case null { #err("Vendor not found after update") };
      }
    } else {
      #err("Vendor not found or inactive")
    }
  };

  public func deleteVendor(vendors : List.List<Vendor>, id : Text) : Result<Bool, Text> {
    var found = false;
    vendors.mapInPlace(func(v : Vendor) : Vendor {
      if (v.id == id and v.isActive) {
        found := true;
        { v with isActive = false; updatedAt = Time.now() }
      } else v
    });
    if (found) { #ok(true) } else { #err("Vendor not found or already deleted") }
  };

  // ─────────────────────────────────────────────
  // PRODUCT CRUD
  // ─────────────────────────────────────────────

  public func createProduct(products : List.List<Product>, p : Product) : Result<Product, Text> {
    let dup = products.find(func(x : Product) : Bool {
      x.sku == p.sku and x.distributorId == p.distributorId and x.isActive
    });
    switch dup {
      case (?_) { #err("Product with this SKU already exists in the distributor") };
      case null {
        let newP : Product = {
          p with
          isActive = true;
          createdAt = Time.now();
        };
        products.add(newP);
        #ok(newP);
      };
    };
  };

  public func getProducts(products : List.List<Product>, distributorId : Text) : [Product] {
    products.filter(func(p : Product) : Bool {
      p.distributorId == distributorId and p.isActive
    }).toArray()
  };

  public func updateProduct(products : List.List<Product>, p : Product) : Result<Product, Text> {
    var found = false;
    products.mapInPlace(func(x : Product) : Product {
      if (x.id == p.id and x.isActive) {
        found := true;
        { x with
          name = p.name;
          category = p.category;
          unitCost = p.unitCost;
          sku = p.sku;
        }
      } else x
    });
    if (found) {
      switch (products.find(func(x : Product) : Bool { x.id == p.id })) {
        case (?updated) { #ok(updated) };
        case null { #err("Product not found after update") };
      }
    } else {
      #err("Product not found or inactive")
    }
  };

  // ─────────────────────────────────────────────
  // PURCHASE ORDER RECEIVING (FIFO)
  // ─────────────────────────────────────────────

  public func receivePurchaseOrder(
    batches : List.List<InventoryBatch>,
    pos : List.List<PurchaseOrder>,
    vendors : List.List<Vendor>,
    po : PurchaseOrder,
  ) : Result<PurchaseOrder, Text> {
    // Validate vendor exists and is active
    let vendorOk = vendors.find(func(v : Vendor) : Bool {
      v.id == po.vendorId and v.distributorId == po.distributorId and v.isActive
    });
    switch vendorOk {
      case null { return #err("Vendor not found or inactive") };
      case (?_) {};
    };

    let now = Time.now();
    // Create one InventoryBatch per line item
    for (line in po.lineItems.vals()) {
      let batch : InventoryBatch = {
        id = genId("batch", po.id # line.productId);
        productId = line.productId;
        distributorId = po.distributorId;
        vendorId = po.vendorId;
        quantity = line.quantity;
        remainingQty = line.quantity;
        unitCost = line.unitCost;
        receivedAt = now;
        createdBy = po.createdBy;
      };
      batches.add(batch);
    };

    let storedPO : PurchaseOrder = { po with receivedAt = now };
    pos.add(storedPO);
    #ok(storedPO)
  };

  // ─────────────────────────────────────────────
  // MASTER INVENTORY VIEW
  // ─────────────────────────────────────────────

  public func getMasterInventory(
    batches : List.List<InventoryBatch>,
    distributorId : Text,
  ) : [MasterInventoryItem] {
    // Group batches by productId, sum remainingQty, weighted avg cost
    let distBatches = batches.filter(func(b : InventoryBatch) : Bool {
      b.distributorId == distributorId and b.remainingQty > 0
    });

    // Collect unique product IDs
    let productIds = List.empty<Text>();
    distBatches.forEach(func(b : InventoryBatch) {
      let exists = productIds.find(func(pid : Text) : Bool { pid == b.productId });
      switch exists {
        case null { productIds.add(b.productId) };
        case (?_) {};
      }
    });

    productIds.map<Text, MasterInventoryItem>(func(pid : Text) : MasterInventoryItem {
      let productBatches = distBatches.filter(func(b : InventoryBatch) : Bool {
        b.productId == pid
      });
      let totalQty = productBatches.foldLeft(
        0,
        func(acc : Nat, b : InventoryBatch) : Nat { acc + b.remainingQty }
      );
      let totalCostWeight = productBatches.foldLeft(
        0.0,
        func(acc : Float, b : InventoryBatch) : Float {
          acc + (b.unitCost * b.remainingQty.toFloat())
        }
      );
      let avgUnitCost = if (totalQty == 0) { 0.0 } else {
        totalCostWeight / totalQty.toFloat()
      };
      {
        productId = pid;
        distributorId;
        totalQty;
        avgUnitCost;
      }
    }).toArray()
  };

  // ─────────────────────────────────────────────
  // STAFF INVENTORY
  // ─────────────────────────────────────────────

  public func getStaffInventory(
    staffInventories : List.List<StaffInventory>,
    staffUserId : Text,
  ) : [StaffInventory] {
    staffInventories.filter(func(si : StaffInventory) : Bool {
      si.staffUserId == staffUserId
    }).toArray()
  };

  public func getAllStaffInventories(
    staffInventories : List.List<StaffInventory>,
    distributorId : Text,
  ) : [(Text, [StaffInventory])] {
    // Collect unique staffUserIds for this distributor
    let staffIds = List.empty<Text>();
    staffInventories.forEach(func(si : StaffInventory) {
      if (si.distributorId == distributorId) {
        let exists = staffIds.find(func(sid : Text) : Bool { sid == si.staffUserId });
        switch exists {
          case null { staffIds.add(si.staffUserId) };
          case (?_) {};
        }
      }
    });

    staffIds.map<Text, (Text, [StaffInventory])>(func(sid : Text) : (Text, [StaffInventory]) {
      let rows = staffInventories.filter(func(si : StaffInventory) : Bool {
        si.staffUserId == sid and si.distributorId == distributorId
      }).toArray();
      (sid, rows)
    }).toArray()
  };

  // ─────────────────────────────────────────────
  // STOCK ISSUE (FIFO transfer Master → Staff)
  // ─────────────────────────────────────────────

  public func issueStock(
    batches : List.List<InventoryBatch>,
    staffInventories : List.List<StaffInventory>,
    transfers : List.List<StockTransfer>,
    transfer : StockTransfer,
  ) : Result<StockTransfer, Text> {
    let now = Time.now();

    // Process each line item using FIFO
    for (line in transfer.lineItems.vals()) {
      let productId = line.productId;
      var qtyNeeded = line.quantity;

      // Sort batches for this product by receivedAt ascending (FIFO)
      let productBatches = batches.filter(func(b : InventoryBatch) : Bool {
        b.productId == productId and
        b.distributorId == transfer.distributorId and
        b.remainingQty > 0
      });
      let sortedBatches = productBatches.sort(func(a : InventoryBatch, b : InventoryBatch) : { #less; #equal; #greater } {
        Int.compare(a.receivedAt, b.receivedAt)
      });

      // Validate sufficient stock before consuming
      let available = sortedBatches.toArray().foldLeft(
        0,
        func(acc : Nat, b : InventoryBatch) : Nat { acc + b.remainingQty }
      );
      if (available < qtyNeeded) {
        return #err("Insufficient stock for product: " # productId)
      };

      // Consume FIFO
      sortedBatches.forEach(func(batch : InventoryBatch) {
        if (qtyNeeded > 0) {
          let consume = if (batch.remainingQty <= qtyNeeded) { batch.remainingQty } else { qtyNeeded };
          qtyNeeded := qtyNeeded - consume;
          // Update the batch in the master list
          batches.mapInPlace(func(b : InventoryBatch) : InventoryBatch {
            if (b.id == batch.id) {
              { b with remainingQty = b.remainingQty - consume }
            } else b
          });
        }
      });

      // Upsert StaffInventory row
      let existingRow = staffInventories.find(func(si : StaffInventory) : Bool {
        si.staffUserId == transfer.toStaffUserId and
        si.productId == productId and
        si.distributorId == transfer.distributorId
      });
      switch existingRow {
        case (?existing) {
          staffInventories.mapInPlace(func(si : StaffInventory) : StaffInventory {
            if (si.id == existing.id) {
              { si with quantity = si.quantity + line.quantity; updatedAt = now }
            } else si
          });
        };
        case null {
          let newRow : StaffInventory = {
            id = genId("si", transfer.toStaffUserId # productId);
            staffUserId = transfer.toStaffUserId;
            productId;
            distributorId = transfer.distributorId;
            quantity = line.quantity;
            updatedAt = now;
          };
          staffInventories.add(newRow);
        };
      };
    };

    let storedTransfer : StockTransfer = { transfer with createdAt = now };
    transfers.add(storedTransfer);
    #ok(storedTransfer)
  };

  public func getStockTransfers(
    transfers : List.List<StockTransfer>,
    distributorId : Text,
  ) : [StockTransfer] {
    let filtered = transfers.filter(func(t : StockTransfer) : Bool {
      t.distributorId == distributorId
    });
    // Sort by createdAt descending
    filtered.sort(func(a : StockTransfer, b : StockTransfer) : { #less; #equal; #greater } {
      Int.compare(b.createdAt, a.createdAt)
    }).toArray()
  };

  // ─────────────────────────────────────────────
  // CSV OPERATIONS
  // ─────────────────────────────────────────────

  // Parse a single CSV line — split on comma, strip surrounding whitespace
  func splitCsvLine(line : Text) : [Text] {
    let parts = List.empty<Text>();
    let fields = line.split(#char ',');
    for (f in fields) {
      // Remove surrounding spaces and double-quotes
      let cleaned = f.trim(#text " ").replace(#text "\"", "");
      parts.add(cleaned)
    };
    parts.toArray()
  };

  public func importInventoryCSV(
    products : List.List<Product>,
    data : Text,
    distributorId : Text,
    createdBy : Text,
  ) : Result<Nat, Text> {
    let lines = data.split(#char '\n');
    var count = 0;
    var isHeader = true;
    for (line in lines) {
      let trimmed = line.trim(#char ' ');
      if (isHeader) {
        isHeader := false;
      } else if (not trimmed.isEmpty()) {
        let cols = splitCsvLine(trimmed);
        if (cols.size() >= 4) {
          let sku = cols[0];
          let name = cols[1];
          let category = cols[2];
          let unitCostText = cols[3];
          // Skip if SKU already exists
          let exists = products.find(func(p : Product) : Bool {
            p.sku == sku and p.distributorId == distributorId and p.isActive
          });
          switch exists {
            case null {
              let unitCost : Float = switch (Nat.fromText(unitCostText)) {
                case (?n) { n.toFloat() };
                case null { 0.0 };
              };
              let now = Time.now();
              let newP : Product = {
                id = genId("prod", sku # distributorId);
                distributorId;
                sku;
                name;
                category;
                unitCost;
                isActive = true;
                createdAt = now;
                createdBy;
              };
              products.add(newP);
              count += 1;
            };
            case (?_) {};
          };
        }
      }
    };
    #ok(count)
  };

  public func exportInventoryCSV(
    products : List.List<Product>,
    batches : List.List<InventoryBatch>,
    distributorId : Text,
  ) : Text {
    let master = getMasterInventory(batches, distributorId);
    let header = "sku,name,category,unit_cost,total_qty";
    let rows = List.empty<Text>();
    rows.add(header);
    for (item in master.vals()) {
      let prodOpt = products.find(func(p : Product) : Bool {
        p.id == item.productId and p.distributorId == distributorId
      });
      switch prodOpt {
        case (?p) {
          let row = p.sku # "," # p.name # "," # p.category # "," #
            p.unitCost.toText() # "," # item.totalQty.toText();
          rows.add(row)
        };
        case null {};
      }
    };
    rows.values().join("\n")
  };

  public func importVendorsCSV(
    vendors : List.List<Vendor>,
    data : Text,
    distributorId : Text,
    createdBy : Text,
  ) : Result<Nat, Text> {
    let lines = data.split(#char '\n');
    var count = 0;
    var isHeader = true;
    for (line in lines) {
      let trimmed = line.trim(#char ' ');
      if (isHeader) {
        isHeader := false;
      } else if (not trimmed.isEmpty()) {
        let cols = splitCsvLine(trimmed);
        if (cols.size() >= 5) {
          let name = cols[0];
          let contact = cols[1];
          let phone = cols[2];
          let email = cols[3];
          let taxId = cols[4];
          let exists = vendors.find(func(v : Vendor) : Bool {
            v.name == name and v.distributorId == distributorId and v.isActive
          });
          switch exists {
            case null {
              let now = Time.now();
              let newV : Vendor = {
                id = genId("vendor", name # distributorId);
                distributorId;
                name;
                contact;
                phone;
                email;
                taxId;
                isActive = true;
                createdAt = now;
                createdBy;
                updatedAt = now;
                updatedBy = createdBy;
              };
              vendors.add(newV);
              count += 1;
            };
            case (?_) {};
          };
        }
      }
    };
    #ok(count)
  };

  public func exportVendorsCSV(
    vendors : List.List<Vendor>,
    distributorId : Text,
  ) : Text {
    let header = "name,contact,phone,email,tax_id";
    let rows = List.empty<Text>();
    rows.add(header);
    vendors.forEach(func(v : Vendor) {
      if (v.distributorId == distributorId and v.isActive) {
        let row = v.name # "," # v.contact # "," # v.phone # "," # v.email # "," # v.taxId;
        rows.add(row)
      }
    });
    rows.values().join("\n")
  };
};
