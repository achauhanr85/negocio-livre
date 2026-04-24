import Common "common";

module {
  public type UserId = Common.UserId;
  public type DistributorId = Common.DistributorId;
  public type Timestamp = Common.Timestamp;

  public type AuditLog = {
    id : Text;
    distributorId : DistributorId;
    userId : UserId;
    action : Text;
    entityType : Text;
    entityId : Text;
    details : Text;
    timestamp : Timestamp;
  };
};
