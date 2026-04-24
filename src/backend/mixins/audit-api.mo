import List "mo:core/List";
import T "../types/audit";
import AuditLib "../lib/audit";

mixin (auditLogs : List.List<T.AuditLog>) {

  public query func getAuditLogs(distributorId : Text) : async [T.AuditLog] {
    AuditLib.getAuditLogs(auditLogs, distributorId)
  };

  public shared ({ caller }) func appendAuditLog(log : T.AuditLog) : async () {
    AuditLib.appendLog(auditLogs, log)
  };
};
