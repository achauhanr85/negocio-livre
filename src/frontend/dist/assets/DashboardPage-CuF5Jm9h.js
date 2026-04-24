import { d as createLucideIcon, b as useAppStore, e as useProducts, f as useSales, g as useCustomers, h as useUsers, i as useStockTransfers, j as jsxRuntimeExports, P as Package, U as Users, A as Activity, S as ShoppingCart, k as Badge, l as PaymentStatus } from "./index-CQMQz8iM.js";
import { S as Skeleton } from "./skeleton-BcdtOJ2v.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "m16 3 4 4-4 4", key: "1x1c3m" }],
  ["path", { d: "M20 7H4", key: "zbl0bi" }],
  ["path", { d: "m8 21-4-4 4-4", key: "h9nckh" }],
  ["path", { d: "M4 17h16", key: "g4d7ey" }]
];
const ArrowRightLeft = createLucideIcon("arrow-right-left", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["line", { x1: "12", x2: "12", y1: "2", y2: "22", key: "7eqyqh" }],
  ["path", { d: "M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6", key: "1b0p4s" }]
];
const DollarSign = createLucideIcon("dollar-sign", __iconNode);
function StatCard({
  label,
  value,
  icon: Icon,
  loading
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      className: "card-elevated rounded-xl p-5",
      "data-ocid": "dashboard.stat.card",
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-medium uppercase tracking-wide text-muted-foreground", children: label }),
          loading ? /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "mt-2 h-7 w-20" }) : /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 text-2xl font-bold font-display text-foreground", children: value })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "h-5 w-5 text-primary" }) })
      ] })
    }
  );
}
function paymentStatusBadge(status) {
  const map = {
    [PaymentStatus.Paid]: {
      label: "Paid",
      cls: "bg-green-100 text-green-800 border-green-200"
    },
    [PaymentStatus.Pending]: {
      label: "Pending",
      cls: "bg-yellow-100 text-yellow-800 border-yellow-200"
    },
    [PaymentStatus.PartiallyPaid]: {
      label: "Partial",
      cls: "bg-blue-100 text-blue-800 border-blue-200"
    }
  };
  const m = map[status] ?? { label: status, cls: "" };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "span",
    {
      className: `inline-flex items-center rounded-full border px-2 py-0.5 text-xs font-medium ${m.cls}`,
      children: m.label
    }
  );
}
function DashboardPage() {
  const { currentDistributorId } = useAppStore();
  const { data: products = [], isLoading: loadingProducts } = useProducts(currentDistributorId);
  const { data: sales = [], isLoading: loadingSales } = useSales(currentDistributorId);
  const { data: customers = [], isLoading: loadingCustomers } = useCustomers(currentDistributorId);
  const { data: users = [], isLoading: loadingUsers } = useUsers(currentDistributorId);
  const { data: transfers = [], isLoading: loadingTransfers } = useStockTransfers(currentDistributorId);
  const recentSales = [...sales].sort((a, b) => Number(b.createdAt) - Number(a.createdAt)).slice(0, 5);
  const recentTransfers = [...transfers].sort((a, b) => Number(b.createdAt) - Number(a.createdAt)).slice(0, 5);
  const totalRevenue = sales.reduce((acc, s) => acc + s.total, 0);
  const customersById = Object.fromEntries(customers.map((c) => [c.id, c]));
  const usersById = Object.fromEntries(users.map((u) => [u.id, u]));
  const statsLoading = loadingProducts || loadingSales || loadingCustomers || loadingUsers;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6", "data-ocid": "dashboard.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-xl font-bold text-foreground", children: "Dashboard Overview" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-0.5 text-sm text-muted-foreground", children: "Welcome back — here's what's happening today." })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "grid grid-cols-2 gap-4 lg:grid-cols-4",
        "data-ocid": "dashboard.stats.section",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            StatCard,
            {
              label: "Total Products",
              value: products.length,
              icon: Package,
              loading: statsLoading
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            StatCard,
            {
              label: "Total Revenue",
              value: `$${totalRevenue.toFixed(2)}`,
              icon: DollarSign,
              loading: statsLoading
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            StatCard,
            {
              label: "Active Customers",
              value: customers.filter((c) => c.isActive).length,
              icon: Users,
              loading: statsLoading
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            StatCard,
            {
              label: "Staff Members",
              value: users.filter((u) => u.isActive).length,
              icon: Activity,
              loading: statsLoading
            }
          )
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "card-elevated overflow-hidden rounded-xl",
        "data-ocid": "dashboard.recent-sales.section",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 border-b border-border px-5 py-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingCart, { className: "h-4 w-4 text-primary" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-sm font-semibold text-foreground", children: "Recent Sales" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "secondary", className: "ml-auto text-xs", children: "Last 5" })
          ] }),
          loadingSales ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2 p-5", children: ["sk-s1", "sk-s2", "sk-s3", "sk-s4", "sk-s5"].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-9 w-full" }, k)) }) : recentSales.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "py-10 text-center text-sm text-muted-foreground",
              "data-ocid": "dashboard.recent-sales.empty_state",
              children: "No sales recorded yet."
            }
          ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm table-alt", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-b border-border bg-muted/30 text-left text-xs font-semibold uppercase tracking-wide text-muted-foreground", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-5 py-3", children: "Date" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-5 py-3", children: "Customer" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-5 py-3 text-right", children: "Total" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-5 py-3", children: "Payment" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-5 py-3", children: "Method" })
            ] }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: recentSales.map((sale, i) => {
              var _a;
              return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "tr",
                {
                  className: "border-b border-border/50 hover:bg-muted/20 transition-colors",
                  "data-ocid": `dashboard.sale.item.${i + 1}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-5 py-3 text-muted-foreground", children: new Date(
                      Number(sale.createdAt) / 1e6
                    ).toLocaleDateString() }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-5 py-3 font-medium text-foreground truncate max-w-[120px]", children: ((_a = customersById[sale.customerId]) == null ? void 0 : _a.name) ?? sale.customerId.slice(0, 8) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "px-5 py-3 text-right font-mono font-semibold text-foreground", children: [
                      "$",
                      sale.total.toFixed(2)
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-5 py-3", children: paymentStatusBadge(sale.paymentStatus) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-5 py-3 text-muted-foreground capitalize", children: sale.paymentType })
                  ]
                },
                sale.id
              );
            }) })
          ] }) })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "card-elevated overflow-hidden rounded-xl",
        "data-ocid": "dashboard.recent-transfers.section",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 border-b border-border px-5 py-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRightLeft, { className: "h-4 w-4 text-primary" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-sm font-semibold text-foreground", children: "Recent Stock Issues" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "secondary", className: "ml-auto text-xs", children: "Last 5" })
          ] }),
          loadingTransfers ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2 p-5", children: ["sk-t1", "sk-t2", "sk-t3", "sk-t4", "sk-t5"].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-9 w-full" }, k)) }) : recentTransfers.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "py-10 text-center text-sm text-muted-foreground",
              "data-ocid": "dashboard.recent-transfers.empty_state",
              children: "No stock transfers recorded yet."
            }
          ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm table-alt", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-b border-border bg-muted/30 text-left text-xs font-semibold uppercase tracking-wide text-muted-foreground", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-5 py-3", children: "Date" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-5 py-3", children: "Staff" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-5 py-3", children: "Items" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-5 py-3", children: "Note" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-5 py-3", children: "By" })
            ] }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: recentTransfers.map((t, i) => {
              var _a;
              return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "tr",
                {
                  className: "border-b border-border/50 hover:bg-muted/20 transition-colors",
                  "data-ocid": `dashboard.transfer.item.${i + 1}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-5 py-3 text-muted-foreground", children: new Date(
                      Number(t.createdAt) / 1e6
                    ).toLocaleDateString() }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-5 py-3 font-medium text-foreground", children: ((_a = usersById[t.toStaffUserId]) == null ? void 0 : _a.name) ?? t.toStaffUserId.slice(0, 8) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-5 py-3 text-center font-mono font-semibold text-foreground", children: t.lineItems.length }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-5 py-3 max-w-[160px] truncate text-muted-foreground", children: t.note || "—" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-5 py-3 text-muted-foreground", children: t.createdBy || "—" })
                  ]
                },
                t.id
              );
            }) })
          ] }) })
        ]
      }
    )
  ] });
}
export {
  DashboardPage as default
};
