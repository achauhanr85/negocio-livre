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
import { Skeleton } from "@/components/ui/skeleton";
import { BanIcon, BuildingIcon, PencilIcon, PlusIcon } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { AppLayout } from "../../components/layout/AppLayout";
import {
  useCreateDistributor,
  useDistributors,
  useUpdateDistributor,
} from "../../hooks/useQueries";
import { useAppStore } from "../../store/app-store";
import type { Distributor } from "../../types";

const EMPTY_FORM = {
  name: "",
  address: "",
  taxId: "",
  phone: "",
};

export default function DistributorsPage() {
  const { data: distributors = [], isLoading } = useDistributors();
  const createDistributor = useCreateDistributor();
  const updateDistributor = useUpdateDistributor();
  const { currentUser, setCurrentDistributor } = useAppStore();

  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Distributor | null>(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState<Record<string, string>>({});

  function openAdd() {
    setEditing(null);
    setForm(EMPTY_FORM);
    setErrors({});
    setOpen(true);
  }

  function openEdit(d: Distributor) {
    setEditing(d);
    setForm({
      name: d.name,
      address: d.address,
      taxId: d.taxId,
      phone: d.phone,
    });
    setErrors({});
    setOpen(true);
  }

  function validate() {
    const e: Record<string, string> = {};
    if (!form.name.trim()) e.name = "Name is required";
    if (!form.address.trim()) e.address = "Address is required";
    if (!form.taxId.trim()) e.taxId = "Tax ID is required";
    if (!form.phone.trim()) e.phone = "Phone is required";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  async function handleSubmit() {
    if (!validate()) return;
    const now = BigInt(Date.now()) * BigInt(1_000_000);
    const userId = currentUser?.id ?? "";

    if (editing) {
      const updated: Distributor = {
        ...editing,
        name: form.name,
        address: form.address,
        taxId: form.taxId,
        phone: form.phone,
      };
      await updateDistributor.mutateAsync(updated);
      // Update switcher if editing currently selected distributor
      setCurrentDistributor(editing.id);
      toast.success("Distributor updated");
    } else {
      const dist: Distributor = {
        id: crypto.randomUUID(),
        name: form.name,
        address: form.address,
        taxId: form.taxId,
        phone: form.phone,
        isActive: true,
        createdAt: now,
        createdBy: userId,
      };
      await createDistributor.mutateAsync(dist);
      toast.success("Distributor created");
    }
    setOpen(false);
  }

  async function handleDeactivate(d: Distributor) {
    await updateDistributor.mutateAsync({ ...d, isActive: false });
    toast.success(`${d.name} deactivated`);
  }

  const isPending = createDistributor.isPending || updateDistributor.isPending;

  return (
    <AppLayout>
      <div className="p-4 md:p-6 space-y-5" data-ocid="distributors.page">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 bg-card border border-border rounded-lg px-5 py-4 shadow-xs">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-primary/10 rounded-md">
              <BuildingIcon className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h1 className="text-xl font-display font-semibold text-foreground">
                Distributor Management
              </h1>
              <p className="text-sm text-muted-foreground">
                Manage all distributor accounts
              </p>
            </div>
          </div>
          <Button
            onClick={openAdd}
            data-ocid="distributors.add_button"
            className="gap-2"
          >
            <PlusIcon className="w-4 h-4" />
            Add Distributor
          </Button>
        </div>

        {/* Table card */}
        <div className="bg-card border border-border rounded-lg shadow-xs overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-muted/40 border-b border-border">
                  <th className="text-left px-4 py-3 font-medium text-muted-foreground">
                    Name
                  </th>
                  <th className="text-left px-4 py-3 font-medium text-muted-foreground hidden md:table-cell">
                    Address
                  </th>
                  <th className="text-left px-4 py-3 font-medium text-muted-foreground hidden sm:table-cell">
                    Tax ID
                  </th>
                  <th className="text-left px-4 py-3 font-medium text-muted-foreground hidden lg:table-cell">
                    Phone
                  </th>
                  <th className="text-left px-4 py-3 font-medium text-muted-foreground">
                    Status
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
                      {Array.from({ length: 6 }).map((_, j) => (
                        // biome-ignore lint/suspicious/noArrayIndexKey: skeleton loading rows
                        <td key={j} className="px-4 py-3">
                          <Skeleton className="h-4 w-full" />
                        </td>
                      ))}
                    </tr>
                  ))
                ) : distributors.length === 0 ? (
                  <tr>
                    <td
                      colSpan={6}
                      className="px-4 py-10 text-center text-muted-foreground"
                      data-ocid="distributors.empty_state"
                    >
                      No distributors found. Add one to get started.
                    </td>
                  </tr>
                ) : (
                  distributors.map((d, idx) => (
                    <tr
                      key={d.id}
                      className="hover:bg-muted/20 transition-colors"
                      data-ocid={`distributors.item.${idx + 1}`}
                    >
                      <td className="px-4 py-3 font-medium text-foreground">
                        {d.name}
                      </td>
                      <td className="px-4 py-3 text-muted-foreground hidden md:table-cell max-w-[200px] truncate">
                        {d.address}
                      </td>
                      <td className="px-4 py-3 font-mono text-xs text-muted-foreground hidden sm:table-cell">
                        {d.taxId}
                      </td>
                      <td className="px-4 py-3 text-muted-foreground hidden lg:table-cell">
                        {d.phone}
                      </td>
                      <td className="px-4 py-3">
                        <Badge
                          variant={d.isActive ? "default" : "secondary"}
                          className={
                            d.isActive
                              ? "bg-emerald-100 text-emerald-700 border-emerald-200 hover:bg-emerald-100"
                              : ""
                          }
                        >
                          {d.isActive ? "Active" : "Inactive"}
                        </Badge>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex justify-end gap-2">
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => openEdit(d)}
                            data-ocid={`distributors.edit_button.${idx + 1}`}
                            className="gap-1 h-8 px-2"
                          >
                            <PencilIcon className="w-3.5 h-3.5" />
                            <span className="hidden sm:inline">Edit</span>
                          </Button>
                          {d.isActive && (
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => handleDeactivate(d)}
                              data-ocid={`distributors.delete_button.${idx + 1}`}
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
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Add/Edit Modal */}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="sm:max-w-md" data-ocid="distributors.dialog">
          <DialogHeader>
            <DialogTitle>
              {editing ? "Edit Distributor" : "Add Distributor"}
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-2">
            <div className="space-y-1.5">
              <Label htmlFor="dist-name">Name</Label>
              <Input
                id="dist-name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="e.g. Metro Distribution Co."
                data-ocid="distributors.input"
              />
              {errors.name && (
                <p
                  className="text-xs text-destructive"
                  data-ocid="distributors.field_error"
                >
                  {errors.name}
                </p>
              )}
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="dist-address">Address</Label>
              <Input
                id="dist-address"
                value={form.address}
                onChange={(e) => setForm({ ...form, address: e.target.value })}
                placeholder="123 Business Ave, City"
              />
              {errors.address && (
                <p className="text-xs text-destructive">{errors.address}</p>
              )}
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="dist-taxid">Tax ID</Label>
              <Input
                id="dist-taxid"
                value={form.taxId}
                onChange={(e) => setForm({ ...form, taxId: e.target.value })}
                placeholder="XX-XXXXXXX"
              />
              {errors.taxId && (
                <p className="text-xs text-destructive">{errors.taxId}</p>
              )}
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="dist-phone">Phone</Label>
              <Input
                id="dist-phone"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                placeholder="+1 (555) 000-0000"
              />
              {errors.phone && (
                <p className="text-xs text-destructive">{errors.phone}</p>
              )}
            </div>
          </div>
          <DialogFooter className="gap-2">
            <Button
              variant="outline"
              onClick={() => setOpen(false)}
              data-ocid="distributors.cancel_button"
            >
              Cancel
            </Button>
            <Button
              onClick={handleSubmit}
              disabled={isPending}
              data-ocid="distributors.submit_button"
            >
              {isPending
                ? "Saving…"
                : editing
                  ? "Save Changes"
                  : "Create Distributor"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </AppLayout>
  );
}
