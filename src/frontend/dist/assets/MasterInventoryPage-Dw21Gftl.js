import { d as createLucideIcon, c as useNavigate, b as useAppStore, a as useBackendActor, J as useMasterInventory, e as useProducts, K as useCreateProduct, L as useUpdateProduct, r as reactExports, j as jsxRuntimeExports, p as AppLayout, B as Button, P as Package, k as Badge } from "./index-CQMQz8iM.js";
import { D as Dialog, a as DialogContent, b as DialogHeader, c as DialogTitle, d as DialogFooter } from "./dialog-CcaFEb9i.js";
import { I as Input } from "./input-zoFFgr0h.js";
import { L as Label } from "./label-Dok3hDam.js";
import { S as Skeleton } from "./skeleton-BcdtOJ2v.js";
import { u as ue } from "./index-Blq14MFr.js";
import { P as Plus } from "./plus-AGvCtS9q.js";
import { B as Boxes } from "./boxes-BoNhncsP.js";
import { D as Download } from "./download-BJQf7I-s.js";
import { U as Upload } from "./upload-CKEm1PVt.js";
import { R as RefreshCw } from "./refresh-cw-BfgWSnXe.js";
import { P as Pencil } from "./pencil-c7aLBOXh.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "m12 5 7 7-7 7", key: "xquz4c" }]
];
const ArrowRight = createLucideIcon("arrow-right", __iconNode);
function MasterInventoryPage() {
  const navigate = useNavigate();
  const { currentDistributorId, currentUser } = useAppStore();
  const { actor } = useBackendActor();
  const {
    data: inventory = [],
    isLoading: invLoading,
    refetch
  } = useMasterInventory(currentDistributorId);
  const { data: products = [], isLoading: prodLoading } = useProducts(currentDistributorId);
  const createProduct = useCreateProduct();
  const updateProduct = useUpdateProduct();
  const [productModal, setProductModal] = reactExports.useState(false);
  const [editingProduct, setEditingProduct] = reactExports.useState(null);
  const [form, setForm] = reactExports.useState({
    sku: "",
    name: "",
    category: "",
    unitCost: ""
  });
  const fileInputRef = reactExports.useRef(null);
  const isLoading = invLoading || prodLoading;
  const productMap = new Map(products.map((p) => [p.id, p]));
  const totalSKUs = inventory.length;
  const totalUnits = inventory.reduce(
    (sum, item) => sum + Number(item.totalQty),
    0
  );
  function openAddModal() {
    setEditingProduct(null);
    setForm({ sku: "", name: "", category: "", unitCost: "" });
    setProductModal(true);
  }
  function openEditModal(product) {
    setEditingProduct(product);
    setForm({
      sku: product.sku,
      name: product.name,
      category: product.category,
      unitCost: String(product.unitCost)
    });
    setProductModal(true);
  }
  async function handleProductSubmit() {
    if (!currentDistributorId || !currentUser) return;
    const unitCost = Number.parseFloat(form.unitCost);
    if (!form.sku || !form.name || Number.isNaN(unitCost)) {
      ue.error("SKU, Name, and Unit Cost are required.");
      return;
    }
    const now = BigInt(Date.now()) * BigInt(1e6);
    try {
      if (editingProduct) {
        await updateProduct.mutateAsync({
          ...editingProduct,
          sku: form.sku,
          name: form.name,
          category: form.category,
          unitCost
        });
        ue.success("Product updated.");
      } else {
        await createProduct.mutateAsync({
          id: crypto.randomUUID(),
          sku: form.sku,
          name: form.name,
          category: form.category,
          unitCost,
          distributorId: currentDistributorId,
          isActive: true,
          createdAt: now,
          createdBy: currentUser.id
        });
        ue.success("Product added.");
      }
      setProductModal(false);
    } catch (e) {
      ue.error(e instanceof Error ? e.message : "Failed to save product.");
    }
  }
  async function handleExportCSV() {
    if (!actor || !currentDistributorId) return;
    try {
      const csv = await actor.exportInventoryCSV(currentDistributorId);
      const blob = new Blob([csv], { type: "text/csv" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "inventory.csv";
      a.click();
      URL.revokeObjectURL(url);
      ue.success("CSV exported.");
    } catch {
      ue.error("Export failed.");
    }
  }
  async function handleImportCSV(e) {
    var _a;
    if (!actor || !currentDistributorId || !currentUser) return;
    const file = (_a = e.target.files) == null ? void 0 : _a[0];
    if (!file) return;
    const text = await file.text();
    try {
      const r = await actor.importInventoryCSV(
        text,
        currentDistributorId,
        currentUser.id
      );
      if (r.__kind__ === "err") throw new Error(r.err);
      ue.success(`Imported ${Number(r.ok)} records.`);
      refetch();
    } catch (err) {
      ue.error(err instanceof Error ? err.message : "Import failed.");
    }
    e.target.value = "";
  }
  const isSubmitting = createProduct.isPending || updateProduct.isPending;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(AppLayout, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 sm:p-6 space-y-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "h1",
            {
              className: "text-2xl font-display font-bold text-foreground",
              "data-ocid": "master-inventory.page",
              children: "Master Inventory"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-0.5", children: "Main Warehouse Stock" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              variant: "outline",
              size: "sm",
              onClick: () => navigate({ to: "/inventory/receive" }),
              "data-ocid": "master-inventory.receive_button",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-4 h-4 mr-1" }),
                " Receive PO"
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              variant: "outline",
              size: "sm",
              onClick: () => navigate({ to: "/inventory/issue" }),
              "data-ocid": "master-inventory.issue_button",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "w-4 h-4 mr-1" }),
                " Stock Issue"
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              variant: "outline",
              size: "sm",
              onClick: () => navigate({ to: "/inventory/reconciliation" }),
              "data-ocid": "master-inventory.reconcile_button",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Boxes, { className: "w-4 h-4 mr-1" }),
                " Reconciliation"
              ]
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card-elevated rounded-lg p-4 flex items-center gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-2 bg-primary/10 rounded-md", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Package, { className: "w-5 h-5 text-primary" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Total SKUs" }),
            isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-6 w-12 mt-1" }) : /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xl font-bold font-display text-foreground", children: totalSKUs })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card-elevated rounded-lg p-4 flex items-center gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-2 bg-primary/10 rounded-md", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Boxes, { className: "w-5 h-5 text-primary" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Total Units" }),
            isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-6 w-16 mt-1" }) : /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xl font-bold font-display text-foreground", children: totalUnits.toLocaleString() })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card-elevated rounded-lg p-4 flex flex-wrap gap-2 items-center justify-between", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            size: "sm",
            onClick: openAddModal,
            "data-ocid": "master-inventory.add_product_button",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-4 h-4 mr-1" }),
              " Add Product"
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              variant: "outline",
              size: "sm",
              onClick: handleExportCSV,
              "data-ocid": "master-inventory.export_button",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { className: "w-4 h-4 mr-1" }),
                " Export CSV"
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              variant: "outline",
              size: "sm",
              onClick: () => {
                var _a;
                return (_a = fileInputRef.current) == null ? void 0 : _a.click();
              },
              "data-ocid": "master-inventory.import_button",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Upload, { className: "w-4 h-4 mr-1" }),
                " Import CSV"
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              variant: "ghost",
              size: "sm",
              onClick: () => refetch(),
              "data-ocid": "master-inventory.refresh_button",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(RefreshCw, { className: "w-4 h-4" })
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "input",
          {
            ref: fileInputRef,
            type: "file",
            accept: ".csv",
            className: "hidden",
            onChange: handleImportCSV
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "card-elevated rounded-lg overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm table-alt", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "bg-muted/60", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3 font-semibold text-muted-foreground", children: "SKU" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3 font-semibold text-muted-foreground", children: "Product Name" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3 font-semibold text-muted-foreground hidden sm:table-cell", children: "Category" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-right px-4 py-3 font-semibold text-muted-foreground", children: "Qty" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-right px-4 py-3 font-semibold text-muted-foreground hidden sm:table-cell", children: "Avg Cost" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-right px-4 py-3 font-semibold text-muted-foreground", children: "Actions" })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: isLoading ? Array.from({ length: 5 }).map((_, i) => (
          // biome-ignore lint/suspicious/noArrayIndexKey: skeleton loading rows
          /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-t border-border", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-20" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-32" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 hidden sm:table-cell", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-24" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-right", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-12 ml-auto" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-right hidden sm:table-cell", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-16 ml-auto" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-right", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-7 w-16 ml-auto" }) })
          ] }, i)
        )) : inventory.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "td",
          {
            colSpan: 6,
            className: "px-4 py-12 text-center",
            "data-ocid": "master-inventory.empty_state",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Package, { className: "w-10 h-10 mx-auto text-muted-foreground/40 mb-3" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground font-medium", children: "No inventory yet" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-1", children: "Add products or receive a PO to get started." })
            ]
          }
        ) }) : inventory.map((item, idx) => {
          const product = productMap.get(item.productId);
          return /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "tr",
            {
              "data-ocid": `master-inventory.item.${idx + 1}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 font-mono text-xs text-muted-foreground", children: (product == null ? void 0 : product.sku) ?? "—" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 font-medium text-foreground", children: (product == null ? void 0 : product.name) ?? item.productId }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 hidden sm:table-cell", children: (product == null ? void 0 : product.category) ? /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "secondary", children: product.category }) : "—" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-right font-semibold tabular-nums", children: Number(item.totalQty).toLocaleString() }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "px-4 py-3 text-right text-muted-foreground hidden sm:table-cell tabular-nums", children: [
                  "$",
                  item.avgUnitCost.toFixed(2)
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-right", children: product && /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    variant: "ghost",
                    size: "sm",
                    onClick: () => openEditModal(product),
                    "data-ocid": `master-inventory.edit_button.${idx + 1}`,
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(Pencil, { className: "w-3.5 h-3.5" })
                  }
                ) })
              ]
            },
            item.productId
          );
        }) })
      ] }) }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open: productModal, onOpenChange: setProductModal, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogContent, { "data-ocid": "master-inventory.dialog", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { children: editingProduct ? "Edit Product" : "Add Product" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4 py-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "prod-sku", children: "SKU *" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              id: "prod-sku",
              placeholder: "e.g. PROD-001",
              value: form.sku,
              onChange: (e) => setForm({ ...form, sku: e.target.value }),
              "data-ocid": "master-inventory.sku_input"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "prod-name", children: "Product Name *" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              id: "prod-name",
              placeholder: "e.g. Whey Protein 1kg",
              value: form.name,
              onChange: (e) => setForm({ ...form, name: e.target.value }),
              "data-ocid": "master-inventory.name_input"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "prod-cat", children: "Category" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              id: "prod-cat",
              placeholder: "e.g. Supplements",
              value: form.category,
              onChange: (e) => setForm({ ...form, category: e.target.value }),
              "data-ocid": "master-inventory.category_input"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "prod-cost", children: "Unit Cost *" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              id: "prod-cost",
              type: "number",
              step: "0.01",
              min: "0",
              placeholder: "0.00",
              value: form.unitCost,
              onChange: (e) => setForm({ ...form, unitCost: e.target.value }),
              "data-ocid": "master-inventory.unit_cost_input"
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogFooter, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            variant: "outline",
            onClick: () => setProductModal(false),
            "data-ocid": "master-inventory.cancel_button",
            children: "Cancel"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            onClick: handleProductSubmit,
            disabled: isSubmitting,
            "data-ocid": "master-inventory.submit_button",
            children: isSubmitting ? "Saving…" : editingProduct ? "Update Product" : "Add Product"
          }
        )
      ] })
    ] }) })
  ] });
}
export {
  MasterInventoryPage as default
};
