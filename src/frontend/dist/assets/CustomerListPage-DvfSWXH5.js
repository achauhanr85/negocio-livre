import { d as createLucideIcon, c as useNavigate, b as useAppStore, a as useBackendActor, g as useCustomers, r as reactExports, j as jsxRuntimeExports, p as AppLayout, U as Users, B as Button, k as Badge, ad as useCreateCustomer, ae as useUpdateCustomer, af as useCheckFuzzyDuplicate } from "./index-CQMQz8iM.js";
import { D as Dialog, a as DialogContent, b as DialogHeader, c as DialogTitle, d as DialogFooter } from "./dialog-CcaFEb9i.js";
import { I as Input } from "./input-zoFFgr0h.js";
import { L as Label } from "./label-Dok3hDam.js";
import { S as Skeleton } from "./skeleton-BcdtOJ2v.js";
import { u as ue } from "./index-Blq14MFr.js";
import { U as Upload } from "./upload-CKEm1PVt.js";
import { D as Download } from "./download-BJQf7I-s.js";
import { P as Plus } from "./plus-AGvCtS9q.js";
import { S as Search } from "./search-CTdqm_MF.js";
import { P as Pencil } from "./pencil-c7aLBOXh.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",
      key: "1nclc0"
    }
  ],
  ["circle", { cx: "12", cy: "12", r: "3", key: "1v7zrd" }]
];
const Eye = createLucideIcon("eye", __iconNode);
function DuplicateWarning({
  matches,
  onCancel,
  onContinue
}) {
  const topMatch = matches[0];
  const pct = Math.round(topMatch.score * 100);
  const isHighRisk = topMatch.score > 0.85;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: `rounded-md border p-3 text-sm ${isHighRisk ? "border-destructive/50 bg-destructive/10 text-destructive" : "border-yellow-500/40 bg-yellow-50 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-300"}`,
      "data-ocid": "customer.duplicate_warning",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold", children: isHighRisk ? "⛔ High-risk duplicate detected" : "⚠️ Possible duplicate found" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "mt-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium", children: topMatch.customer.name }),
          " (",
          topMatch.customer.phone,
          ") — ",
          pct,
          "% match. Do you want to continue?"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-2 flex gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              size: "sm",
              variant: "outline",
              onClick: onCancel,
              "data-ocid": "customer.duplicate_cancel_button",
              children: "Cancel"
            }
          ),
          !isHighRisk && /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              size: "sm",
              variant: "destructive",
              onClick: onContinue,
              "data-ocid": "customer.duplicate_continue_button",
              children: "Create Anyway"
            }
          )
        ] })
      ]
    }
  );
}
function CustomerModal({ open, onClose, editCustomer }) {
  const { currentDistributorId, currentUser } = useAppStore();
  const createCustomer = useCreateCustomer();
  const updateCustomer = useUpdateCustomer();
  const checkFuzzy = useCheckFuzzyDuplicate();
  const [name, setName] = reactExports.useState((editCustomer == null ? void 0 : editCustomer.name) ?? "");
  const [phone, setPhone] = reactExports.useState((editCustomer == null ? void 0 : editCustomer.phone) ?? "");
  const [email, setEmail] = reactExports.useState((editCustomer == null ? void 0 : editCustomer.email) ?? "");
  const [dupMatches, setDupMatches] = reactExports.useState([]);
  const [bypassDup, setBypassDup] = reactExports.useState(false);
  const [errors, setErrors] = reactExports.useState({});
  const isEdit = !!editCustomer;
  const resetForm = () => {
    setName((editCustomer == null ? void 0 : editCustomer.name) ?? "");
    setPhone((editCustomer == null ? void 0 : editCustomer.phone) ?? "");
    setEmail((editCustomer == null ? void 0 : editCustomer.email) ?? "");
    setDupMatches([]);
    setBypassDup(false);
    setErrors({});
  };
  const handleBlurCheck = async () => {
    if (isEdit || !currentDistributorId || !name.trim() || !phone.trim())
      return;
    try {
      const results = await checkFuzzy.mutateAsync({
        name: name.trim(),
        phone: phone.trim(),
        distributorId: currentDistributorId
      });
      const filtered = results.map(([c, s]) => ({ customer: c, score: s })).filter((m) => m.score > 0.65);
      setDupMatches(filtered);
    } catch {
    }
  };
  const validate = () => {
    const e = {};
    if (!name.trim()) e.name = "Name is required";
    if (!phone.trim()) e.phone = "Phone is required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };
  const handleSubmit = async () => {
    if (!validate()) return;
    if (dupMatches.length > 0 && !bypassDup) return;
    const now = BigInt(Date.now()) * BigInt(1e6);
    const userId = (currentUser == null ? void 0 : currentUser.id) ?? "";
    const distId = currentDistributorId ?? "";
    try {
      if (isEdit && editCustomer) {
        await updateCustomer.mutateAsync({
          ...editCustomer,
          name: name.trim(),
          phone: phone.trim(),
          email: email.trim(),
          updatedAt: now,
          updatedBy: userId
        });
        ue.success("Customer updated");
      } else {
        await createCustomer.mutateAsync({
          id: crypto.randomUUID(),
          name: name.trim(),
          phone: phone.trim(),
          email: email.trim(),
          distributorId: distId,
          createdAt: now,
          createdBy: userId,
          updatedAt: now,
          updatedBy: userId,
          isActive: true
        });
        ue.success("Customer created");
      }
      resetForm();
      onClose();
    } catch (err) {
      ue.error(
        err instanceof Error ? err.message : "Failed to save customer"
      );
    }
  };
  const isPending = createCustomer.isPending || updateCustomer.isPending;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Dialog,
    {
      open,
      onOpenChange: (v) => {
        if (!v) {
          resetForm();
          onClose();
        }
      },
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogContent, { className: "sm:max-w-md", "data-ocid": "customer.dialog", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { children: isEdit ? "Edit Customer" : "Add Customer" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4 py-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "cust-name", children: "Name *" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                id: "cust-name",
                value: name,
                onChange: (e) => {
                  setName(e.target.value);
                  setDupMatches([]);
                  setBypassDup(false);
                },
                onBlur: handleBlurCheck,
                placeholder: "Full name",
                "data-ocid": "customer.name_input"
              }
            ),
            errors.name && /* @__PURE__ */ jsxRuntimeExports.jsx(
              "p",
              {
                className: "text-xs text-destructive",
                "data-ocid": "customer.name_field_error",
                children: errors.name
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "cust-phone", children: "Phone *" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                id: "cust-phone",
                value: phone,
                onChange: (e) => {
                  setPhone(e.target.value);
                  setDupMatches([]);
                  setBypassDup(false);
                },
                onBlur: handleBlurCheck,
                placeholder: "+1 234 567 8900",
                "data-ocid": "customer.phone_input"
              }
            ),
            errors.phone && /* @__PURE__ */ jsxRuntimeExports.jsx(
              "p",
              {
                className: "text-xs text-destructive",
                "data-ocid": "customer.phone_field_error",
                children: errors.phone
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "cust-email", children: "Email" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                id: "cust-email",
                type: "email",
                value: email,
                onChange: (e) => setEmail(e.target.value),
                placeholder: "customer@example.com",
                "data-ocid": "customer.email_input"
              }
            )
          ] }),
          dupMatches.length > 0 && !bypassDup && /* @__PURE__ */ jsxRuntimeExports.jsx(
            DuplicateWarning,
            {
              matches: dupMatches,
              onCancel: () => {
                setDupMatches([]);
                setBypassDup(false);
              },
              onContinue: () => setBypassDup(true)
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogFooter, { className: "gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              variant: "outline",
              onClick: () => {
                resetForm();
                onClose();
              },
              "data-ocid": "customer.cancel_button",
              children: "Cancel"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              onClick: handleSubmit,
              disabled: isPending || dupMatches.length > 0 && !bypassDup && dupMatches[0].score > 0.85,
              "data-ocid": "customer.submit_button",
              children: isPending ? "Saving…" : isEdit ? "Update Customer" : "Create Customer"
            }
          )
        ] })
      ] })
    }
  );
}
function CustomerListPage() {
  const navigate = useNavigate();
  const { currentDistributorId, currentUser } = useAppStore();
  const { actor } = useBackendActor();
  const { data: customers = [], isLoading } = useCustomers(currentDistributorId);
  const [search, setSearch] = reactExports.useState("");
  const [modalOpen, setModalOpen] = reactExports.useState(false);
  const [editCustomer, setEditCustomer] = reactExports.useState(null);
  const fileInputRef = reactExports.useRef(null);
  const filtered = customers.filter(
    (c) => c.name.toLowerCase().includes(search.toLowerCase()) || c.phone.toLowerCase().includes(search.toLowerCase())
  );
  const handleOpenEdit = (c) => {
    setEditCustomer(c);
    setModalOpen(true);
  };
  const handleCloseModal = () => {
    setModalOpen(false);
    setEditCustomer(null);
  };
  const handleExport = async () => {
    if (!actor || !currentDistributorId) return;
    try {
      const csv = await actor.exportCustomersCSV(currentDistributorId);
      const blob = new Blob([csv], { type: "text/csv" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "customers.csv";
      a.click();
      URL.revokeObjectURL(url);
      ue.success("Customers exported");
    } catch {
      ue.error("Export failed");
    }
  };
  const handleImport = async (e) => {
    var _a;
    const file = (_a = e.target.files) == null ? void 0 : _a[0];
    if (!file || !actor || !currentDistributorId || !currentUser) return;
    const text = await file.text();
    try {
      const r = await actor.importCustomersCSV(
        text,
        currentDistributorId,
        currentUser.id
      );
      if (r.__kind__ === "err") throw new Error(r.err);
      ue.success(`Imported ${r.ok} customers`);
    } catch (err) {
      ue.error(err instanceof Error ? err.message : "Import failed");
    }
    e.target.value = "";
  };
  const formatDate = (ts) => new Date(Number(ts) / 1e6).toLocaleDateString();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(AppLayout, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex flex-col gap-6 p-4 md:p-6",
        "data-ocid": "customers.page",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rounded-lg bg-primary/10 p-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { className: "h-5 w-5 text-primary" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-xl font-semibold text-foreground", children: "Customers" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground", children: [
                  customers.length,
                  " total"
                ] })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "input",
                {
                  ref: fileInputRef,
                  type: "file",
                  accept: ".csv",
                  className: "hidden",
                  onChange: handleImport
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
                  "data-ocid": "customers.import_button",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Upload, { className: "mr-1.5 h-3.5 w-3.5" }),
                    " Import CSV"
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  variant: "outline",
                  size: "sm",
                  onClick: handleExport,
                  "data-ocid": "customers.export_button",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { className: "mr-1.5 h-3.5 w-3.5" }),
                    " Export CSV"
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  size: "sm",
                  onClick: () => {
                    setEditCustomer(null);
                    setModalOpen(true);
                  },
                  "data-ocid": "customers.add_button",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "mr-1.5 h-3.5 w-3.5" }),
                    " Add Customer"
                  ]
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative max-w-sm", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                placeholder: "Search by name or phone…",
                className: "pl-9",
                value: search,
                onChange: (e) => setSearch(e.target.value),
                "data-ocid": "customers.search_input"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "card-elevated rounded-lg overflow-hidden",
              "data-ocid": "customers.table",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm table-alt", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "bg-muted/60 text-left text-xs font-semibold uppercase tracking-wide text-muted-foreground", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3", children: "Name" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3", children: "Phone" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "hidden px-4 py-3 sm:table-cell", children: "Email" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "hidden px-4 py-3 md:table-cell", children: "Status" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "hidden px-4 py-3 lg:table-cell", children: "Created" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 text-right", children: "Actions" })
                ] }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { className: "divide-y divide-border", children: isLoading ? Array.from({ length: 5 }).map((_, i) => (
                  // biome-ignore lint/suspicious/noArrayIndexKey: skeleton loading rows
                  /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { "data-ocid": `customers.loading_state.${i + 1}`, children: Array.from({ length: 6 }).map((__, j) => (
                    // biome-ignore lint/suspicious/noArrayIndexKey: skeleton loading rows
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-full" }) }, j)
                  )) }, i)
                )) : filtered.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "td",
                  {
                    colSpan: 6,
                    className: "px-4 py-12 text-center text-muted-foreground",
                    "data-ocid": "customers.empty_state",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { className: "mx-auto mb-2 h-8 w-8 opacity-30" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium", children: "No customers found" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs mt-1", children: "Add your first customer or adjust your search" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        Button,
                        {
                          size: "sm",
                          className: "mt-3",
                          onClick: () => {
                            setEditCustomer(null);
                            setModalOpen(true);
                          },
                          "data-ocid": "customers.empty_add_button",
                          children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "mr-1 h-3.5 w-3.5" }),
                            " Add Customer"
                          ]
                        }
                      )
                    ]
                  }
                ) }) : filtered.map((c, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "tr",
                  {
                    className: "transition-smooth hover:bg-muted/30 cursor-pointer",
                    onClick: () => navigate({ to: "/customers/$id", params: { id: c.id } }),
                    onKeyDown: (e) => {
                      if (e.key === "Enter" || e.key === " ")
                        navigate({
                          to: "/customers/$id",
                          params: { id: c.id }
                        });
                    },
                    "data-ocid": `customers.row.${idx + 1}`,
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 font-medium text-foreground", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2.5 min-w-0", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary", children: c.name.charAt(0).toUpperCase() }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "truncate", children: c.name })
                      ] }) }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-muted-foreground", children: c.phone }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "hidden px-4 py-3 text-muted-foreground sm:table-cell", children: c.email || /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground/50", children: "—" }) }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "hidden px-4 py-3 md:table-cell", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Badge,
                        {
                          variant: c.isActive ? "default" : "secondary",
                          className: "text-xs",
                          children: c.isActive ? "Active" : "Inactive"
                        }
                      ) }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "hidden px-4 py-3 text-muted-foreground lg:table-cell", children: formatDate(c.createdAt) }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "td",
                        {
                          className: "px-4 py-3 text-right",
                          onClick: (e) => e.stopPropagation(),
                          onKeyDown: (e) => e.stopPropagation(),
                          children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-end gap-1", children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(
                              Button,
                              {
                                variant: "ghost",
                                size: "sm",
                                className: "h-7 w-7 p-0",
                                onClick: () => navigate({
                                  to: "/customers/$id",
                                  params: { id: c.id }
                                }),
                                "aria-label": "View details",
                                "data-ocid": `customers.view_button.${idx + 1}`,
                                children: /* @__PURE__ */ jsxRuntimeExports.jsx(Eye, { className: "h-3.5 w-3.5" })
                              }
                            ),
                            /* @__PURE__ */ jsxRuntimeExports.jsx(
                              Button,
                              {
                                variant: "ghost",
                                size: "sm",
                                className: "h-7 w-7 p-0",
                                onClick: () => handleOpenEdit(c),
                                "aria-label": "Edit customer",
                                "data-ocid": `customers.edit_button.${idx + 1}`,
                                children: /* @__PURE__ */ jsxRuntimeExports.jsx(Pencil, { className: "h-3.5 w-3.5" })
                              }
                            )
                          ] })
                        }
                      )
                    ]
                  },
                  c.id
                )) })
              ] }) })
            }
          ),
          !isLoading && filtered.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground text-right", children: [
            "Showing ",
            filtered.length,
            " of ",
            customers.length,
            " customers"
          ] })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      CustomerModal,
      {
        open: modalOpen,
        onClose: handleCloseModal,
        editCustomer
      }
    )
  ] });
}
export {
  CustomerListPage as default
};
