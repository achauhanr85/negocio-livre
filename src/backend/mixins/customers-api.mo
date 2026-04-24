import List "mo:core/List";
import Common "../types/common";
import T "../types/customers";
import Debug "mo:core/Debug";

mixin (
  customers : List.List<T.Customer>,
  healthRecords : List.List<T.HealthRecord>,
) {

  public shared ({ caller }) func createCustomer(c : T.Customer) : async Common.Result<T.Customer, Text> {
    Debug.todo()
  };

  public query func getCustomers(distributorId : Text) : async [T.Customer] {
    Debug.todo()
  };

  public query func getCustomer(id : Text) : async ?T.Customer {
    Debug.todo()
  };

  public shared ({ caller }) func updateCustomer(c : T.Customer) : async Common.Result<T.Customer, Text> {
    Debug.todo()
  };

  public query func checkFuzzyDuplicate(name : Text, phone : Text, distributorId : Text) : async [(T.Customer, Float)] {
    Debug.todo()
  };

  public shared ({ caller }) func addHealthRecord(r : T.HealthRecord) : async Common.Result<T.HealthRecord, Text> {
    Debug.todo()
  };

  public query func getHealthRecords(customerId : Text) : async [T.HealthRecord] {
    Debug.todo()
  };

  public shared ({ caller }) func importCustomersCSV(data : Text, distributorId : Text, createdBy : Text) : async Common.Result<Nat, Text> {
    Debug.todo()
  };

  public query func exportCustomersCSV(distributorId : Text) : async Text {
    Debug.todo()
  };
};
