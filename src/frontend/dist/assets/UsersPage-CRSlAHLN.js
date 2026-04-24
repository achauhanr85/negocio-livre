import { b as useAppStore, h as useUsers, q as useCreateUser, s as useUpdateUser, r as reactExports, t as UserRole, j as jsxRuntimeExports, p as AppLayout, U as Users, B as Button, k as Badge } from "./index-CQMQz8iM.js";
import { D as Dialog, a as DialogContent, b as DialogHeader, c as DialogTitle, d as DialogFooter } from "./dialog-CcaFEb9i.js";
import { I as Input } from "./input-zoFFgr0h.js";
import { L as Label } from "./label-Dok3hDam.js";
import { S as Select, a as SelectTrigger, b as SelectValue, c as SelectContent, d as SelectItem } from "./select-L3gtk9hG.js";
import { S as Skeleton } from "./skeleton-BcdtOJ2v.js";
import { u as ue } from "./index-Blq14MFr.js";
import { P as Plus } from "./plus-AGvCtS9q.js";
import { P as Pencil } from "./pencil-c7aLBOXh.js";
import { B as Ban } from "./ban-BDk-HC_P.js";
import "./index-BYPxkMlM.js";
const DEFAULT_PERMISSIONS = [
  "sales",
  "customerHealth",
  "inventoryView",
  "stockIssue",
  "vendors"
];
const ROLE_BADGES = {
  [UserRole.SuperAdmin]: {
    label: "Super Admin",
    className: "bg-purple-100 text-purple-700 border-purple-200 hover:bg-purple-100"
  },
  [UserRole.ProfileManager]: {
    label: "Profile Manager",
    className: "bg-blue-100 text-blue-700 border-blue-200 hover:bg-blue-100"
  },
  [UserRole.Staff]: {
    label: "Staff",
    className: "bg-muted text-muted-foreground hover:bg-muted"
  }
};
const EMPTY_FORM = {
  name: "",
  email: "",
  role: UserRole.Staff,
  principalId: ""
};
function UsersPage() {
  const { currentUser, currentDistributorId } = useAppStore();
  const { data: users = [], isLoading } = useUsers(currentDistributorId);
  const createUser = useCreateUser();
  const updateUser = useUpdateUser();
  const [open, setOpen] = reactExports.useState(false);
  const [editing, setEditing] = reactExports.useState(null);
  const [form, setForm] = reactExports.useState(EMPTY_FORM);
  const [errors, setErrors] = reactExports.useState({});
  const isSuperAdmin = (currentUser == null ? void 0 : currentUser.role) === UserRole.SuperAdmin;
  function openAdd() {
    setEditing(null);
    setForm(EMPTY_FORM);
    setErrors({});
    setOpen(true);
  }
  function openEdit(u) {
    setEditing(u);
    setForm({
      name: u.name,
      email: u.email,
      role: u.role,
      principalId: u.principalId
    });
    setErrors({});
    setOpen(true);
  }
  function validate() {
    const e = {};
    if (!form.name.trim()) e.name = "Name is required";
    if (!form.email.trim()) e.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(form.email))
      e.email = "Invalid email address";
    if (!form.principalId.trim()) e.principalId = "Principal ID is required";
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
        email: form.email,
        role: form.role
      };
      await updateUser.mutateAsync(updated);
      ue.success("User updated");
    } else {
      const newUser = {
        id: crypto.randomUUID(),
        name: form.name,
        email: form.email,
        role: form.role,
        principalId: form.principalId,
        distributorId: currentDistributorId ?? "",
        isActive: true,
        permissions: form.role === UserRole.Staff ? DEFAULT_PERMISSIONS : [],
        createdAt: now,
        createdBy: userId,
        updatedAt: now,
        updatedBy: userId
      };
      await createUser.mutateAsync(newUser);
      ue.success("User created");
    }
    setOpen(false);
  }
  async function handleDeactivate(u) {
    await updateUser.mutateAsync({ ...u, isActive: false });
    ue.success(`${u.name} deactivated`);
  }
  const isPending = createUser.isPending || updateUser.isPending;
  function formatDate(ts) {
    return new Date(Number(ts) / 1e6).toLocaleDateString();
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(AppLayout, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 md:p-6 space-y-5", "data-ocid": "users.page", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 bg-card border border-border rounded-lg px-5 py-4 shadow-xs", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-2 bg-primary/10 rounded-md", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { className: "w-5 h-5 text-primary" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-xl font-display font-semibold text-foreground", children: "User Management" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Manage staff accounts and roles" })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            onClick: openAdd,
            "data-ocid": "users.add_button",
            className: "gap-2",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-4 h-4" }),
              "Add User"
            ]
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-card border border-border rounded-lg shadow-xs overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "bg-muted/40 border-b border-border", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3 font-medium text-muted-foreground", children: "Name" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3 font-medium text-muted-foreground hidden md:table-cell", children: "Email" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3 font-medium text-muted-foreground", children: "Role" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3 font-medium text-muted-foreground", children: "Status" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3 font-medium text-muted-foreground hidden lg:table-cell", children: "Principal ID" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3 font-medium text-muted-foreground hidden xl:table-cell", children: "Created" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-right px-4 py-3 font-medium text-muted-foreground", children: "Actions" })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { className: "divide-y divide-border", children: isLoading ? Array.from({ length: 4 }).map((_, i) => (
          // biome-ignore lint/suspicious/noArrayIndexKey: skeleton loading rows
          /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { children: Array.from({ length: 7 }).map((_2, j) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: skeleton loading rows
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-full" }) }, j)
          )) }, i)
        )) : users.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          "td",
          {
            colSpan: 7,
            className: "px-4 py-10 text-center text-muted-foreground",
            "data-ocid": "users.empty_state",
            children: "No users found. Add a user to get started."
          }
        ) }) : users.map((u, idx) => {
          const badge = ROLE_BADGES[u.role] ?? ROLE_BADGES[UserRole.Staff];
          return /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "tr",
            {
              className: "hover:bg-muted/20 transition-colors",
              "data-ocid": `users.item.${idx + 1}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 font-medium text-foreground", children: u.name }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-muted-foreground hidden md:table-cell", children: u.email }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "outline", className: badge.className, children: badge.label }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Badge,
                  {
                    variant: u.isActive ? "default" : "secondary",
                    className: u.isActive ? "bg-emerald-100 text-emerald-700 border-emerald-200 hover:bg-emerald-100" : "",
                    children: u.isActive ? "Active" : "Inactive"
                  }
                ) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "td",
                  {
                    className: "px-4 py-3 font-mono text-xs text-muted-foreground hidden lg:table-cell max-w-[140px] truncate",
                    title: u.principalId,
                    children: u.principalId
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-muted-foreground hidden xl:table-cell", children: formatDate(u.createdAt) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-end gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    Button,
                    {
                      size: "sm",
                      variant: "ghost",
                      onClick: () => openEdit(u),
                      "data-ocid": `users.edit_button.${idx + 1}`,
                      className: "gap-1 h-8 px-2",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Pencil, { className: "w-3.5 h-3.5" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "hidden sm:inline", children: "Edit" })
                      ]
                    }
                  ),
                  u.isActive && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    Button,
                    {
                      size: "sm",
                      variant: "ghost",
                      onClick: () => handleDeactivate(u),
                      "data-ocid": `users.delete_button.${idx + 1}`,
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
            u.id
          );
        }) })
      ] }) }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open, onOpenChange: setOpen, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogContent, { className: "sm:max-w-md", "data-ocid": "users.dialog", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { children: editing ? "Edit User" : "Add User" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4 py-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "user-name", children: "Full Name" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              id: "user-name",
              value: form.name,
              onChange: (e) => setForm({ ...form, name: e.target.value }),
              placeholder: "Jane Doe",
              "data-ocid": "users.input"
            }
          ),
          errors.name && /* @__PURE__ */ jsxRuntimeExports.jsx(
            "p",
            {
              className: "text-xs text-destructive",
              "data-ocid": "users.field_error",
              children: errors.name
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "user-email", children: "Email" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              id: "user-email",
              type: "email",
              value: form.email,
              onChange: (e) => setForm({ ...form, email: e.target.value }),
              placeholder: "jane@example.com"
            }
          ),
          errors.email && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-destructive", children: errors.email })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "user-role", children: "Role" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Select,
            {
              value: form.role,
              onValueChange: (v) => setForm({ ...form, role: v }),
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { id: "user-role", "data-ocid": "users.select", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {}) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectContent, { children: [
                  isSuperAdmin && /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: UserRole.ProfileManager, children: "Profile Manager" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: UserRole.Staff, children: "Staff" })
                ] })
              ]
            }
          )
        ] }),
        !editing && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "user-principal", children: "Principal ID" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              id: "user-principal",
              value: form.principalId,
              onChange: (e) => setForm({ ...form, principalId: e.target.value }),
              placeholder: "xxxxx-xxxxx-xxxxx-xxxxx-cai",
              className: "font-mono text-sm"
            }
          ),
          errors.principalId && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-destructive", children: errors.principalId })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogFooter, { className: "gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            variant: "outline",
            onClick: () => setOpen(false),
            "data-ocid": "users.cancel_button",
            children: "Cancel"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            onClick: handleSubmit,
            disabled: isPending,
            "data-ocid": "users.submit_button",
            children: isPending ? "Saving…" : editing ? "Save Changes" : "Create User"
          }
        )
      ] })
    ] }) })
  ] });
}
export {
  UsersPage as default
};
