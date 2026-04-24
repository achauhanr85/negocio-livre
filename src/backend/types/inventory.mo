import Common "common";

module {
  public type UserId = Common.UserId;
  public type DistributorId = Common.DistributorId;
  public type Timestamp = Common.Timestamp;

  public type Vendor = {
    id : Text;
    distributorId : DistributorId;
    name : Text;
    contact : Text;
    phone : Text;
    email : Text;
    taxId : Text;
    isActive : Bool;
    createdAt : Timestamp;
    createdBy : UserId;
    updatedAt : Timestamp;
    updatedBy : UserId;
  };

  public type Product = {
    id : Text;
    distributorId : DistributorId;
    sku : Text;
    name : Text;
    category : Text;
    unitCost : Float;
    isActive : Bool;
    createdAt : Timestamp;
    createdBy : UserId;
  };

  public type InventoryBatch = {
    id : Text;
    productId : Text;
    distributorId : DistributorId;
    vendorId : Text;
    quantity : Nat;
    remainingQty : Nat;
    unitCost : Float;
    receivedAt : Timestamp;
    createdBy : UserId;
  };

  public type MasterInventoryItem = {
    productId : Text;
    distributorId : DistributorId;
    totalQty : Nat;
    avgUnitCost : Float;
  };

  public type StaffInventory = {
    id : Text;
    staffUserId : UserId;
    productId : Text;
    distributorId : DistributorId;
    quantity : Nat;
    updatedAt : Timestamp;
  };

  public type POLineItem = {
    productId : Text;
    quantity : Nat;
    unitCost : Float;
  };

  public type PurchaseOrder = {
    id : Text;
    distributorId : DistributorId;
    vendorId : Text;
    lineItems : [POLineItem];
    totalCost : Float;
    receivedAt : Timestamp;
    createdBy : UserId;
  };

  public type TransferLineItem = {
    productId : Text;
    quantity : Nat;
  };

  public type StockTransfer = {
    id : Text;
    distributorId : DistributorId;
    fromWarehouse : Text;
    toStaffUserId : UserId;
    lineItems : [TransferLineItem];
    note : Text;
    createdAt : Timestamp;
    createdBy : UserId;
  };
};
