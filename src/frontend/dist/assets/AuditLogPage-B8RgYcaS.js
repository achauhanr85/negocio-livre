import { b as useAppStore, E as useAuditLogs, r as reactExports, j as jsxRuntimeExports, p as AppLayout, A as Activity, B as Button, k as Badge } from "./index-CQMQz8iM.js";
import { I as Input } from "./input-zoFFgr0h.js";
import { L as Label } from "./label-Dok3hDam.js";
import { S as Select, a as SelectTrigger, b as SelectValue, c as SelectContent, d as SelectItem } from "./select-L3gtk9hG.js";
import { S as Skeleton } from "./skeleton-BcdtOJ2v.js";
import { D as Download } from "./download-BJQf7I-s.js";
import "./index-BYPxkMlM.js";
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
  "Product"
];
const ENTITY_COLORS = {
  Sale: "bg-emerald-100 text-emerald-700 border-emerald-200",
  StockTransfer: "bg-blue-100 text-blue-700 border-blue-200",
  PurchaseOrder: "bg-violet-100 text-violet-700 border-violet-200",
  Customer: "bg-amber-100 text-amber-700 border-amber-200",
  HealthRecord: "bg-pink-100 text-pink-700 border-pink-200",
  User: "bg-cyan-100 text-cyan-700 border-cyan-200",
  Distributor: "bg-orange-100 text-orange-700 border-orange-200",
  Vendor: "bg-teal-100 text-teal-700 border-teal-200",
  Product: "bg-indigo-100 text-indigo-700 border-indigo-200"
};
function formatTs(ts) {
  const d = new Date(Number(ts) / 1e6);
  return d.toLocaleString(void 0, {
    year: "numeric",
    month: "short",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit"
  });
}
function downloadCSV(logs) {
  const header = "Timestamp,User,Action,EntityType,EntityID,Details";
  const rows = logs.map(
    (l) => [
      formatTs(l.timestamp),
      l.userId,
      l.action,
      l.entityType,
      l.entityId,
      `"${l.details.replace(/"/g, '""')}"`
    ].join(",")
  );
  const csv = [header, ...rows].join("\n");
  const blob = new Blob([csv], { type: "text/csv" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `audit-log-${(/* @__PURE__ */ new Date()).toISOString().split("T")[0]}.csv`;
  a.click();
  URL.revokeObjectURL(url);
}
function AuditLogPage() {
  const { currentDistributorId } = useAppStore();
  const { data: rawLogs = [], isLoading } = useAuditLogs(currentDistributorId);
  const logs = rawLogs;
  const [entityFilter, setEntityFilter] = reactExports.useState("All");
  const [dateFrom, setDateFrom] = reactExports.useState("");
  const [dateTo, setDateTo] = reactExports.useState("");
  const filtered = reactExports.useMemo(() => {
    return logs.filter((l) => entityFilter === "All" || l.entityType === entityFilter).filter((l) => {
      const ts = Number(l.timestamp) / 1e6;
      if (dateFrom) {
        const from = new Date(dateFrom).getTime();
        if (ts < from) return false;
      }
      if (dateTo) {
        const to = new Date(dateTo).getTime() + 864e5;
        if (ts > to) return false;
      }
      return true;
    }).sort((a, b) => a.timestamp > b.timestamp ? -1 : 1);
  }, [logs, entityFilter, dateFrom, dateTo]);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(AppLayout, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 md:p-6 space-y-5", "data-ocid": "audit.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 bg-card border border-border rounded-lg px-5 py-4 shadow-xs", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-2 bg-primary/10 rounded-md", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Activity, { className: "w-5 h-5 text-primary" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-xl font-display font-semibold text-foreground", children: "Activity Windows — Audit Log" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground", children: [
            filtered.length,
            " events"
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          variant: "outline",
          onClick: () => downloadCSV(filtered),
          "data-ocid": "audit.export_button",
          className: "gap-2",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { className: "w-4 h-4" }),
            "Export CSV"
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-card border border-border rounded-lg px-5 py-4 shadow-xs", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-3 gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Entity Type" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Select, { value: entityFilter, onValueChange: setEntityFilter, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { "data-ocid": "audit.select", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {}) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: ENTITY_TYPES.map((t) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: t, children: t }, t)) })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "date-from", children: "From Date" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            id: "date-from",
            type: "date",
            value: dateFrom,
            onChange: (e) => setDateFrom(e.target.value),
            "data-ocid": "audit.input"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "date-to", children: "To Date" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            id: "date-to",
            type: "date",
            value: dateTo,
            onChange: (e) => setDateTo(e.target.value)
          }
        )
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-card border border-border rounded-lg shadow-xs overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "bg-muted/40 border-b border-border", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3 font-medium text-muted-foreground whitespace-nowrap", children: "Timestamp" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3 font-medium text-muted-foreground hidden md:table-cell", children: "User" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3 font-medium text-muted-foreground", children: "Action" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3 font-medium text-muted-foreground hidden sm:table-cell", children: "Entity Type" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3 font-medium text-muted-foreground hidden lg:table-cell", children: "Entity ID" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3 font-medium text-muted-foreground hidden xl:table-cell", children: "Details" })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { className: "divide-y divide-border", children: isLoading ? Array.from({ length: 6 }).map((_, i) => (
        // biome-ignore lint/suspicious/noArrayIndexKey: skeleton loading rows
        /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { children: Array.from({ length: 6 }).map((_2, j) => (
          // biome-ignore lint/suspicious/noArrayIndexKey: skeleton loading rows
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-full" }) }, j)
        )) }, i)
      )) : filtered.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        "td",
        {
          colSpan: 6,
          className: "px-4 py-10 text-center text-muted-foreground",
          "data-ocid": "audit.empty_state",
          children: "No audit events match your filters."
        }
      ) }) : filtered.map((log, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "tr",
        {
          className: "hover:bg-muted/20 transition-colors",
          "data-ocid": `audit.item.${idx + 1}`,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 font-mono text-xs text-muted-foreground whitespace-nowrap", children: formatTs(log.timestamp) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-muted-foreground hidden md:table-cell max-w-[120px] truncate font-mono text-xs", children: log.userId }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 font-medium text-foreground", children: log.action }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 hidden sm:table-cell", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              Badge,
              {
                variant: "outline",
                className: ENTITY_COLORS[log.entityType] ?? "bg-muted text-muted-foreground",
                children: log.entityType
              }
            ) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 font-mono text-xs text-muted-foreground hidden lg:table-cell max-w-[120px] truncate", children: log.entityId }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 hidden xl:table-cell max-w-[240px]", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                className: "font-mono text-xs text-muted-foreground break-all line-clamp-2",
                title: log.details,
                children: log.details
              }
            ) })
          ]
        },
        log.id
      )) })
    ] }) }) })
  ] }) });
}
export {
  AuditLogPage as default
};
