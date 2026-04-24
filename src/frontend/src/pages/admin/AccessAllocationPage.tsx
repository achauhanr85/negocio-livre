import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Switch } from "@/components/ui/switch";
import { SaveIcon, ShieldCheckIcon } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { AppLayout } from "../../components/layout/AppLayout";
import { useUpdateUser, useUsers } from "../../hooks/useQueries";
import { useAppStore } from "../../store/app-store";
import { UserRole } from "../../types";
import type { User } from "../../types";

const ALL_PERMISSIONS = [
  { key: "sales", label: "Sales" },
  { key: "customerHealth", label: "Customer Health" },
  { key: "inventoryView", label: "Inventory View" },
  { key: "stockIssue", label: "Stock Issue" },
  { key: "vendors", label: "Vendors" },
] as const;

type PermKey = (typeof ALL_PERMISSIONS)[number]["key"];

type LocalPerms = Record<string, Record<PermKey, boolean>>;

function permsToMap(permissions: string[]): Record<PermKey, boolean> {
  return {
    sales: permissions.includes("sales"),
    customerHealth: permissions.includes("customerHealth"),
    inventoryView: permissions.includes("inventoryView"),
    stockIssue: permissions.includes("stockIssue"),
    vendors: permissions.includes("vendors"),
  };
}

function mapToPerms(map: Record<PermKey, boolean>): string[] {
  return (Object.keys(map) as PermKey[]).filter((k) => map[k]);
}

export default function AccessAllocationPage() {
  const { currentDistributorId } = useAppStore();
  const { data: users = [], isLoading } = useUsers(currentDistributorId);
  const updateUser = useUpdateUser();

  const staffUsers = users.filter(
    (u) => u.role === UserRole.Staff && u.isActive,
  );

  const [localPerms, setLocalPerms] = useState<LocalPerms>({});
  const [dirty, setDirty] = useState<Set<string>>(new Set());

  useEffect(() => {
    const map: LocalPerms = {};
    for (const u of staffUsers) {
      map[u.id] = permsToMap(u.permissions);
    }
    setLocalPerms(map);
    setDirty(new Set());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [staffUsers]);

  function toggle(userId: string, key: PermKey) {
    setLocalPerms((prev) => ({
      ...prev,
      [userId]: { ...prev[userId], [key]: !prev[userId]?.[key] },
    }));
    setDirty((d) => new Set(d).add(userId));
  }

  async function saveUser(u: User) {
    const perms = mapToPerms(localPerms[u.id] ?? permsToMap(u.permissions));
    await updateUser.mutateAsync({ ...u, permissions: perms });
    setDirty((d) => {
      const next = new Set(d);
      next.delete(u.id);
      return next;
    });
    toast.success(`Permissions saved for ${u.name}`);
  }

  return (
    <AppLayout>
      <div className="p-4 md:p-6 space-y-5" data-ocid="access.page">
        {/* Header */}
        <div className="bg-card border border-border rounded-lg px-5 py-4 shadow-xs flex items-center gap-3">
          <div className="p-2 bg-primary/10 rounded-md">
            <ShieldCheckIcon className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h1 className="text-xl font-display font-semibold text-foreground">
              Access Allocation
            </h1>
            <p className="text-sm text-muted-foreground">
              Manage which features each staff member can access
            </p>
          </div>
        </div>

        {/* Table */}
        <div className="bg-card border border-border rounded-lg shadow-xs overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-muted/40 border-b border-border">
                  <th className="text-left px-4 py-3 font-medium text-muted-foreground sticky left-0 bg-muted/40 z-10 min-w-[140px]">
                    Staff Member
                  </th>
                  {ALL_PERMISSIONS.map((p) => (
                    <th
                      key={p.key}
                      className="text-center px-4 py-3 font-medium text-muted-foreground whitespace-nowrap"
                    >
                      {p.label}
                    </th>
                  ))}
                  <th className="text-center px-4 py-3 font-medium text-muted-foreground">
                    User Mgmt
                  </th>
                  <th className="text-right px-4 py-3 font-medium text-muted-foreground">
                    Save
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {isLoading ? (
                  Array.from({ length: 3 }).map((_, i) => (
                    // biome-ignore lint/suspicious/noArrayIndexKey: skeleton loading rows
                    <tr key={i}>
                      {Array.from({ length: 8 }).map((_, j) => (
                        // biome-ignore lint/suspicious/noArrayIndexKey: skeleton loading rows
                        <td key={j} className="px-4 py-3">
                          <Skeleton className="h-6 w-full" />
                        </td>
                      ))}
                    </tr>
                  ))
                ) : staffUsers.length === 0 ? (
                  <tr>
                    <td
                      colSpan={8}
                      className="px-4 py-10 text-center text-muted-foreground"
                      data-ocid="access.empty_state"
                    >
                      No active staff members found in this distributor.
                    </td>
                  </tr>
                ) : (
                  staffUsers.map((u, idx) => {
                    const perms = localPerms[u.id] ?? permsToMap(u.permissions);
                    const isDirty = dirty.has(u.id);
                    return (
                      <tr
                        key={u.id}
                        className="hover:bg-muted/20 transition-colors"
                        data-ocid={`access.item.${idx + 1}`}
                      >
                        <td className="px-4 py-3 sticky left-0 bg-card z-10">
                          <div className="flex items-center gap-2">
                            <span className="font-medium text-foreground">
                              {u.name}
                            </span>
                            {isDirty && (
                              <Badge
                                variant="outline"
                                className="text-xs bg-amber-50 text-amber-700 border-amber-200"
                              >
                                Unsaved
                              </Badge>
                            )}
                          </div>
                          <p className="text-xs text-muted-foreground truncate max-w-[120px]">
                            {u.email}
                          </p>
                        </td>
                        {ALL_PERMISSIONS.map((p) => (
                          <td key={p.key} className="px-4 py-3 text-center">
                            <div className="flex justify-center">
                              <Switch
                                checked={perms[p.key]}
                                onCheckedChange={() => toggle(u.id, p.key)}
                                data-ocid={`access.toggle.${p.key}.${idx + 1}`}
                                aria-label={`Toggle ${p.label} for ${u.name}`}
                              />
                            </div>
                          </td>
                        ))}
                        {/* User Management — always OFF for Staff */}
                        <td className="px-4 py-3 text-center">
                          <div className="flex justify-center">
                            <Switch
                              checked={false}
                              disabled
                              aria-label="User Management — not available for Staff"
                              className="opacity-40 cursor-not-allowed"
                            />
                          </div>
                        </td>
                        <td className="px-4 py-3 text-right">
                          <Button
                            size="sm"
                            variant={isDirty ? "default" : "outline"}
                            disabled={!isDirty || updateUser.isPending}
                            onClick={() => saveUser(u)}
                            data-ocid={`access.save_button.${idx + 1}`}
                            className="gap-1 h-8"
                          >
                            <SaveIcon className="w-3.5 h-3.5" />
                            Save
                          </Button>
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
    </AppLayout>
  );
}
