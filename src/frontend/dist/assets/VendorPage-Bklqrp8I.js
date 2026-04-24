import { b as useAppStore, a as useBackendActor, F as useVendors, G as useCreateVendor, H as useUpdateVendor, I as useDeleteVendor, r as reactExports, j as jsxRuntimeExports, p as AppLayout, T as Truck, B as Button, k as Badge } from "./index-CQMQz8iM.js";
import { D as Dialog, a as DialogContent, b as DialogHeader, c as DialogTitle, d as DialogFooter } from "./dialog-CcaFEb9i.js";
import { I as Input } from "./input-zoFFgr0h.js";
import { L as Label } from "./label-Dok3hDam.js";
import { S as Skeleton } from "./skeleton-BcdtOJ2v.js";
import { u as ue } from "./index-Blq14MFr.js";
import { D as Download } from "./download-BJQf7I-s.js";
import { U as Upload } from "./upload-CKEm1PVt.js";
import { P as Plus } from "./plus-AGvCtS9q.js";
import { P as Pencil } from "./pencil-c7aLBOXh.js";
import { B as Ban } from "./ban-BDk-HC_P.js";
const EMPTY_FORM = { name: "", contact: "", phone: "", email: "", taxId: "" };
function VendorPage() {
  const { currentDistributorId, currentUser } = useAppStore();
  const { actor } = useBackendActor();
  const { data: vendors = [], isLoading } = useVendors(currentDistributorId);
  const createVendor = useCreateVendor();
  const updateVendor = useUpdateVendor();
  const deleteVendor = useDeleteVendor();
  const [open, setOpen] = reactExports.useState(false);
  const [editing, setEditing] = reactExports.useState(null);
  const [form, setForm] = reactExports.useState(EMPTY_FORM);
  const [errors, setErrors] = reactExports.useState({});
  const importRef = reactExports.useRef(null);
  function openAdd() {
    setEditing(null);
    setForm(EMPTY_FORM);
    setErrors({});
    setOpen(true);
  }
  function openEdit(v) {
    setEditing(v);
    setForm({
      name: v.name,
      contact: v.contact,
      phone: v.phone,
      email: v.email,
      taxId: v.taxId
    });
    setErrors({});
    setOpen(true);
  }
  function validate() {
    const e = {};
    if (!form.name.trim()) e.name = "Name is required";
    if (!form.contact.trim()) e.contact = "Contact person is required";
    if (!form.phone.trim()) e.phone = "Phone is required";
    if (form.email && !/\S+@\S+\.\S+/.test(form.email))
      e.email = "Invalid email";
    setErrors(e);
    return Object.keys(e).length === 0;
  }
  async function handleSubmit() {
    if (!validate()) return;
    const now = BigInt(Date.now()) * BigInt(1e6);
    const userId = (currentUser == null ? void 0 : currentUser.id) ?? "";
    const distId = currentDistributorId ?? "";
    if (editing) {
      const updated = {
        ...editing,
        name: form.name,
        contact: form.contact,
        phone: form.phone,
        email: form.email,
        taxId: form.taxId,
        updatedAt: now,
        updatedBy: userId
      };
      await updateVendor.mutateAsync(updated);
      ue.success("Vendor updated");
    } else {
      const vendor = {
        id: crypto.randomUUID(),
        name: form.name,
        contact: form.contact,
        phone: form.phone,
        email: form.email,
        taxId: form.taxId,
        distributorId: distId,
        isActive: true,
        createdAt: now,
        createdBy: userId,
        updatedAt: now,
        updatedBy: userId
      };
      await createVendor.mutateAsync(vendor);
      ue.success("Vendor created");
    }
    setOpen(false);
  }
  async function handleDeactivate(v) {
    await deleteVendor.mutateAsync({
      id: v.id,
      distributorId: v.distributorId
    });
    ue.success(`${v.name} deactivated`);
  }
  async function handleExport() {
    if (!actor || !currentDistributorId) return;
    const csv = await actor.exportVendorsCSV(currentDistributorId);
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `vendors-${(/* @__PURE__ */ new Date()).toISOString().split("T")[0]}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    ue.success("Vendors exported");
  }
  async function handleImport(e) {
    var _a;
    const file = (_a = e.target.files) == null ? void 0 : _a[0];
    if (!file || !actor || !currentDistributorId || !currentUser) return;
    const text = await file.text();
    const result = await actor.importVendorsCSV(
      text,
      currentDistributorId,
      currentUser.id
    );
    if (result.__kind__ === "err") {
      ue.error(`Import failed: ${result.err}`);
    } else {
      ue.success(`Imported ${result.ok} vendors`);
    }
    if (importRef.current) importRef.current.value = "";
  }
  const isPending = createVendor.isPending || updateVendor.isPending;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(AppLayout, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 md:p-6 space-y-5", "data-ocid": "vendors.page", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 bg-card border border-border rounded-lg px-5 py-4 shadow-xs", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-2 bg-primary/10 rounded-md", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Truck, { className: "w-5 h-5 text-primary" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-xl font-display font-semibold text-foreground", children: "Vendors" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground", children: [
              vendors.length,
              " vendor",
              vendors.length !== 1 ? "s" : "",
              " ",
              "registered"
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              variant: "outline",
              onClick: handleExport,
              "data-ocid": "vendors.export_button",
              className: "gap-2",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { className: "w-4 h-4" }),
                "Export"
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              variant: "outline",
              onClick: () => {
                var _a;
                return (_a = importRef.current) == null ? void 0 : _a.click();
              },
              "data-ocid": "vendors.upload_button",
              className: "gap-2",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Upload, { className: "w-4 h-4" }),
                "Import"
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              ref: importRef,
              type: "file",
              accept: ".csv",
              onChange: handleImport,
              className: "hidden"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              onClick: openAdd,
              "data-ocid": "vendors.add_button",
              className: "gap-2",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-4 h-4" }),
                "Add Vendor"
              ]
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-card border border-border rounded-lg shadow-xs overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "bg-muted/40 border-b border-border", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3 font-medium text-muted-foreground", children: "Name" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3 font-medium text-muted-foreground hidden md:table-cell", children: "Contact" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3 font-medium text-muted-foreground hidden sm:table-cell", children: "Phone" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3 font-medium text-muted-foreground hidden lg:table-cell", children: "Email" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3 font-medium text-muted-foreground hidden xl:table-cell", children: "Tax ID" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3 font-medium text-muted-foreground", children: "Status" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-right px-4 py-3 font-medium text-muted-foreground", children: "Actions" })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { className: "divide-y divide-border", children: isLoading ? Array.from({ length: 4 }).map((_, i) => (
          // biome-ignore lint/suspicious/noArrayIndexKey: skeleton loading rows
          /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { children: Array.from({ length: 7 }).map((_2, j) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: skeleton loading rows
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-full" }) }, j)
          )) }, i)
        )) : vendors.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          "td",
          {
            colSpan: 7,
            className: "px-4 py-10 text-center text-muted-foreground",
            "data-ocid": "vendors.empty_state",
            children: "No vendors yet. Add a vendor or import a CSV file."
          }
        ) }) : vendors.map((v, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "tr",
          {
            className: "hover:bg-muted/20 transition-colors",
            "data-ocid": `vendors.item.${idx + 1}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 font-medium text-foreground", children: v.name }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-muted-foreground hidden md:table-cell", children: v.contact }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-muted-foreground hidden sm:table-cell", children: v.phone }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-muted-foreground hidden lg:table-cell", children: v.email }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 font-mono text-xs text-muted-foreground hidden xl:table-cell", children: v.taxId }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                Badge,
                {
                  variant: v.isActive ? "default" : "secondary",
                  className: v.isActive ? "bg-emerald-100 text-emerald-700 border-emerald-200 hover:bg-emerald-100" : "",
                  children: v.isActive ? "Active" : "Inactive"
                }
              ) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-end gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Button,
                  {
                    size: "sm",
                    variant: "ghost",
                    onClick: () => openEdit(v),
                    "data-ocid": `vendors.edit_button.${idx + 1}`,
                    className: "gap-1 h-8 px-2",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Pencil, { className: "w-3.5 h-3.5" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "hidden sm:inline", children: "Edit" })
                    ]
                  }
                ),
                v.isActive && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Button,
                  {
                    size: "sm",
                    variant: "ghost",
                    onClick: () => handleDeactivate(v),
                    "data-ocid": `vendors.delete_button.${idx + 1}`,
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
          v.id
        )) })
      ] }) }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open, onOpenChange: setOpen, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogContent, { className: "sm:max-w-md", "data-ocid": "vendors.dialog", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { children: editing ? "Edit Vendor" : "Add Vendor" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4 py-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "vendor-name", children: "Vendor Name" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              id: "vendor-name",
              value: form.name,
              onChange: (e) => setForm({ ...form, name: e.target.value }),
              placeholder: "e.g. Sunrise Supplies Ltd.",
              "data-ocid": "vendors.input"
            }
          ),
          errors.name && /* @__PURE__ */ jsxRuntimeExports.jsx(
            "p",
            {
              className: "text-xs text-destructive",
              "data-ocid": "vendors.field_error",
              children: errors.name
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "vendor-contact", children: "Contact Person" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              id: "vendor-contact",
              value: form.contact,
              onChange: (e) => setForm({ ...form, contact: e.target.value }),
              placeholder: "John Smith"
            }
          ),
          errors.contact && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-destructive", children: errors.contact })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "vendor-phone", children: "Phone" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                id: "vendor-phone",
                value: form.phone,
                onChange: (e) => setForm({ ...form, phone: e.target.value }),
                placeholder: "+1 (555) 000-0000"
              }
            ),
            errors.phone && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-destructive", children: errors.phone })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "vendor-taxid", children: "Tax ID" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                id: "vendor-taxid",
                value: form.taxId,
                onChange: (e) => setForm({ ...form, taxId: e.target.value }),
                placeholder: "XX-XXXXXXX"
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { htmlFor: "vendor-email", children: [
            "Email",
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground text-xs", children: "(optional)" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              id: "vendor-email",
              type: "email",
              value: form.email,
              onChange: (e) => setForm({ ...form, email: e.target.value }),
              placeholder: "vendor@example.com"
            }
          ),
          errors.email && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-destructive", children: errors.email })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogFooter, { className: "gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            variant: "outline",
            onClick: () => setOpen(false),
            "data-ocid": "vendors.cancel_button",
            children: "Cancel"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            onClick: handleSubmit,
            disabled: isPending,
            "data-ocid": "vendors.submit_button",
            children: isPending ? "Saving…" : editing ? "Save Changes" : "Create Vendor"
          }
        )
      ] })
    ] }) })
  ] });
}
export {
  VendorPage as default
};
