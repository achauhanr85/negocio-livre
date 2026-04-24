import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { ActivityIcon, DownloadIcon } from "lucide-react";
import { useMemo, useState } from "react";
import { AppLayout } from "../../components/layout/AppLayout";
import { useAuditLogs } from "../../hooks/useQueries";
import { useAppStore } from "../../store/app-store";
import type { AuditLog } from "../../types";

const ENTITY_TYPES = [
  "All",
  "Sale",
  "StockTransfer",
  "PurchaseOrder",
  "Customer",
  "HealthRecord",
  "User",
  "Distributor",
  "Vendor",
  "Product",
] as const;

const ENTITY_COLORS: Record<string, string> = {
  Sale: "bg-emerald-100 text-emerald-700 border-emerald-200",
  StockTransfer: "bg-blue-100 text-blue-700 border-blue-200",
  PurchaseOrder: "bg-violet-100 text-violet-700 border-violet-200",
  Customer: "bg-amber-100 text-amber-700 border-amber-200",
  HealthRecord: "bg-pink-100 text-pink-700 border-pink-200",
  User: "bg-cyan-100 text-cyan-700 border-cyan-200",
  Distributor: "bg-orange-100 text-orange-700 border-orange-200",
  Vendor: "bg-teal-100 text-teal-700 border-teal-200",
  Product: "bg-indigo-100 text-indigo-700 border-indigo-200",
};

function formatTs(ts: bigint) {
  const d = new Date(Number(ts) / 1_000_000);
  return d.toLocaleString(undefined, {
    year: "numeric",
    month: "short",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
}

function downloadCSV(logs: AuditLog[]) {
  const header = "Timestamp,User,Action,EntityType,EntityID,Details";
  const rows = logs.map((l) =>
    [
      formatTs(l.timestamp),
      l.userId,
      l.action,
      l.entityType,
      l.entityId,
      `"${l.details.replace(/"/g, '""')}"`,
    ].join(","),
  );
  const csv = [header, ...rows].join("\n");
  const blob = new Blob([csv], { type: "text/csv" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `audit-log-${new Date().toISOString().split("T")[0]}.csv`;
  a.click();
  URL.revokeObjectURL(url);
}

export default function AuditLogPage() {
  const { currentDistributorId } = useAppStore();
  const { data: rawLogs = [], isLoading } = useAuditLogs(currentDistributorId);
  const logs = rawLogs as AuditLog[];

  const [entityFilter, setEntityFilter] = useState<string>("All");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");

  const filtered = useMemo(() => {
    return logs
      .filter((l) => entityFilter === "All" || l.entityType === entityFilter)
      .filter((l) => {
        const ts = Number(l.timestamp) / 1_000_000;
        if (dateFrom) {
          const from = new Date(dateFrom).getTime();
          if (ts < from) return false;
        }
        if (dateTo) {
          const to = new Date(dateTo).getTime() + 86_400_000;
          if (ts > to) return false;
        }
        return true;
      })
      .sort((a, b) => (a.timestamp > b.timestamp ? -1 : 1));
  }, [logs, entityFilter, dateFrom, dateTo]);

  return (
    <AppLayout>
      <div className="p-4 md:p-6 space-y-5" data-ocid="audit.page">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 bg-card border border-border rounded-lg px-5 py-4 shadow-xs">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-primary/10 rounded-md">
              <ActivityIcon className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h1 className="text-xl font-display font-semibold text-foreground">
                Activity Windows — Audit Log
              </h1>
              <p className="text-sm text-muted-foreground">
                {filtered.length} events
              </p>
            </div>
          </div>
          <Button
            variant="outline"
            onClick={() => downloadCSV(filtered)}
            data-ocid="audit.export_button"
            className="gap-2"
          >
            <DownloadIcon className="w-4 h-4" />
            Export CSV
          </Button>
        </div>

        {/* Filters */}
        <div className="bg-card border border-border rounded-lg px-5 py-4 shadow-xs">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="space-y-1.5">
              <Label>Entity Type</Label>
              <Select value={entityFilter} onValueChange={setEntityFilter}>
                <SelectTrigger data-ocid="audit.select">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {ENTITY_TYPES.map((t) => (
                    <SelectItem key={t} value={t}>
                      {t}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="date-from">From Date</Label>
              <Input
                id="date-from"
                type="date"
                value={dateFrom}
                onChange={(e) => setDateFrom(e.target.value)}
                data-ocid="audit.input"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="date-to">To Date</Label>
              <Input
                id="date-to"
                type="date"
                value={dateTo}
                onChange={(e) => setDateTo(e.target.value)}
              />
            </div>
          </div>
        </div>

        {/* Table */}
        <div className="bg-card border border-border rounded-lg shadow-xs overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-muted/40 border-b border-border">
                  <th className="text-left px-4 py-3 font-medium text-muted-foreground whitespace-nowrap">
                    Timestamp
                  </th>
                  <th className="text-left px-4 py-3 font-medium text-muted-foreground hidden md:table-cell">
                    User
                  </th>
                  <th className="text-left px-4 py-3 font-medium text-muted-foreground">
                    Action
                  </th>
                  <th className="text-left px-4 py-3 font-medium text-muted-foreground hidden sm:table-cell">
                    Entity Type
                  </th>
                  <th className="text-left px-4 py-3 font-medium text-muted-foreground hidden lg:table-cell">
                    Entity ID
                  </th>
                  <th className="text-left px-4 py-3 font-medium text-muted-foreground hidden xl:table-cell">
                    Details
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {isLoading ? (
                  Array.from({ length: 6 }).map((_, i) => (
                    // biome-ignore lint/suspicious/noArrayIndexKey: skeleton loading rows
                    <tr key={i}>
                      {Array.from({ length: 6 }).map((_, j) => (
                        // biome-ignore lint/suspicious/noArrayIndexKey: skeleton loading rows
                        <td key={j} className="px-4 py-3">
                          <Skeleton className="h-4 w-full" />
                        </td>
                      ))}
                    </tr>
                  ))
                ) : filtered.length === 0 ? (
                  <tr>
                    <td
                      colSpan={6}
                      className="px-4 py-10 text-center text-muted-foreground"
                      data-ocid="audit.empty_state"
                    >
                      No audit events match your filters.
                    </td>
                  </tr>
                ) : (
                  filtered.map((log, idx) => (
                    <tr
                      key={log.id}
                      className="hover:bg-muted/20 transition-colors"
                      data-ocid={`audit.item.${idx + 1}`}
                    >
                      <td className="px-4 py-3 font-mono text-xs text-muted-foreground whitespace-nowrap">
                        {formatTs(log.timestamp)}
                      </td>
                      <td className="px-4 py-3 text-muted-foreground hidden md:table-cell max-w-[120px] truncate font-mono text-xs">
                        {log.userId}
                      </td>
                      <td className="px-4 py-3 font-medium text-foreground">
                        {log.action}
                      </td>
                      <td className="px-4 py-3 hidden sm:table-cell">
                        <Badge
                          variant="outline"
                          className={
                            ENTITY_COLORS[log.entityType] ??
                            "bg-muted text-muted-foreground"
                          }
                        >
                          {log.entityType}
                        </Badge>
                      </td>
                      <td className="px-4 py-3 font-mono text-xs text-muted-foreground hidden lg:table-cell max-w-[120px] truncate">
                        {log.entityId}
                      </td>
                      <td className="px-4 py-3 hidden xl:table-cell max-w-[240px]">
                        <span
                          className="font-mono text-xs text-muted-foreground break-all line-clamp-2"
                          title={log.details}
                        >
                          {log.details}
                        </span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
