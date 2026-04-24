import List "mo:core/List";
import Common "../types/common";
import T "../types/audit";

module {
  public type AuditLog = T.AuditLog;
  public type Result<A, B> = Common.Result<A, B>;

  public func appendLog(logs : List.List<AuditLog>, log : AuditLog) : () {
    logs.add(log);
  };

  public func getAuditLogs(logs : List.List<AuditLog>, distributorId : Text) : [AuditLog] {
    let filtered = logs.filter(func(l : AuditLog) : Bool { l.distributorId == distributorId });
    let arr = filtered.toArray();
    // sort by timestamp desc (most recent first)
    arr.sort(func(a : AuditLog, b : AuditLog) : { #less; #equal; #greater } {
      if (a.timestamp > b.timestamp) { #less }
      else if (a.timestamp < b.timestamp) { #greater }
      else { #equal }
    });
  };
};
