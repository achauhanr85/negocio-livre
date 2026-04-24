import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { BanIcon, PencilIcon, PlusIcon, UsersIcon } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { AppLayout } from "../../components/layout/AppLayout";
import { useCreateUser, useUpdateUser, useUsers } from "../../hooks/useQueries";
import { useAppStore } from "../../store/app-store";
import { UserRole } from "../../types";
import type { User } from "../../types";

const DEFAULT_PERMISSIONS = [
  "sales",
  "customerHealth",
  "inventoryView",
  "stockIssue",
  "vendors",
];

const ROLE_BADGES: Record<string, { label: string; className: string }> = {
  [UserRole.SuperAdmin]: {
    label: "Super Admin",
    className:
      "bg-purple-100 text-purple-700 border-purple-200 hover:bg-purple-100",
  },
  [UserRole.ProfileManager]: {
    label: "Profile Manager",
    className: "bg-blue-100 text-blue-700 border-blue-200 hover:bg-blue-100",
  },
  [UserRole.Staff]: {
    label: "Staff",
    className: "bg-muted text-muted-foreground hover:bg-muted",
  },
};

const EMPTY_FORM = {
  name: "",
  email: "",
  role: UserRole.Staff as UserRole,
  principalId: "",
};

export default function UsersPage() {
  const { currentUser, currentDistributorId } = useAppStore();
  const { data: users = [], isLoading } = useUsers(currentDistributorId);
  const createUser = useCreateUser();
  const updateUser = useUpdateUser();

  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<User | null>(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const isSuperAdmin = currentUser?.role === UserRole.SuperAdmin;

  function openAdd() {
    setEditing(null);
    setForm(EMPTY_FORM);
    setErrors({});
    setOpen(true);
  }

  function openEdit(u: User) {
    setEditing(u);
    setForm({
      name: u.name,
      email: u.email,
      role: u.role,
      principalId: u.principalId,
    });
    setErrors({});
    setOpen(true);
  }

  function validate() {
    const e: Record<string, string> = {};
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
    const now = BigInt(Date.now()) * BigInt(1_000_000);
    const userId = currentUser?.id ?? "";

    if (editing) {
      const updated: User = {
        ...editing,
        name: form.name,
        email: form.email,
        role: form.role,
      };
      await updateUser.mutateAsync(updated);
      toast.success("User updated");
    } else {
      const newUser: User = {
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
        updatedBy: userId,
      };
      await createUser.mutateAsync(newUser);
      toast.success("User created");
    }
    setOpen(false);
  }

  async function handleDeactivate(u: User) {
    await updateUser.mutateAsync({ ...u, isActive: false });
    toast.success(`${u.name} deactivated`);
  }

  const isPending = createUser.isPending || updateUser.isPending;

  function formatDate(ts: bigint) {
    return new Date(Number(ts) / 1_000_000).toLocaleDateString();
  }

  return (
    <AppLayout>
      <div className="p-4 md:p-6 space-y-5" data-ocid="users.page">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 bg-card border border-border rounded-lg px-5 py-4 shadow-xs">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-primary/10 rounded-md">
              <UsersIcon className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h1 className="text-xl font-display font-semibold text-foreground">
                User Management
              </h1>
              <p className="text-sm text-muted-foreground">
                Manage staff accounts and roles
              </p>
            </div>
          </div>
          <Button
            onClick={openAdd}
            data-ocid="users.add_button"
            className="gap-2"
          >
            <PlusIcon className="w-4 h-4" />
            Add User
          </Button>
        </div>

        {/* Table */}
        <div className="bg-card border border-border rounded-lg shadow-xs overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-muted/40 border-b border-border">
                  <th className="text-left px-4 py-3 font-medium text-muted-foreground">
                    Name
                  </th>
                  <th className="text-left px-4 py-3 font-medium text-muted-foreground hidden md:table-cell">
                    Email
                  </th>
                  <th className="text-left px-4 py-3 font-medium text-muted-foreground">
                    Role
                  </th>
                  <th className="text-left px-4 py-3 font-medium text-muted-foreground">
                    Status
                  </th>
                  <th className="text-left px-4 py-3 font-medium text-muted-foreground hidden lg:table-cell">
                    Principal ID
                  </th>
                  <th className="text-left px-4 py-3 font-medium text-muted-foreground hidden xl:table-cell">
                    Created
                  </th>
                  <th className="text-right px-4 py-3 font-medium text-muted-foreground">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {isLoading ? (
                  Array.from({ length: 4 }).map((_, i) => (
                    // biome-ignore lint/suspicious/noArrayIndexKey: skeleton loading rows
                    <tr key={i}>
                      {Array.from({ length: 7 }).map((_, j) => (
                        // biome-ignore lint/suspicious/noArrayIndexKey: skeleton loading rows
                        <td key={j} className="px-4 py-3">
                          <Skeleton className="h-4 w-full" />
                        </td>
                      ))}
                    </tr>
                  ))
                ) : users.length === 0 ? (
                  <tr>
                    <td
                      colSpan={7}
                      className="px-4 py-10 text-center text-muted-foreground"
                      data-ocid="users.empty_state"
                    >
                      No users found. Add a user to get started.
                    </td>
                  </tr>
                ) : (
                  users.map((u, idx) => {
                    const badge =
                      ROLE_BADGES[u.role] ?? ROLE_BADGES[UserRole.Staff];
                    return (
                      <tr
                        key={u.id}
                        className="hover:bg-muted/20 transition-colors"
                        data-ocid={`users.item.${idx + 1}`}
                      >
                        <td className="px-4 py-3 font-medium text-foreground">
                          {u.name}
                        </td>
                        <td className="px-4 py-3 text-muted-foreground hidden md:table-cell">
                          {u.email}
                        </td>
                        <td className="px-4 py-3">
                          <Badge variant="outline" className={badge.className}>
                            {badge.label}
                          </Badge>
                        </td>
                        <td className="px-4 py-3">
                          <Badge
                            variant={u.isActive ? "default" : "secondary"}
                            className={
                              u.isActive
                                ? "bg-emerald-100 text-emerald-700 border-emerald-200 hover:bg-emerald-100"
                                : ""
                            }
                          >
                            {u.isActive ? "Active" : "Inactive"}
                          </Badge>
                        </td>
                        <td
                          className="px-4 py-3 font-mono text-xs text-muted-foreground hidden lg:table-cell max-w-[140px] truncate"
                          title={u.principalId}
                        >
                          {u.principalId}
                        </td>
                        <td className="px-4 py-3 text-muted-foreground hidden xl:table-cell">
                          {formatDate(u.createdAt)}
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex justify-end gap-2">
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => openEdit(u)}
                              data-ocid={`users.edit_button.${idx + 1}`}
                              className="gap-1 h-8 px-2"
                            >
                              <PencilIcon className="w-3.5 h-3.5" />
                              <span className="hidden sm:inline">Edit</span>
                            </Button>
                            {u.isActive && (
                              <Button
                                size="sm"
                                variant="ghost"
                                onClick={() => handleDeactivate(u)}
                                data-ocid={`users.delete_button.${idx + 1}`}
                                className="gap-1 h-8 px-2 text-destructive hover:text-destructive hover:bg-destructive/10"
                              >
                                <BanIcon className="w-3.5 h-3.5" />
                                <span className="hidden sm:inline">
                                  Deactivate
                                </span>
                              </Button>
                            )}
                          </div>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Modal */}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="sm:max-w-md" data-ocid="users.dialog">
          <DialogHeader>
            <DialogTitle>{editing ? "Edit User" : "Add User"}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-2">
            <div className="space-y-1.5">
              <Label htmlFor="user-name">Full Name</Label>
              <Input
                id="user-name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Jane Doe"
                data-ocid="users.input"
              />
              {errors.name && (
                <p
                  className="text-xs text-destructive"
                  data-ocid="users.field_error"
                >
                  {errors.name}
                </p>
              )}
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="user-email">Email</Label>
              <Input
                id="user-email"
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="jane@example.com"
              />
              {errors.email && (
                <p className="text-xs text-destructive">{errors.email}</p>
              )}
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="user-role">Role</Label>
              <Select
                value={form.role}
                onValueChange={(v) => setForm({ ...form, role: v as UserRole })}
              >
                <SelectTrigger id="user-role" data-ocid="users.select">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {isSuperAdmin && (
                    <SelectItem value={UserRole.ProfileManager}>
                      Profile Manager
                    </SelectItem>
                  )}
                  <SelectItem value={UserRole.Staff}>Staff</SelectItem>
                </SelectContent>
              </Select>
            </div>
            {!editing && (
              <div className="space-y-1.5">
                <Label htmlFor="user-principal">Principal ID</Label>
                <Input
                  id="user-principal"
                  value={form.principalId}
                  onChange={(e) =>
                    setForm({ ...form, principalId: e.target.value })
                  }
                  placeholder="xxxxx-xxxxx-xxxxx-xxxxx-cai"
                  className="font-mono text-sm"
                />
                {errors.principalId && (
                  <p className="text-xs text-destructive">
                    {errors.principalId}
                  </p>
                )}
              </div>
            )}
          </div>
          <DialogFooter className="gap-2">
            <Button
              variant="outline"
              onClick={() => setOpen(false)}
              data-ocid="users.cancel_button"
            >
              Cancel
            </Button>
            <Button
              onClick={handleSubmit}
              disabled={isPending}
              data-ocid="users.submit_button"
            >
              {isPending ? "Saving…" : editing ? "Save Changes" : "Create User"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </AppLayout>
  );
}
