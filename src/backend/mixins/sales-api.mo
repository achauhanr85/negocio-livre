import List "mo:core/List";
import Common "../types/common";
import T "../types/sales";
import IT "../types/inventory";
import Debug "mo:core/Debug";

mixin (
  sales : List.List<T.Sale>,
  staffInventories : List.List<IT.StaffInventory>,
) {

  public shared ({ caller }) func createSale(sale : T.Sale) : async Common.Result<T.Sale, Text> {
    Debug.todo()
  };

  public query func getSales(distributorId : Text) : async [T.Sale] {
    Debug.todo()
  };

  public query func getSale(id : Text) : async ?T.Sale {
    Debug.todo()
  };

  public shared ({ caller }) func updatePaymentStatus(saleId : Text, status : T.PaymentStatus, updatedBy : Text) : async Common.Result<T.Sale, Text> {
    Debug.todo()
  };

  public query func exportSalesCSV(distributorId : Text) : async Text {
    Debug.todo()
  };

  public shared ({ caller }) func importSalesCSV(data : Text, distributorId : Text, createdBy : Text) : async Common.Result<Nat, Text> {
    Debug.todo()
  };
};
