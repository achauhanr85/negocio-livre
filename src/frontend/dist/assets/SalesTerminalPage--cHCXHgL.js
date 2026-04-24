import { d as createLucideIcon, c as useNavigate, b as useAppStore, r as reactExports, V as PaymentType, ac as useCreateSale, j as jsxRuntimeExports, p as AppLayout, B as Button, S as ShoppingCart, l as PaymentStatus, g as useCustomers, Q as ChevronDown, e as useProducts } from "./index-CQMQz8iM.js";
import { I as Input } from "./input-zoFFgr0h.js";
import { L as Label } from "./label-Dok3hDam.js";
import { u as ue } from "./index-Blq14MFr.js";
import { A as ArrowLeft } from "./arrow-left-FjoYK2-v.js";
import { T as Trash2 } from "./trash-2-B9L2tO1v.js";
import { P as Plus } from "./plus-AGvCtS9q.js";
import { S as Search } from "./search-CTdqm_MF.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2", key: "1yyitq" }],
  ["circle", { cx: "9", cy: "7", r: "4", key: "nufk8" }],
  ["line", { x1: "19", x2: "19", y1: "8", y2: "14", key: "1bvyxn" }],
  ["line", { x1: "22", x2: "16", y1: "11", y2: "11", key: "1shjgl" }]
];
const UserPlus = createLucideIcon("user-plus", __iconNode);
function lineTotal(row) {
  return row.quantity * row.unitPrice * (1 - row.discount / 100);
}
function newRow() {
  return {
    id: crypto.randomUUID(),
    productId: "",
    quantity: 1,
    unitPrice: 0,
    discount: 0
  };
}
function CustomerPicker({
  distributorId,
  selected,
  onSelect,
  onAddNew
}) {
  const { data: customers = [], isLoading } = useCustomers(distributorId);
  const [search, setSearch] = reactExports.useState("");
  const [open, setOpen] = reactExports.useState(false);
  const filtered = reactExports.useMemo(
    () => customers.filter(
      (c) => c.name.toLowerCase().includes(search.toLowerCase()) || c.phone.includes(search)
    ),
    [customers, search]
  );
  const selected_customer = customers.find((c) => c.id === selected);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "button",
      {
        type: "button",
        "data-ocid": "sale.customer_select",
        onClick: () => setOpen((o) => !o),
        className: "flex w-full items-center justify-between rounded-md border border-input bg-background px-3 py-2 text-sm transition-smooth focus:outline-none focus:ring-2 focus:ring-ring",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "span",
            {
              className: selected_customer ? "text-foreground" : "text-muted-foreground",
              children: isLoading ? "Loading customers…" : selected_customer ? selected_customer.name : "Select a customer…"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { className: "h-4 w-4 text-muted-foreground" })
        ]
      }
    ),
    open && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute z-50 mt-1 w-full rounded-md border border-border bg-card shadow-lg", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-2 border-b border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "absolute left-2 top-2.5 h-3.5 w-3.5 text-muted-foreground" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            "data-ocid": "sale.customer_search_input",
            autoFocus: true,
            placeholder: "Search name or phone…",
            value: search,
            onChange: (e) => setSearch(e.target.value),
            className: "pl-7 h-8 text-sm"
          }
        )
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-h-52 overflow-y-auto", children: filtered.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-3 py-2 text-sm text-muted-foreground", children: "No customers found." }) : filtered.slice(0, 30).map((c) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          type: "button",
          onClick: () => {
            onSelect(c.id);
            setOpen(false);
            setSearch("");
          },
          className: "flex w-full flex-col px-3 py-2 text-sm hover:bg-muted transition-smooth",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium text-foreground", children: c.name }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: c.phone })
          ]
        },
        c.id
      )) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "border-t border-border p-2", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          type: "button",
          "data-ocid": "sale.add_new_customer_button",
          onClick: () => {
            setOpen(false);
            onAddNew();
          },
          className: "flex w-full items-center gap-2 rounded-sm px-2 py-1.5 text-sm text-primary hover:bg-primary/10 transition-smooth",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(UserPlus, { className: "h-4 w-4" }),
            "Add New Customer"
          ]
        }
      ) })
    ] })
  ] });
}
function ProductSelector({
  distributorId,
  value,
  onChange,
  rowIndex
}) {
  const { data: products = [], isLoading } = useProducts(distributorId);
  const [search, setSearch] = reactExports.useState("");
  const [open, setOpen] = reactExports.useState(false);
  const filtered = reactExports.useMemo(
    () => products.filter(
      (p) => p.isActive && (p.name.toLowerCase().includes(search.toLowerCase()) || p.sku.toLowerCase().includes(search.toLowerCase()))
    ),
    [products, search]
  );
  const selected = products.find((p) => p.id === value);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "button",
      {
        type: "button",
        "data-ocid": `sale.product_select.${rowIndex + 1}`,
        onClick: () => setOpen((o) => !o),
        className: "flex w-full items-center justify-between rounded-md border border-input bg-background px-2 py-1.5 text-sm transition-smooth hover:border-primary/50",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "span",
            {
              className: selected ? "text-foreground truncate" : "text-muted-foreground",
              children: isLoading ? "…" : selected ? selected.name : "Select product"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { className: "h-3.5 w-3.5 shrink-0 text-muted-foreground ml-1" })
        ]
      }
    ),
    open && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute z-50 mt-1 w-72 rounded-md border border-border bg-card shadow-lg", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-2 border-b border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        Input,
        {
          autoFocus: true,
          placeholder: "Search product…",
          value: search,
          onChange: (e) => setSearch(e.target.value),
          className: "h-7 text-xs"
        }
      ) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-h-44 overflow-y-auto", children: [
        filtered.slice(0, 20).map((p) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            onClick: () => {
              onChange(p.id, p.unitCost);
              setOpen(false);
              setSearch("");
            },
            className: "flex w-full items-center justify-between px-3 py-2 text-sm hover:bg-muted transition-smooth",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-left", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-medium text-foreground truncate max-w-40", children: p.name }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground", children: p.sku })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs font-mono text-foreground ml-2", children: [
                "$",
                p.unitCost.toFixed(2)
              ] })
            ]
          },
          p.id
        )),
        filtered.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-3 py-2 text-sm text-muted-foreground", children: "No products found." })
      ] })
    ] })
  ] });
}
function SalesTerminalPage() {
  const navigate = useNavigate();
  const { currentUser, currentDistributorId } = useAppStore();
  const distributorId = currentDistributorId ?? "";
  const [customerId, setCustomerId] = reactExports.useState("");
  const [rows, setRows] = reactExports.useState([newRow()]);
  const [overallDiscount, setOverallDiscount] = reactExports.useState(0);
  const [paymentType, setPaymentType] = reactExports.useState(PaymentType.Cash);
  const [splitCash, setSplitCash] = reactExports.useState(0);
  const [splitCredit, setSplitCredit] = reactExports.useState(0);
  const [splitBank, setSplitBank] = reactExports.useState(0);
  const [errors, setErrors] = reactExports.useState({});
  const createSale = useCreateSale();
  const subtotal = reactExports.useMemo(
    () => rows.reduce((sum, r) => sum + lineTotal(r), 0),
    [rows]
  );
  const total = reactExports.useMemo(
    () => subtotal * (1 - overallDiscount / 100),
    [subtotal, overallDiscount]
  );
  const splitTotal = reactExports.useMemo(
    () => splitCash + splitCredit + splitBank,
    [splitCash, splitCredit, splitBank]
  );
  const addRow = reactExports.useCallback(() => setRows((rs) => [...rs, newRow()]), []);
  const removeRow = reactExports.useCallback(
    (id) => setRows((rs) => rs.filter((r) => r.id !== id)),
    []
  );
  const updateRow = reactExports.useCallback(
    (id, key, val) => {
      setRows((rs) => rs.map((r) => r.id === id ? { ...r, [key]: val } : r));
    },
    []
  );
  function validate() {
    const e = {};
    if (!customerId) e.customer = "Please select a customer.";
    if (rows.length === 0) e.items = "Add at least one line item.";
    rows.forEach((r, i) => {
      if (!r.productId) e[`row_product_${i}`] = "Select a product.";
      if (r.quantity <= 0) e[`row_qty_${i}`] = "Qty must be > 0.";
      if (r.unitPrice <= 0) e[`row_price_${i}`] = "Unit price must be > 0.";
    });
    if (paymentType === PaymentType.Split) {
      if (Math.abs(splitTotal - total) > 0.01) {
        e.split = `Split amounts must sum to total ($${total.toFixed(2)}). Currently: $${splitTotal.toFixed(2)}.`;
      }
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  }
  async function handleSubmit() {
    if (!validate()) return;
    const lineItems = rows.map((r) => ({
      productId: r.productId,
      quantity: BigInt(r.quantity),
      unitPrice: r.unitPrice,
      discount: r.discount,
      lineTotal: lineTotal(r)
    }));
    const splitDetails = paymentType === PaymentType.Split ? {
      cashAmount: splitCash,
      creditAmount: splitCredit,
      bankAmount: splitBank
    } : void 0;
    const now = BigInt(Date.now()) * BigInt(1e6);
    try {
      await createSale.mutateAsync({
        id: crypto.randomUUID(),
        customerId,
        staffUserId: (currentUser == null ? void 0 : currentUser.id) ?? "",
        distributorId,
        lineItems,
        subtotal,
        discount: overallDiscount,
        total,
        paymentType,
        paymentStatus: paymentType === PaymentType.Credit ? PaymentStatus.Pending : PaymentStatus.Paid,
        splitDetails,
        createdBy: (currentUser == null ? void 0 : currentUser.id) ?? "",
        updatedBy: (currentUser == null ? void 0 : currentUser.id) ?? "",
        createdAt: now,
        updatedAt: now
      });
      ue.success("Sale completed successfully!");
      navigate({ to: "/sales" });
    } catch (err) {
      ue.error(
        `Failed to create sale: ${err instanceof Error ? err.message : "Unknown error"}`
      );
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(AppLayout, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-4xl px-4 py-6 space-y-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      Button,
      {
        variant: "ghost",
        size: "sm",
        "data-ocid": "sale.back_link",
        onClick: () => navigate({ to: "/sales" }),
        className: "gap-1.5 text-muted-foreground hover:text-foreground",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "h-4 w-4" }),
          "Sales History"
        ]
      }
    ) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingCart, { className: "h-5 w-5 text-primary" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-display font-bold text-foreground", children: "New Sale" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card-elevated rounded-lg p-4 space-y-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-sm font-semibold text-foreground uppercase tracking-wide", children: "Step 1 — Customer" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "customer", children: "Customer" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          CustomerPicker,
          {
            distributorId,
            selected: customerId,
            onSelect: setCustomerId,
            onAddNew: () => navigate({ to: "/customers" })
          }
        ),
        errors.customer && /* @__PURE__ */ jsxRuntimeExports.jsx(
          "p",
          {
            "data-ocid": "sale.customer.field_error",
            className: "text-xs text-destructive mt-1",
            children: errors.customer
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card-elevated rounded-lg p-4 space-y-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-sm font-semibold text-foreground uppercase tracking-wide", children: "Step 2 — Line Items" }),
      errors.items && /* @__PURE__ */ jsxRuntimeExports.jsx(
        "p",
        {
          "data-ocid": "sale.items.field_error",
          className: "text-xs text-destructive",
          children: errors.items
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "hidden md:grid md:grid-cols-[2fr_1fr_1fr_1fr_1fr_auto] gap-2 text-xs font-semibold text-muted-foreground uppercase tracking-wide px-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Product" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Qty" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Unit Price" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Discount %" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Line Total" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", {})
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", "data-ocid": "sale.items.list", children: rows.map((row, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          "data-ocid": `sale.item.${i + 1}`,
          className: "grid grid-cols-1 md:grid-cols-[2fr_1fr_1fr_1fr_1fr_auto] gap-2 p-3 rounded-md bg-muted/30 border border-border",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs text-muted-foreground md:hidden", children: "Product" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                ProductSelector,
                {
                  distributorId,
                  value: row.productId,
                  rowIndex: i,
                  onChange: (productId, unitPrice) => {
                    updateRow(row.id, "productId", productId);
                    updateRow(row.id, "unitPrice", unitPrice);
                  }
                }
              ),
              errors[`row_product_${i}`] && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-destructive mt-0.5", children: errors[`row_product_${i}`] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs text-muted-foreground md:hidden", children: "Qty" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  "data-ocid": `sale.qty_input.${i + 1}`,
                  type: "number",
                  min: 1,
                  value: row.quantity,
                  onChange: (e) => updateRow(row.id, "quantity", Number(e.target.value)),
                  className: "h-9 text-sm"
                }
              ),
              errors[`row_qty_${i}`] && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-destructive mt-0.5", children: errors[`row_qty_${i}`] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs text-muted-foreground md:hidden", children: "Unit Price" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute left-2.5 top-2 text-xs text-muted-foreground", children: "$" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    "data-ocid": `sale.unit_price_input.${i + 1}`,
                    type: "number",
                    min: 0,
                    step: 0.01,
                    value: row.unitPrice,
                    onChange: (e) => updateRow(row.id, "unitPrice", Number(e.target.value)),
                    className: "h-9 pl-6 text-sm"
                  }
                )
              ] }),
              errors[`row_price_${i}`] && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-destructive mt-0.5", children: errors[`row_price_${i}`] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs text-muted-foreground md:hidden", children: "Discount %" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    "data-ocid": `sale.discount_input.${i + 1}`,
                    type: "number",
                    min: 0,
                    max: 100,
                    value: row.discount,
                    onChange: (e) => updateRow(row.id, "discount", Number(e.target.value)),
                    className: "h-9 pr-6 text-sm"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute right-2.5 top-2 text-xs text-muted-foreground", children: "%" })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "md:hidden text-xs text-muted-foreground mr-1", children: "Line Total:" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-sm font-semibold font-mono text-foreground", children: [
                "$",
                lineTotal(row).toFixed(2)
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                variant: "ghost",
                size: "sm",
                "data-ocid": `sale.remove_item_button.${i + 1}`,
                onClick: () => removeRow(row.id),
                disabled: rows.length === 1,
                className: "h-9 w-9 p-0 text-destructive hover:bg-destructive/10",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "h-4 w-4" })
              }
            ) })
          ]
        },
        row.id
      )) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          variant: "outline",
          size: "sm",
          "data-ocid": "sale.add_item_button",
          onClick: addRow,
          className: "gap-1.5",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-4 w-4" }),
            "Add Item"
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card-elevated rounded-lg p-4 space-y-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-sm font-semibold text-foreground uppercase tracking-wide", children: "Summary" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2 text-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Subtotal" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono font-medium", children: [
              "$",
              subtotal.toFixed(2)
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Label,
              {
                htmlFor: "overall-discount",
                className: "text-muted-foreground shrink-0",
                children: "Overall Discount %"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative w-24", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  id: "overall-discount",
                  "data-ocid": "sale.overall_discount_input",
                  type: "number",
                  min: 0,
                  max: 100,
                  value: overallDiscount,
                  onChange: (e) => setOverallDiscount(Number(e.target.value)),
                  className: "h-7 pr-6 text-sm text-right"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute right-2 top-1 text-xs text-muted-foreground", children: "%" })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between border-t border-border pt-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-foreground", children: "Total" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono font-bold text-lg text-primary", children: [
              "$",
              total.toFixed(2)
            ] })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card-elevated rounded-lg p-4 space-y-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-sm font-semibold text-foreground uppercase tracking-wide", children: "Payment" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs text-muted-foreground mb-2 block", children: "Payment Type" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 gap-2", children: [
            PaymentType.Cash,
            PaymentType.Credit,
            PaymentType.Bank,
            PaymentType.Split
          ].map((pt) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              "data-ocid": `sale.payment_type_${pt.toLowerCase()}`,
              onClick: () => setPaymentType(pt),
              className: `rounded-md border px-3 py-2 text-sm font-medium transition-smooth ${paymentType === pt ? "border-primary bg-primary/10 text-primary" : "border-border bg-background text-foreground hover:bg-muted"}`,
              children: pt
            },
            pt
          )) })
        ] }),
        paymentType === PaymentType.Split && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "space-y-2 pt-1",
            "data-ocid": "sale.split_payment_section",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
                "Must sum to",
                " ",
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono font-semibold text-foreground", children: [
                  "$",
                  total.toFixed(2)
                ] }),
                " ",
                "(current:",
                " ",
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "span",
                  {
                    className: `font-mono font-semibold ${Math.abs(splitTotal - total) > 0.01 ? "text-destructive" : "text-foreground"}`,
                    children: [
                      "$",
                      splitTotal.toFixed(2)
                    ]
                  }
                ),
                ")"
              ] }),
              [
                {
                  label: "Cash",
                  val: splitCash,
                  set: setSplitCash,
                  id: "sale.split_cash_input"
                },
                {
                  label: "Credit",
                  val: splitCredit,
                  set: setSplitCredit,
                  id: "sale.split_credit_input"
                },
                {
                  label: "Bank",
                  val: splitBank,
                  set: setSplitBank,
                  id: "sale.split_bank_input"
                }
              ].map(({ label, val, set, id }) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "w-14 shrink-0 text-xs", children: label }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative flex-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute left-2 top-1.5 text-xs text-muted-foreground", children: "$" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      "data-ocid": id,
                      type: "number",
                      min: 0,
                      step: 0.01,
                      value: val,
                      onChange: (e) => set(Number(e.target.value)),
                      className: "h-7 pl-5 text-sm"
                    }
                  )
                ] })
              ] }, label)),
              errors.split && /* @__PURE__ */ jsxRuntimeExports.jsx(
                "p",
                {
                  "data-ocid": "sale.split.field_error",
                  className: "text-xs text-destructive",
                  children: errors.split
                }
              )
            ]
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-end gap-3 pb-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          variant: "outline",
          "data-ocid": "sale.cancel_button",
          onClick: () => navigate({ to: "/sales" }),
          children: "Cancel"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          "data-ocid": "sale.submit_button",
          disabled: createSale.isPending,
          onClick: handleSubmit,
          className: "gap-2 px-6",
          children: createSale.isPending ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-4 w-4 animate-spin rounded-full border-2 border-primary-foreground border-t-transparent" }),
            "Processing…"
          ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingCart, { className: "h-4 w-4" }),
            "Complete Sale"
          ] })
        }
      )
    ] })
  ] }) });
}
export {
  SalesTerminalPage as default
};
