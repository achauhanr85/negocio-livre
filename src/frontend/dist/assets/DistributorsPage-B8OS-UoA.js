import { d as createLucideIcon, m as useDistributors, n as useCreateDistributor, o as useUpdateDistributor, b as useAppStore, r as reactExports, j as jsxRuntimeExports, p as AppLayout, B as Button, k as Badge } from "./index-CQMQz8iM.js";
import { D as Dialog, a as DialogContent, b as DialogHeader, c as DialogTitle, d as DialogFooter } from "./dialog-CcaFEb9i.js";
import { I as Input } from "./input-zoFFgr0h.js";
import { L as Label } from "./label-Dok3hDam.js";
import { S as Skeleton } from "./skeleton-BcdtOJ2v.js";
import { u as ue } from "./index-Blq14MFr.js";
import { P as Plus } from "./plus-AGvCtS9q.js";
import { P as Pencil } from "./pencil-c7aLBOXh.js";
import { B as Ban } from "./ban-BDk-HC_P.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["rect", { width: "16", height: "20", x: "4", y: "2", rx: "2", ry: "2", key: "76otgf" }],
  ["path", { d: "M9 22v-4h6v4", key: "r93iot" }],
  ["path", { d: "M8 6h.01", key: "1dz90k" }],
  ["path", { d: "M16 6h.01", key: "1x0f13" }],
  ["path", { d: "M12 6h.01", key: "1vi96p" }],
  ["path", { d: "M12 10h.01", key: "1nrarc" }],
  ["path", { d: "M12 14h.01", key: "1etili" }],
  ["path", { d: "M16 10h.01", key: "1m94wz" }],
  ["path", { d: "M16 14h.01", key: "1gbofw" }],
  ["path", { d: "M8 10h.01", key: "19clt8" }],
  ["path", { d: "M8 14h.01", key: "6423bh" }]
];
const Building = createLucideIcon("building", __iconNode);
const EMPTY_FORM = {
  name: "",
  address: "",
  taxId: "",
  phone: ""
};
function DistributorsPage() {
  const { data: distributors = [], isLoading } = useDistributors();
  const createDistributor = useCreateDistributor();
  const updateDistributor = useUpdateDistributor();
  const { currentUser, setCurrentDistributor } = useAppStore();
  const [open, setOpen] = reactExports.useState(false);
  const [editing, setEditing] = reactExports.useState(null);
  const [form, setForm] = reactExports.useState(EMPTY_FORM);
  const [errors, setErrors] = reactExports.useState({});
  function openAdd() {
    setEditing(null);
    setForm(EMPTY_FORM);
    setErrors({});
    setOpen(true);
  }
  function openEdit(d) {
    setEditing(d);
    setForm({
      name: d.name,
      address: d.address,
      taxId: d.taxId,
      phone: d.phone
    });
    setErrors({});
    setOpen(true);
  }
  function validate() {
    const e = {};
    if (!form.name.trim()) e.name = "Name is required";
    if (!form.address.trim()) e.address = "Address is required";
    if (!form.taxId.trim()) e.taxId = "Tax ID is required";
    if (!form.phone.trim()) e.phone = "Phone is required";
    setErrors(e);
    return Object.keys(e).length === 0;
  }
  async function handleSubmit() {
    if (!validate()) return;
    const now = BigInt(Date.now()) * BigInt(1e6);
    const userId = (currentUser == null ? void 0 : currentUser.id) ?? "";
    if (editing) {
      const updated = {
        ...editing,
        name: form.name,
        address: form.address,
        taxId: form.taxId,
        phone: form.phone
      };
      await updateDistributor.mutateAsync(updated);
      setCurrentDistributor(editing.id);
      ue.success("Distributor updated");
    } else {
      const dist = {
        id: crypto.randomUUID(),
        name: form.name,
        address: form.address,
        taxId: form.taxId,
        phone: form.phone,
        isActive: true,
        createdAt: now,
        createdBy: userId
      };
      await createDistributor.mutateAsync(dist);
      ue.success("Distributor created");
    }
    setOpen(false);
  }
  async function handleDeactivate(d) {
    await updateDistributor.mutateAsync({ ...d, isActive: false });
    ue.success(`${d.name} deactivated`);
  }
  const isPending = createDistributor.isPending || updateDistributor.isPending;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(AppLayout, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 md:p-6 space-y-5", "data-ocid": "distributors.page", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 bg-card border border-border rounded-lg px-5 py-4 shadow-xs", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-2 bg-primary/10 rounded-md", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Building, { className: "w-5 h-5 text-primary" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-xl font-display font-semibold text-foreground", children: "Distributor Management" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Manage all distributor accounts" })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            onClick: openAdd,
            "data-ocid": "distributors.add_button",
            className: "gap-2",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-4 h-4" }),
              "Add Distributor"
            ]
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-card border border-border rounded-lg shadow-xs overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "bg-muted/40 border-b border-border", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3 font-medium text-muted-foreground", children: "Name" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3 font-medium text-muted-foreground hidden md:table-cell", children: "Address" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3 font-medium text-muted-foreground hidden sm:table-cell", children: "Tax ID" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3 font-medium text-muted-foreground hidden lg:table-cell", children: "Phone" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3 font-medium text-muted-foreground", children: "Status" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-right px-4 py-3 font-medium text-muted-foreground", children: "Actions" })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { className: "divide-y divide-border", children: isLoading ? Array.from({ length: 4 }).map((_, i) => (
          // biome-ignore lint/suspicious/noArrayIndexKey: skeleton loading rows
          /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { children: Array.from({ length: 6 }).map((_2, j) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: skeleton loading rows
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-full" }) }, j)
          )) }, i)
        )) : distributors.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          "td",
          {
            colSpan: 6,
            className: "px-4 py-10 text-center text-muted-foreground",
            "data-ocid": "distributors.empty_state",
            children: "No distributors found. Add one to get started."
          }
        ) }) : distributors.map((d, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "tr",
          {
            className: "hover:bg-muted/20 transition-colors",
            "data-ocid": `distributors.item.${idx + 1}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 font-medium text-foreground", children: d.name }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-muted-foreground hidden md:table-cell max-w-[200px] truncate", children: d.address }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 font-mono text-xs text-muted-foreground hidden sm:table-cell", children: d.taxId }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-muted-foreground hidden lg:table-cell", children: d.phone }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                Badge,
                {
                  variant: d.isActive ? "default" : "secondary",
                  className: d.isActive ? "bg-emerald-100 text-emerald-700 border-emerald-200 hover:bg-emerald-100" : "",
                  children: d.isActive ? "Active" : "Inactive"
                }
              ) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-end gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Button,
                  {
                    size: "sm",
                    variant: "ghost",
                    onClick: () => openEdit(d),
                    "data-ocid": `distributors.edit_button.${idx + 1}`,
                    className: "gap-1 h-8 px-2",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Pencil, { className: "w-3.5 h-3.5" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "hidden sm:inline", children: "Edit" })
                    ]
                  }
                ),
                d.isActive && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Button,
                  {
                    size: "sm",
                    variant: "ghost",
                    onClick: () => handleDeactivate(d),
                    "data-ocid": `distributors.delete_button.${idx + 1}`,
                    className: "gap-1 h-8 px-2 text-destructive hover:text-destructive hover:bg-destructive/10",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Ban, { className: "w-3.5 h-3.5" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "hidden sm:inline", children: "Deactivate" })
                    ]
                  }
                )
              ] }) })
            ]
          },
          d.id
        )) })
      ] }) }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open, onOpenChange: setOpen, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogContent, { className: "sm:max-w-md", "data-ocid": "distributors.dialog", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { children: editing ? "Edit Distributor" : "Add Distributor" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4 py-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "dist-name", children: "Name" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              id: "dist-name",
              value: form.name,
              onChange: (e) => setForm({ ...form, name: e.target.value }),
              placeholder: "e.g. Metro Distribution Co.",
              "data-ocid": "distributors.input"
            }
          ),
          errors.name && /* @__PURE__ */ jsxRuntimeExports.jsx(
            "p",
            {
              className: "text-xs text-destructive",
              "data-ocid": "distributors.field_error",
              children: errors.name
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "dist-address", children: "Address" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              id: "dist-address",
              value: form.address,
              onChange: (e) => setForm({ ...form, address: e.target.value }),
              placeholder: "123 Business Ave, City"
            }
          ),
          errors.address && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-destructive", children: errors.address })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "dist-taxid", children: "Tax ID" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              id: "dist-taxid",
              value: form.taxId,
              onChange: (e) => setForm({ ...form, taxId: e.target.value }),
              placeholder: "XX-XXXXXXX"
            }
          ),
          errors.taxId && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-destructive", children: errors.taxId })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "dist-phone", children: "Phone" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              id: "dist-phone",
              value: form.phone,
              onChange: (e) => setForm({ ...form, phone: e.target.value }),
              placeholder: "+1 (555) 000-0000"
            }
          ),
          errors.phone && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-destructive", children: errors.phone })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogFooter, { className: "gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            variant: "outline",
            onClick: () => setOpen(false),
            "data-ocid": "distributors.cancel_button",
            children: "Cancel"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            onClick: handleSubmit,
            disabled: isPending,
            "data-ocid": "distributors.submit_button",
            children: isPending ? "Saving…" : editing ? "Save Changes" : "Create Distributor"
          }
        )
      ] })
    ] }) })
  ] });
}
export {
  DistributorsPage as default
};
