import Common "common";

module {
  public type UserId = Common.UserId;
  public type DistributorId = Common.DistributorId;
  public type Timestamp = Common.Timestamp;

  public type PaymentType = {
    #Cash;
    #Credit;
    #Bank;
    #Split;
  };

  public type PaymentStatus = {
    #Pending;
    #Paid;
    #PartiallyPaid;
  };

  public type SaleLineItem = {
    productId : Text;
    quantity : Nat;
    unitPrice : Float;
    discount : Float;
    lineTotal : Float;
  };

  public type SplitPayment = {
    cashAmount : Float;
    creditAmount : Float;
    bankAmount : Float;
  };

  public type Sale = {
    id : Text;
    distributorId : DistributorId;
    staffUserId : UserId;
    customerId : Text;
    lineItems : [SaleLineItem];
    subtotal : Float;
    discount : Float;
    total : Float;
    paymentType : PaymentType;
    paymentStatus : PaymentStatus;
    splitDetails : ?SplitPayment;
    createdAt : Timestamp;
    createdBy : UserId;
    updatedAt : Timestamp;
    updatedBy : UserId;
  };
};
