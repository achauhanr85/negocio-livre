import { d as createLucideIcon, c as useNavigate, b as useAppStore, F as useVendors, e as useProducts, M as useReceivePO, r as reactExports, j as jsxRuntimeExports, p as AppLayout, B as Button } from "./index-CQMQz8iM.js";
import { I as Input } from "./input-zoFFgr0h.js";
import { L as Label } from "./label-Dok3hDam.js";
import { S as Skeleton } from "./skeleton-BcdtOJ2v.js";
import { u as ue } from "./index-Blq14MFr.js";
import { A as ArrowLeft } from "./arrow-left-FjoYK2-v.js";
import { T as Trash2 } from "./trash-2-B9L2tO1v.js";
import { P as Plus } from "./plus-AGvCtS9q.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["rect", { width: "16", height: "20", x: "4", y: "2", rx: "2", key: "1nb95v" }],
  ["line", { x1: "8", x2: "16", y1: "6", y2: "6", key: "x4nwl0" }],
  ["line", { x1: "16", x2: "16", y1: "14", y2: "18", key: "wjye3r" }],
  ["path", { d: "M16 10h.01", key: "1m94wz" }],
  ["path", { d: "M12 10h.01", key: "1nrarc" }],
  ["path", { d: "M8 10h.01", key: "19clt8" }],
  ["path", { d: "M12 14h.01", key: "1etili" }],
  ["path", { d: "M8 14h.01", key: "6423bh" }],
  ["path", { d: "M12 18h.01", key: "mhygvu" }],
  ["path", { d: "M8 18h.01", key: "lrp35t" }]
];
const Calculator = createLucideIcon("calculator", __iconNode);
function newLine() {
  return { productId: "", quantity: "", unitCost: "" };
}
function ReceivePOPage() {
  const navigate = useNavigate();
  const { currentDistributorId, currentUser } = useAppStore();
  const { data: vendors = [], isLoading: vendorsLoading } = useVendors(currentDistributorId);
  const { data: products = [], isLoading: productsLoading } = useProducts(currentDistributorId);
  const receivePO = useReceivePO();
  const [vendorId, setVendorId] = reactExports.useState("");
  const [lines, setLines] = reactExports.useState([newLine()]);
  const isLoading = vendorsLoading || productsLoading;
  function updateLine(idx, field, value) {
    setLines(
      (prev) => prev.map((l, i) => i === idx ? { ...l, [field]: value } : l)
    );
  }
  function addLine() {
    setLines((prev) => [...prev, newLine()]);
  }
  function removeLine(idx) {
    setLines((prev) => prev.filter((_, i) => i !== idx));
  }
  const totalCost = lines.reduce((sum, l) => {
    const qty = Number.parseFloat(l.quantity) || 0;
    const cost = Number.parseFloat(l.unitCost) || 0;
    return sum + qty * cost;
  }, 0);
  async function handleSubmit(e) {
    e.preventDefault();
    if (!currentDistributorId || !currentUser) return;
    if (!vendorId) {
      ue.error("Please select a vendor.");
      return;
    }
    const validLines = lines.filter(
      (l) => l.productId && l.quantity && l.unitCost
    );
    if (validLines.length === 0) {
      ue.error("Add at least one line item.");
      return;
    }
    const now = BigInt(Date.now()) * BigInt(1e6);
    try {
      await receivePO.mutateAsync({
        id: crypto.randomUUID(),
        vendorId,
        distributorId: currentDistributorId,
        createdBy: currentUser.id,
        receivedAt: now,
        totalCost,
        lineItems: validLines.map((l) => ({
          productId: l.productId,
          quantity: BigInt(Math.round(Number.parseFloat(l.quantity))),
          unitCost: Number.parseFloat(l.unitCost)
        }))
      });
      ue.success("Purchase Order received successfully!");
      navigate({ to: "/inventory" });
    } catch (err) {
      ue.error(err instanceof Error ? err.message : "Failed to receive PO.");
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(AppLayout, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 sm:p-6 max-w-3xl mx-auto space-y-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          variant: "ghost",
          size: "sm",
          onClick: () => navigate({ to: "/inventory" }),
          "data-ocid": "receive-po.back_button",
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
            "data-ocid": "receive-po.page",
            children: "Receive Purchase Order"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Record incoming stock from a vendor" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, className: "space-y-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card-elevated rounded-lg p-4 space-y-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-semibold text-foreground", children: "Vendor" }),
        isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-9 w-full" }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "vendor-select", children: "Select Vendor *" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "select",
            {
              id: "vendor-select",
              className: "w-full h-9 rounded-md border border-input bg-background px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring",
              value: vendorId,
              onChange: (e) => setVendorId(e.target.value),
              "data-ocid": "receive-po.vendor_select",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "", children: "— Choose vendor —" }),
                vendors.map((v) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: v.id, children: v.name }, v.id))
              ]
            }
          ),
          vendors.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "No vendors found. Add vendors first." })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card-elevated rounded-lg p-4 space-y-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-semibold text-foreground", children: "Line Items" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-b border-border", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left pb-2 font-medium text-muted-foreground", children: "Product" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-right pb-2 font-medium text-muted-foreground w-24", children: "Qty" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-right pb-2 font-medium text-muted-foreground w-28", children: "Unit Cost" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-right pb-2 font-medium text-muted-foreground w-28 hidden sm:table-cell", children: "Subtotal" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "w-10" })
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { className: "divide-y divide-border", children: lines.map((line, idx) => {
            const sub = (Number.parseFloat(line.quantity) || 0) * (Number.parseFloat(line.unitCost) || 0);
            return (
              // biome-ignore lint/suspicious/noArrayIndexKey: user-managed ephemeral rows
              /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { "data-ocid": `receive-po.item.${idx + 1}`, children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-2 pr-2", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "select",
                  {
                    className: "w-full h-8 rounded-md border border-input bg-background px-2 text-sm focus:outline-none focus:ring-1 focus:ring-ring",
                    value: line.productId,
                    onChange: (e) => updateLine(idx, "productId", e.target.value),
                    "data-ocid": `receive-po.product_select.${idx + 1}`,
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "", children: "— Product —" }),
                      products.map((p) => /* @__PURE__ */ jsxRuntimeExports.jsxs("option", { value: p.id, children: [
                        p.name,
                        " (",
                        p.sku,
                        ")"
                      ] }, p.id))
                    ]
                  }
                ) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-2 px-1", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    type: "number",
                    min: "1",
                    step: "1",
                    className: "h-8 text-right",
                    placeholder: "0",
                    value: line.quantity,
                    onChange: (e) => updateLine(idx, "quantity", e.target.value),
                    "data-ocid": `receive-po.qty_input.${idx + 1}`
                  }
                ) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-2 px-1", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    type: "number",
                    min: "0",
                    step: "0.01",
                    className: "h-8 text-right",
                    placeholder: "0.00",
                    value: line.unitCost,
                    onChange: (e) => updateLine(idx, "unitCost", e.target.value),
                    "data-ocid": `receive-po.cost_input.${idx + 1}`
                  }
                ) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "py-2 pl-2 text-right tabular-nums font-medium hidden sm:table-cell", children: [
                  "$",
                  sub.toFixed(2)
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-2 pl-2 text-right", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    type: "button",
                    variant: "ghost",
                    size: "sm",
                    className: "h-8 w-8 p-0 text-destructive hover:text-destructive",
                    onClick: () => removeLine(idx),
                    disabled: lines.length === 1,
                    "data-ocid": `receive-po.delete_button.${idx + 1}`,
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "w-3.5 h-3.5" })
                  }
                ) })
              ] }, idx)
            );
          }) })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            type: "button",
            variant: "outline",
            size: "sm",
            onClick: addLine,
            "data-ocid": "receive-po.add_line_button",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-4 h-4 mr-1" }),
              " Add Item"
            ]
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card-elevated rounded-lg p-4 flex items-center justify-between", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-muted-foreground", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Calculator, { className: "w-4 h-4" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-medium", children: "Total Cost" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "span",
          {
            className: "text-2xl font-display font-bold text-foreground tabular-nums",
            "data-ocid": "receive-po.total_cost",
            children: [
              "$",
              totalCost.toFixed(2)
            ]
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-end gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            type: "button",
            variant: "outline",
            onClick: () => navigate({ to: "/inventory" }),
            "data-ocid": "receive-po.cancel_button",
            children: "Cancel"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            type: "submit",
            disabled: receivePO.isPending,
            "data-ocid": "receive-po.submit_button",
            children: receivePO.isPending ? "Submitting…" : "Submit PO"
          }
        )
      ] })
    ] })
  ] }) });
}
export {
  ReceivePOPage as default
};
