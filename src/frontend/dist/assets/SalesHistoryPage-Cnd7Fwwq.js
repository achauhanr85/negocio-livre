import { d as createLucideIcon, c as useNavigate, b as useAppStore, f as useSales, g as useCustomers, e as useProducts, h as useUsers, r as reactExports, t as UserRole, l as PaymentStatus, j as jsxRuntimeExports, p as AppLayout, B as Button, k as Badge, R as useUpdatePaymentStatus, V as PaymentType } from "./index-CQMQz8iM.js";
import { I as Input } from "./input-zoFFgr0h.js";
import { S as Select, a as SelectTrigger, b as SelectValue, c as SelectContent, d as SelectItem } from "./select-L3gtk9hG.js";
import { S as Skeleton } from "./skeleton-BcdtOJ2v.js";
import { u as ue } from "./index-Blq14MFr.js";
import { D as Download } from "./download-BJQf7I-s.js";
import { P as Plus } from "./plus-AGvCtS9q.js";
import { S as Search } from "./search-CTdqm_MF.js";
import { R as RefreshCw } from "./refresh-cw-BfgWSnXe.js";
import { P as Printer } from "./printer-BQiusCAQ.js";
import "./index-BYPxkMlM.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M21.801 10A10 10 0 1 1 17 3.335", key: "yps3ct" }],
  ["path", { d: "m9 11 3 3L22 4", key: "1pflzl" }]
];
const CircleCheckBig = createLucideIcon("circle-check-big", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z", key: "1rqfz7" }],
  ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4", key: "tnqrlb" }],
  ["path", { d: "M10 9H8", key: "b1mrlr" }],
  ["path", { d: "M16 13H8", key: "t4e002" }],
  ["path", { d: "M16 17H8", key: "z1uh3a" }]
];
const FileText = createLucideIcon("file-text", __iconNode);
const STATUS_COLORS = {
  [PaymentStatus.Paid]: "bg-green-100 text-green-800 border-green-200",
  [PaymentStatus.Pending]: "bg-yellow-100 text-yellow-800 border-yellow-200",
  [PaymentStatus.PartiallyPaid]: "bg-blue-100 text-blue-800 border-blue-200"
};
function PaymentStatusBadge({ status }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Badge,
    {
      variant: "outline",
      className: STATUS_COLORS[status] ?? "bg-muted text-muted-foreground",
      children: status
    }
  );
}
function printInvoice(sale, customer, products, distributor, staff) {
  const productMap = new Map(products.map((p) => [p.id, p]));
  const dateStr = new Date(Number(sale.createdAt) / 1e6).toLocaleString();
  const rows = sale.lineItems.map((item) => {
    const p = productMap.get(item.productId);
    return `
      <tr>
        <td>${(p == null ? void 0 : p.sku) ?? "—"}</td>
        <td>${(p == null ? void 0 : p.name) ?? item.productId}</td>
        <td class="num">${item.quantity}</td>
        <td class="num">$${item.unitPrice.toFixed(2)}</td>
        <td class="num">${item.discount}%</td>
        <td class="num">$${item.lineTotal.toFixed(2)}</td>
      </tr>`;
  }).join("");
  const splitRows = sale.paymentType === PaymentType.Split && sale.splitDetails ? `
      <tr><td colspan="2">Cash Amount</td><td class="num" colspan="4">$${sale.splitDetails.cashAmount.toFixed(2)}</td></tr>
      <tr><td colspan="2">Credit Amount</td><td class="num" colspan="4">$${sale.splitDetails.creditAmount.toFixed(2)}</td></tr>
      <tr><td colspan="2">Bank Amount</td><td class="num" colspan="4">$${sale.splitDetails.bankAmount.toFixed(2)}</td></tr>` : "";
  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>Invoice — ${sale.id}</title>
  <style>
    body { font-family: Arial, sans-serif; font-size: 13px; color: #111; margin: 0; padding: 32px; }
    .header { display: flex; justify-content: space-between; align-items: flex-start; border-bottom: 2px solid #111; padding-bottom: 12px; margin-bottom: 20px; }
    .company { font-size: 22px; font-weight: 800; letter-spacing: -0.5px; }
    .meta { font-size: 12px; color: #555; }
    .section-title { font-weight: 700; font-size: 11px; text-transform: uppercase; letter-spacing: 0.05em; color: #555; margin-bottom: 6px; margin-top: 18px; }
    .customer-block { background: #f5f5f5; border-radius: 6px; padding: 10px 14px; margin-bottom: 18px; }
    table { width: 100%; border-collapse: collapse; margin-top: 8px; }
    th { text-align: left; font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.04em; color: #555; border-bottom: 1px solid #ddd; padding: 6px 8px; }
    td { padding: 7px 8px; border-bottom: 1px solid #eee; }
    .num { text-align: right; font-family: monospace; }
    .totals { margin-top: 12px; text-align: right; }
    .totals td { border: none; padding: 3px 8px; }
    .total-row td { font-weight: 700; font-size: 15px; border-top: 2px solid #111; padding-top: 8px; }
    .footer { margin-top: 40px; text-align: center; font-size: 12px; color: #888; border-top: 1px solid #eee; padding-top: 14px; }
    .payment-badge { display: inline-block; padding: 3px 10px; border-radius: 100px; font-size: 11px; font-weight: 700; }
    .paid { background: #d1fae5; color: #065f46; }
    .pending { background: #fef3c7; color: #92400e; }
    .partial { background: #dbeafe; color: #1e40af; }
    @media print { body { padding: 16px; } }
  </style>
</head>
<body>
  <div class="header">
    <div>
      <div class="company">Negocio Livre</div>
      <div class="meta">${distributor}</div>
    </div>
    <div style="text-align:right">
      <div style="font-size:12px;color:#555">Invoice #${sale.id.slice(0, 8).toUpperCase()}</div>
      <div style="font-size:12px;color:#555">${dateStr}</div>
    </div>
  </div>

  <div class="section-title">Customer</div>
  <div class="customer-block">
    <strong>${(customer == null ? void 0 : customer.name) ?? "—"}</strong><br/>
    <span style="color:#555">${(customer == null ? void 0 : customer.phone) ?? ""}</span>
    ${(customer == null ? void 0 : customer.email) ? `<br/><span style="color:#555">${customer.email}</span>` : ""}
  </div>

  <div class="section-title">Items</div>
  <table>
    <thead>
      <tr>
        <th>SKU</th><th>Product</th><th class="num">Qty</th>
        <th class="num">Unit Price</th><th class="num">Discount</th><th class="num">Line Total</th>
      </tr>
    </thead>
    <tbody>${rows}</tbody>
  </table>

  <table class="totals">
    <tr><td>Subtotal</td><td class="num">$${sale.subtotal.toFixed(2)}</td></tr>
    ${sale.discount > 0 ? `<tr><td>Discount (${sale.discount}%)</td><td class="num">-$${(sale.subtotal * sale.discount / 100).toFixed(2)}</td></tr>` : ""}
    <tr class="total-row"><td><strong>Total</strong></td><td class="num"><strong>$${sale.total.toFixed(2)}</strong></td></tr>
  </table>

  <div class="section-title" style="margin-top:20px">Payment</div>
  <table>
    <tr>
      <td colspan="2">Payment Mode</td>
      <td class="num" colspan="4"><strong>${sale.paymentType}</strong></td>
    </tr>
    ${splitRows}
    <tr>
      <td colspan="2">Payment Status</td>
      <td class="num" colspan="4">
        <span class="payment-badge ${sale.paymentStatus === PaymentStatus.Paid ? "paid" : sale.paymentStatus === PaymentStatus.Pending ? "pending" : "partial"}">
          ${sale.paymentStatus}
        </span>
      </td>
    </tr>
    <tr>
      <td colspan="2">Staff</td>
      <td class="num" colspan="4">${staff}</td>
    </tr>
  </table>

  <div class="footer">Thank you for your business!</div>
</body>
</html>`;
  const win = window.open("", "_blank");
  if (!win) {
    ue.error("Pop-up blocked. Allow pop-ups to print invoices.");
    return;
  }
  win.document.write(html);
  win.document.close();
  win.focus();
  setTimeout(() => win.print(), 400);
}
function exportCsv(sales, customers, products) {
  const customerMap = new Map(customers.map((c) => [c.id, c]));
  new Map(products.map((p) => [p.id, p]));
  const header = [
    "Date",
    "Sale ID",
    "Customer",
    "Phone",
    "Staff ID",
    "Subtotal",
    "Discount%",
    "Total",
    "Payment Type",
    "Payment Status"
  ];
  const rows = sales.map((s) => {
    const c = customerMap.get(s.customerId);
    const date = new Date(Number(s.createdAt) / 1e6).toLocaleDateString();
    return [
      date,
      s.id.slice(0, 8),
      (c == null ? void 0 : c.name) ?? "—",
      (c == null ? void 0 : c.phone) ?? "—",
      s.staffUserId.slice(0, 8),
      s.subtotal.toFixed(2),
      s.discount,
      s.total.toFixed(2),
      s.paymentType,
      s.paymentStatus
    ];
  });
  const csv = [header, ...rows].map(
    (r) => r.map(String).map((v) => `"${v.replace(/"/g, '""')}"`).join(",")
  ).join("\n");
  const blob = new Blob([csv], { type: "text/csv" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `sales_${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)}.csv`;
  a.click();
  URL.revokeObjectURL(url);
}
function StatusUpdateRow({
  sale,
  distributorId,
  updatedBy
}) {
  const [status, setStatus] = reactExports.useState(sale.paymentStatus);
  const updateStatus = useUpdatePaymentStatus();
  async function handleUpdate() {
    try {
      await updateStatus.mutateAsync({
        saleId: sale.id,
        status,
        updatedBy,
        distributorId
      });
      ue.success("Payment status updated.");
    } catch (err) {
      ue.error(
        `Update failed: ${err instanceof Error ? err.message : "Unknown error"}`
      );
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "flex items-center gap-2",
      "data-ocid": `sale.update_status_row.${sale.id.slice(0, 8)}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Select,
          {
            value: status,
            onValueChange: (v) => setStatus(v),
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                SelectTrigger,
                {
                  "data-ocid": "sale.status_select",
                  className: "h-7 w-36 text-xs",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {})
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectContent, { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: PaymentStatus.Pending, children: "Pending" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: PaymentStatus.Paid, children: "Paid" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: PaymentStatus.PartiallyPaid, children: "Partially Paid" })
              ] })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            size: "sm",
            variant: "outline",
            "data-ocid": "sale.update_status_button",
            onClick: handleUpdate,
            disabled: updateStatus.isPending || status === sale.paymentStatus,
            className: "h-7 px-2 text-xs gap-1",
            children: [
              updateStatus.isPending ? /* @__PURE__ */ jsxRuntimeExports.jsx(RefreshCw, { className: "h-3 w-3 animate-spin" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheckBig, { className: "h-3 w-3" }),
              "Update"
            ]
          }
        )
      ]
    }
  );
}
function SalesHistoryPage() {
  const navigate = useNavigate();
  const { currentUser, currentDistributorId } = useAppStore();
  const distributorId = currentDistributorId ?? "";
  const {
    data: sales = [],
    isLoading,
    isError,
    refetch
  } = useSales(distributorId);
  const { data: customers = [] } = useCustomers(distributorId);
  const { data: products = [] } = useProducts(distributorId);
  const { data: users = [] } = useUsers(distributorId);
  const [search, setSearch] = reactExports.useState("");
  const [statusFilter, setStatusFilter] = reactExports.useState("all");
  const [dateFrom, setDateFrom] = reactExports.useState("");
  const [dateTo, setDateTo] = reactExports.useState("");
  const canUpdateStatus = (currentUser == null ? void 0 : currentUser.role) === UserRole.SuperAdmin || (currentUser == null ? void 0 : currentUser.role) === UserRole.ProfileManager;
  const customerMap = reactExports.useMemo(
    () => new Map(customers.map((c) => [c.id, c])),
    [customers]
  );
  const userMap = reactExports.useMemo(() => new Map(users.map((u) => [u.id, u])), [users]);
  const filtered = reactExports.useMemo(() => {
    return sales.filter((s) => {
      const customer = customerMap.get(s.customerId);
      const matchSearch = !search || (customer == null ? void 0 : customer.name.toLowerCase().includes(search.toLowerCase())) || s.id.toLowerCase().includes(search.toLowerCase());
      const matchStatus = statusFilter === "all" || s.paymentStatus === statusFilter;
      const saleDate = new Date(Number(s.createdAt) / 1e6);
      const matchFrom = !dateFrom || saleDate >= new Date(dateFrom);
      const matchTo = !dateTo || saleDate <= /* @__PURE__ */ new Date(`${dateTo}T23:59:59`);
      return matchSearch && matchStatus && matchFrom && matchTo;
    }).sort((a, b) => Number(b.createdAt - a.createdAt));
  }, [sales, search, statusFilter, dateFrom, dateTo, customerMap]);
  const totalRevenue = reactExports.useMemo(
    () => filtered.reduce((sum, s) => sum + s.total, 0),
    [filtered]
  );
  const paidCount = reactExports.useMemo(
    () => filtered.filter((s) => s.paymentStatus === PaymentStatus.Paid).length,
    [filtered]
  );
  const pendingCount = reactExports.useMemo(
    () => filtered.filter((s) => s.paymentStatus === PaymentStatus.Pending).length,
    [filtered]
  );
  return /* @__PURE__ */ jsxRuntimeExports.jsx(AppLayout, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-7xl px-4 py-6 space-y-5", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10", children: /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { className: "h-5 w-5 text-primary" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-display font-bold text-foreground", children: "Sales History" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            variant: "outline",
            size: "sm",
            "data-ocid": "sales.export_csv_button",
            onClick: () => exportCsv(filtered, customers, products),
            className: "gap-1.5",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { className: "h-4 w-4" }),
              "Export CSV"
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            size: "sm",
            "data-ocid": "sales.new_sale_button",
            onClick: () => navigate({ to: "/sales/new" }),
            className: "gap-1.5",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-4 w-4" }),
              "New Sale"
            ]
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 sm:grid-cols-3 gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card-elevated rounded-lg p-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground uppercase tracking-wide", children: "Revenue" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xl font-bold font-mono text-foreground mt-1", children: [
          "$",
          totalRevenue.toFixed(2)
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs text-muted-foreground", children: [
          filtered.length,
          " sale",
          filtered.length !== 1 ? "s" : ""
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card-elevated rounded-lg p-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground uppercase tracking-wide", children: "Paid" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xl font-bold text-green-700 mt-1", children: paidCount }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground", children: "Sales" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card-elevated rounded-lg p-3 col-span-2 sm:col-span-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground uppercase tracking-wide", children: "Pending" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xl font-bold text-yellow-700 mt-1", children: pendingCount }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground", children: "Outstanding" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "card-elevated rounded-lg p-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative col-span-1 sm:col-span-2 lg:col-span-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "absolute left-3 top-2.5 h-4 w-4 text-muted-foreground pointer-events-none" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            "data-ocid": "sales.search_input",
            placeholder: "Search customer or sale ID…",
            value: search,
            onChange: (e) => setSearch(e.target.value),
            className: "pl-9"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Select, { value: statusFilter, onValueChange: setStatusFilter, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { "data-ocid": "sales.status_filter", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: "Payment status" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectContent, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "all", children: "All Statuses" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: PaymentStatus.Paid, children: "Paid" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: PaymentStatus.Pending, children: "Pending" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: PaymentStatus.PartiallyPaid, children: "Partially Paid" })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "label",
          {
            htmlFor: "date-from-input",
            className: "text-xs text-muted-foreground shrink-0",
            children: "From"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            id: "date-from-input",
            "data-ocid": "sales.date_from_input",
            type: "date",
            value: dateFrom,
            onChange: (e) => setDateFrom(e.target.value),
            className: "text-sm"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "label",
          {
            htmlFor: "date-to-input",
            className: "text-xs text-muted-foreground shrink-0",
            children: "To"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            id: "date-to-input",
            "data-ocid": "sales.date_to_input",
            type: "date",
            value: dateTo,
            onChange: (e) => setDateTo(e.target.value),
            className: "text-sm"
          }
        )
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "card-elevated rounded-lg overflow-hidden", children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-4 space-y-3", "data-ocid": "sales.loading_state", children: Array.from({ length: 6 }).map((_, i) => (
      // biome-ignore lint/suspicious/noArrayIndexKey: skeleton loading rows
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-11 w-full rounded-md" }, i)
    )) }) : isError ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex flex-col items-center justify-center gap-3 py-16",
        "data-ocid": "sales.error_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-destructive", children: "Failed to load sales data." }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              variant: "outline",
              size: "sm",
              onClick: () => refetch(),
              className: "gap-1.5",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(RefreshCw, { className: "h-4 w-4" }),
                "Retry"
              ]
            }
          )
        ]
      }
    ) : filtered.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex flex-col items-center justify-center gap-3 py-16 text-center",
        "data-ocid": "sales.empty_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-12 w-12 items-center justify-center rounded-full bg-muted", children: /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { className: "h-6 w-6 text-muted-foreground" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium text-foreground", children: "No sales found" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Adjust your filters or create a new sale." })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              size: "sm",
              "data-ocid": "sales.empty_state.new_sale_button",
              onClick: () => navigate({ to: "/sales/new" }),
              className: "gap-1.5",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-4 w-4" }),
                "New Sale"
              ]
            }
          )
        ]
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full table-alt", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { className: "bg-muted/60 border-b border-border", children: [
        "Date",
        "Customer",
        "Staff",
        "Total",
        "Payment Type",
        "Status",
        "Actions"
      ].map((h) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        "th",
        {
          className: "px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wide whitespace-nowrap",
          children: h
        },
        h
      )) }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: filtered.map((sale, idx) => {
        const customer = customerMap.get(sale.customerId);
        const staff = userMap.get(sale.staffUserId);
        const date = new Date(Number(sale.createdAt) / 1e6);
        return /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "tr",
          {
            "data-ocid": `sales.item.${idx + 1}`,
            className: "border-b border-border hover:bg-muted/30 transition-smooth",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "px-4 py-3 text-sm text-foreground whitespace-nowrap", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: date.toLocaleDateString() }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground", children: date.toLocaleTimeString([], {
                  hour: "2-digit",
                  minute: "2-digit"
                }) })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "px-4 py-3 text-sm", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-medium text-foreground truncate max-w-36", children: (customer == null ? void 0 : customer.name) ?? "—" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground", children: (customer == null ? void 0 : customer.phone) ?? "" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-sm text-muted-foreground", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "truncate max-w-28 block", children: (staff == null ? void 0 : staff.name) ?? sale.staffUserId.slice(0, 8) }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "px-4 py-3 text-sm font-mono font-semibold text-foreground whitespace-nowrap", children: [
                "$",
                sale.total.toFixed(2)
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-sm", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "outline", className: "text-xs", children: sale.paymentType }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(PaymentStatusBadge, { status: sale.paymentStatus }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-2 min-w-[280px]", children: [
                canUpdateStatus && /* @__PURE__ */ jsxRuntimeExports.jsx(
                  StatusUpdateRow,
                  {
                    sale,
                    distributorId,
                    updatedBy: (currentUser == null ? void 0 : currentUser.id) ?? ""
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Button,
                  {
                    size: "sm",
                    variant: "ghost",
                    "data-ocid": `sales.download_invoice_button.${idx + 1}`,
                    onClick: () => printInvoice(
                      sale,
                      customer,
                      products,
                      currentDistributorId ?? "Distributor",
                      (staff == null ? void 0 : staff.name) ?? sale.staffUserId
                    ),
                    className: "h-7 gap-1.5 text-xs justify-start",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Printer, { className: "h-3.5 w-3.5" }),
                      "Download Invoice"
                    ]
                  }
                )
              ] }) })
            ]
          },
          sale.id
        );
      }) })
    ] }) }) })
  ] }) });
}
export {
  SalesHistoryPage as default
};
