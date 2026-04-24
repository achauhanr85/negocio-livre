import Common "common";

module {
  public type UserId = Common.UserId;
  public type DistributorId = Common.DistributorId;
  public type Timestamp = Common.Timestamp;

  public type Distributor = {
    id : DistributorId;
    name : Text;
    address : Text;
    taxId : Text;
    phone : Text;
    isActive : Bool;
    createdAt : Timestamp;
    createdBy : UserId;
  };

  public type UserRole = {
    #SuperAdmin;
    #ProfileManager;
    #Staff;
  };

  public type User = {
    id : UserId;
    principalId : Text;
    distributorId : DistributorId;
    name : Text;
    email : Text;
    role : UserRole;
    isActive : Bool;
    permissions : [Text];
    createdAt : Timestamp;
    createdBy : UserId;
    updatedAt : Timestamp;
    updatedBy : UserId;
  };
};
