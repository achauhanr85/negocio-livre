import List "mo:core/List";
import Time "mo:core/Time";
import Common "../types/common";
import T "../types/tenant";

module {
  public type Distributor = T.Distributor;
  public type User = T.User;
  public type Result<A, B> = Common.Result<A, B>;

  public func createDistributor(
    distributors : List.List<Distributor>,
    d : Distributor,
  ) : Result<Distributor, Text> {
    // Validate unique name among active distributors
    let existing = distributors.find(func(x : Distributor) : Bool {
      x.name == d.name and x.isActive
    });
    switch (existing) {
      case (?_) { #err("Distributor with name '" # d.name # "' already exists") };
      case null {
        let saved : Distributor = { d with isActive = true; createdAt = Time.now() };
        distributors.add(saved);
        #ok(saved)
      };
    };
  };

  public func getDistributors(distributors : List.List<Distributor>) : [Distributor] {
    distributors.filter(func(d : Distributor) : Bool { d.isActive }).toArray();
  };

  public func getDistributor(distributors : List.List<Distributor>, id : Text) : ?Distributor {
    distributors.find(func(d : Distributor) : Bool { d.id == id });
  };

  public func updateDistributor(
    distributors : List.List<Distributor>,
    d : Distributor,
  ) : Result<Distributor, Text> {
    var found = false;
    distributors.mapInPlace(func(existing : Distributor) : Distributor {
      if (existing.id == d.id) {
        found := true;
        { existing with
          name = d.name;
          address = d.address;
          taxId = d.taxId;
          phone = d.phone;
        }
      } else { existing }
    });
    if (not found) return #err("Distributor not found: " # d.id);
    switch (distributors.find(func(x : Distributor) : Bool { x.id == d.id })) {
      case (?updated) { #ok(updated) };
      case null { #err("Distributor not found after update") };
    };
  };

  public func deleteDistributor(
    distributors : List.List<Distributor>,
    id : Text,
  ) : Result<Bool, Text> {
    var found = false;
    distributors.mapInPlace(func(d : Distributor) : Distributor {
      if (d.id == id) {
        found := true;
        { d with isActive = false }
      } else { d }
    });
    if (not found) return #err("Distributor not found: " # id);
    #ok(true);
  };

  public func createUser(users : List.List<User>, u : User) : Result<User, Text> {
    // Validate unique principalId within same distributor
    let existing = users.find(func(x : User) : Bool {
      x.principalId == u.principalId and x.distributorId == u.distributorId and x.isActive
    });
    switch (existing) {
      case (?_) { #err("User with this principal already exists in distributor") };
      case null {
        let saved : User = { u with isActive = true; createdAt = Time.now() };
        users.add(saved);
        #ok(saved)
      };
    };
  };

  public func getUsers(users : List.List<User>, distributorId : Text) : [User] {
    users.filter(func(u : User) : Bool {
      u.distributorId == distributorId and u.isActive
    }).toArray();
  };

  public func getUser(users : List.List<User>, id : Text) : ?User {
    users.find(func(u : User) : Bool { u.id == id });
  };

  public func updateUser(users : List.List<User>, u : User) : Result<User, Text> {
    var found = false;
    users.mapInPlace(func(existing : User) : User {
      if (existing.id == u.id) {
        found := true;
        { existing with
          name = u.name;
          email = u.email;
          role = u.role;
          permissions = u.permissions;
          updatedAt = u.updatedAt;
          updatedBy = u.updatedBy;
        }
      } else { existing }
    });
    if (not found) return #err("User not found: " # u.id);
    switch (users.find(func(x : User) : Bool { x.id == u.id })) {
      case (?updated) { #ok(updated) };
      case null { #err("User not found after update") };
    };
  };

  public func getUserByPrincipal(users : List.List<User>, principalId : Text) : ?User {
    users.find(func(u : User) : Bool { u.principalId == principalId and u.isActive });
  };
};
