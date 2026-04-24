import List "mo:core/List";
import Common "../types/common";
import T "../types/tenant";
import Debug "mo:core/Debug";

mixin (
  distributors : List.List<T.Distributor>,
  users : List.List<T.User>,
) {

  public shared ({ caller }) func createDistributor(d : T.Distributor) : async Common.Result<T.Distributor, Text> {
    Debug.todo()
  };

  public query func getDistributors() : async [T.Distributor] {
    Debug.todo()
  };

  public query func getDistributor(id : Text) : async ?T.Distributor {
    Debug.todo()
  };

  public shared ({ caller }) func updateDistributor(d : T.Distributor) : async Common.Result<T.Distributor, Text> {
    Debug.todo()
  };

  public shared ({ caller }) func deleteDistributor(id : Text) : async Common.Result<Bool, Text> {
    Debug.todo()
  };

  public shared ({ caller }) func createUser(u : T.User) : async Common.Result<T.User, Text> {
    Debug.todo()
  };

  public query func getUsers(distributorId : Text) : async [T.User] {
    Debug.todo()
  };

  public query func getUser(id : Text) : async ?T.User {
    Debug.todo()
  };

  public shared ({ caller }) func updateUser(u : T.User) : async Common.Result<T.User, Text> {
    Debug.todo()
  };

  public query func getUserByPrincipal(principalId : Text) : async ?T.User {
    Debug.todo()
  };
};
