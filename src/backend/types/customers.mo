import Common "common";

module {
  public type UserId = Common.UserId;
  public type DistributorId = Common.DistributorId;
  public type Timestamp = Common.Timestamp;

  public type Customer = {
    id : Text;
    distributorId : DistributorId;
    name : Text;
    phone : Text;
    email : Text;
    isActive : Bool;
    createdAt : Timestamp;
    createdBy : UserId;
    updatedAt : Timestamp;
    updatedBy : UserId;
  };

  public type HealthRecord = {
    id : Text;
    customerId : Text;
    distributorId : DistributorId;
    weight : Float;
    height : Float;
    bodyFatPct : Float;
    visceralFat : Float;
    bmr : Float;
    bmi : Float;
    bodyAge : Float;
    trunkFat : Float;
    muscleMass : Float;
    recordedAt : Timestamp;
    createdBy : UserId;
  };
};
