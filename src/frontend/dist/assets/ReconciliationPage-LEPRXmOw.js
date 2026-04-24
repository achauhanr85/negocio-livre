import { d as createLucideIcon, c as useNavigate, b as useAppStore, a as useBackendActor, J as useMasterInventory, O as useAllStaffInventories, e as useProducts, h as useUsers, r as reactExports, j as jsxRuntimeExports, p as AppLayout, B as Button, U as Users, k as Badge, Q as ChevronDown } from "./index-CQMQz8iM.js";
import { S as Skeleton } from "./skeleton-BcdtOJ2v.js";
import { u as ue } from "./index-Blq14MFr.js";
import { A as ArrowLeft } from "./arrow-left-FjoYK2-v.js";
import { R as RefreshCw } from "./refresh-cw-BfgWSnXe.js";
import { D as Download } from "./download-BJQf7I-s.js";
import { B as Boxes } from "./boxes-BoNhncsP.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }]];
const ChevronRight = createLucideIcon("chevron-right", __iconNode);
function ReconciliationPage() {
  const navigate = useNavigate();
  const { currentDistributorId } = useAppStore();
  const { actor } = useBackendActor();
  const {
    data: masterInventory = [],
    isLoading: masterLoading,
    refetch: refetchMaster
  } = useMasterInventory(currentDistributorId);
  const {
    data: staffInventories = [],
    isLoading: staffLoading,
    refetch: refetchStaff
  } = useAllStaffInventories(currentDistributorId);
  const { data: products = [], isLoading: productsLoading } = useProducts(currentDistributorId);
  const { data: allUsers = [], isLoading: usersLoading } = useUsers(currentDistributorId);
  const [expandedStaff, setExpandedStaff] = reactExports.useState(/* @__PURE__ */ new Set());
  const isLoading = masterLoading || staffLoading || productsLoading || usersLoading;
  const productMap = new Map(products.map((p) => [p.id, p]));
  const userMap = new Map(allUsers.map((u) => [u.id, u]));
  function toggleStaff(staffId) {
    setExpandedStaff((prev) => {
      const next = new Set(prev);
      if (next.has(staffId)) next.delete(staffId);
      else next.add(staffId);
      return next;
    });
  }
  function refetchAll() {
    refetchMaster();
    refetchStaff();
  }
  const masterTotal = masterInventory.reduce(
    (sum, item) => sum + Number(item.totalQty),
    0
  );
  const staffTotal = staffInventories.reduce(
    (sum, [, items]) => sum + items.reduce((s, i) => s + Number(i.quantity), 0),
    0
  );
  const grandTotal = masterTotal + staffTotal;
  async function handleExportCSV() {
    if (!actor || !currentDistributorId) return;
    try {
      const csv = await actor.exportInventoryCSV(currentDistributorId);
      const blob = new Blob([csv], { type: "text/csv" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "reconciliation.csv";
      a.click();
      URL.revokeObjectURL(url);
      ue.success("Reconciliation CSV exported.");
    } catch {
      ue.error("Export failed.");
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(AppLayout, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 sm:p-6 space-y-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            variant: "ghost",
            size: "sm",
            onClick: () => navigate({ to: "/inventory" }),
            "data-ocid": "reconciliation.back_button",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "w-4 h-4 mr-1" }),
              " Back"
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "h1",
            {
              className: "text-2xl font-display font-bold text-foreground",
              "data-ocid": "reconciliation.page",
              children: "Inventory Reconciliation"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Full view across warehouse and staff sub-inventories" })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            variant: "outline",
            size: "sm",
            onClick: refetchAll,
            "data-ocid": "reconciliation.refresh_button",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(RefreshCw, { className: "w-4 h-4 mr-1" }),
              " Refresh"
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            variant: "outline",
            size: "sm",
            onClick: handleExportCSV,
            "data-ocid": "reconciliation.export_button",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { className: "w-4 h-4 mr-1" }),
              " Export CSV"
            ]
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-3 gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card-elevated rounded-lg p-4 text-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Boxes, { className: "w-5 h-5 mx-auto text-primary mb-1" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Warehouse" }),
        isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-6 w-12 mx-auto mt-1" }) : /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xl font-bold font-display text-foreground tabular-nums", children: masterTotal.toLocaleString() })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card-elevated rounded-lg p-4 text-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { className: "w-5 h-5 mx-auto text-primary mb-1" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Staff Total" }),
        isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-6 w-12 mx-auto mt-1" }) : /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xl font-bold font-display text-foreground tabular-nums", children: staffTotal.toLocaleString() })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card-elevated rounded-lg p-4 text-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Boxes, { className: "w-5 h-5 mx-auto text-accent mb-1" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Grand Total" }),
        isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-6 w-16 mx-auto mt-1" }) : /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xl font-bold font-display text-foreground tabular-nums", children: grandTotal.toLocaleString() })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card-elevated rounded-lg overflow-hidden", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-muted/40 px-4 py-3 border-b border-border flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Boxes, { className: "w-4 h-4 text-primary" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-semibold text-foreground", children: "Master Warehouse" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { variant: "secondary", className: "ml-auto", children: [
          masterInventory.length,
          " SKUs"
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "table",
        {
          className: "w-full text-sm table-alt",
          "data-ocid": "reconciliation.master_table",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "bg-muted/20", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3 font-semibold text-muted-foreground", children: "Product" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3 font-semibold text-muted-foreground hidden sm:table-cell", children: "SKU" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-right px-4 py-3 font-semibold text-muted-foreground", children: "Total Qty" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-right px-4 py-3 font-semibold text-muted-foreground hidden sm:table-cell", children: "Avg Cost" })
            ] }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: isLoading ? Array.from({ length: 4 }).map((_, i) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: skeleton loading rows
              /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-t border-border", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-32" }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 hidden sm:table-cell", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-20" }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-right", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-12 ml-auto" }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-right hidden sm:table-cell", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-16 ml-auto" }) })
              ] }, i)
            )) : masterInventory.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              "td",
              {
                colSpan: 4,
                className: "px-4 py-8 text-center text-muted-foreground",
                "data-ocid": "reconciliation.master_empty_state",
                children: "No inventory in master warehouse."
              }
            ) }) : masterInventory.map((item, idx) => {
              const product = productMap.get(item.productId);
              return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "tr",
                {
                  "data-ocid": `reconciliation.master_item.${idx + 1}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 font-medium text-foreground", children: (product == null ? void 0 : product.name) ?? item.productId }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 font-mono text-xs text-muted-foreground hidden sm:table-cell", children: (product == null ? void 0 : product.sku) ?? "—" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-right font-semibold tabular-nums", children: Number(item.totalQty).toLocaleString() }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "px-4 py-3 text-right text-muted-foreground hidden sm:table-cell tabular-nums", children: [
                      "$",
                      item.avgUnitCost.toFixed(2)
                    ] })
                  ]
                },
                item.productId
              );
            }) }),
            !isLoading && masterInventory.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("tfoot", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-t-2 border-border bg-muted/30", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "td",
                {
                  colSpan: 2,
                  className: "px-4 py-3 font-semibold text-foreground hidden sm:table-cell",
                  children: "Warehouse Total"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 font-semibold text-foreground sm:hidden", children: "Warehouse Total" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-right font-bold tabular-nums text-foreground", children: masterTotal.toLocaleString() }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "hidden sm:table-cell" })
            ] }) })
          ]
        }
      ) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card-elevated rounded-lg overflow-hidden", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-muted/40 px-4 py-3 border-b border-border flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { className: "w-4 h-4 text-primary" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-semibold text-foreground", children: "Staff Sub-Inventories" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { variant: "secondary", className: "ml-auto", children: [
          staffInventories.length,
          " staff"
        ] })
      ] }),
      isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-4 space-y-3", children: Array.from({ length: 3 }).map((_, i) => (
        // biome-ignore lint/suspicious/noArrayIndexKey: skeleton loading rows
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-10 w-full" }, i)
      )) }) : staffInventories.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "px-4 py-8 text-center text-muted-foreground",
          "data-ocid": "reconciliation.staff_empty_state",
          children: "No staff inventory records found."
        }
      ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "divide-y divide-border", children: staffInventories.map(([staffId, items], staffIdx) => {
        const staffUser = userMap.get(staffId);
        const staffName = (staffUser == null ? void 0 : staffUser.name) ?? staffId;
        const staffTotal2 = items.reduce(
          (s, i) => s + Number(i.quantity),
          0
        );
        const isExpanded = expandedStaff.has(staffId);
        return /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            "data-ocid": `reconciliation.staff_item.${staffIdx + 1}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "button",
                {
                  type: "button",
                  className: "w-full flex items-center gap-3 px-4 py-3 hover:bg-muted/30 transition-colors text-left",
                  onClick: () => toggleStaff(staffId),
                  "data-ocid": `reconciliation.staff_toggle.${staffIdx + 1}`,
                  children: [
                    isExpanded ? /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { className: "w-4 h-4 text-muted-foreground flex-shrink-0" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "w-4 h-4 text-muted-foreground flex-shrink-0" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium text-foreground flex-1", children: staffName }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-sm text-muted-foreground", children: [
                      items.length,
                      " products"
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { variant: "outline", className: "ml-2 tabular-nums", children: [
                      staffTotal2.toLocaleString(),
                      " units"
                    ] })
                  ]
                }
              ),
              isExpanded && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto border-t border-border/60", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm table-alt", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "bg-muted/10", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-8 py-2 font-medium text-muted-foreground", children: "Product" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-2 font-medium text-muted-foreground hidden sm:table-cell", children: "SKU" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-right px-4 py-2 font-medium text-muted-foreground", children: "Qty" })
                ] }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("tbody", { children: [
                  items.map((item, iIdx) => {
                    const product = productMap.get(item.productId);
                    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "tr",
                      {
                        "data-ocid": `reconciliation.staff_item.${staffIdx + 1}.product.${iIdx + 1}`,
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-8 py-2 font-medium text-foreground", children: (product == null ? void 0 : product.name) ?? item.productId }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2 font-mono text-xs text-muted-foreground hidden sm:table-cell", children: (product == null ? void 0 : product.sku) ?? "—" }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2 text-right tabular-nums font-semibold", children: Number(item.quantity).toLocaleString() })
                        ]
                      },
                      item.id
                    );
                  }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-t border-border/60 bg-muted/10", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "td",
                      {
                        colSpan: 2,
                        className: "px-8 py-2 font-semibold text-muted-foreground",
                        children: "Subtotal"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2 text-right font-bold tabular-nums", children: staffTotal2.toLocaleString() })
                  ] })
                ] })
              ] }) })
            ]
          },
          staffId
        );
      }) })
    ] }),
    !isLoading && grandTotal > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card-elevated rounded-lg p-4 flex items-center justify-between bg-primary/5 border-primary/20", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display font-bold text-foreground", children: "Grand Total (All Inventories)" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "span",
        {
          className: "text-2xl font-display font-bold text-primary tabular-nums",
          "data-ocid": "reconciliation.grand_total",
          children: [
            grandTotal.toLocaleString(),
            " units"
          ]
        }
      )
    ] })
  ] }) });
}
export {
  ReconciliationPage as default
};
