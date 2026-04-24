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
import {
  BanIcon,
  DownloadIcon,
  PencilIcon,
  PlusIcon,
  TruckIcon,
  UploadIcon,
} from "lucide-react";
import { useRef, useState } from "react";
import { toast } from "sonner";
import { AppLayout } from "../../components/layout/AppLayout";
import {
  useCreateVendor,
  useDeleteVendor,
  useUpdateVendor,
  useVendors,
} from "../../hooks/useQueries";
import { useBackendActor } from "../../lib/backend";
import { useAppStore } from "../../store/app-store";
import type { Vendor } from "../../types";

const EMPTY_FORM = { name: "", contact: "", phone: "", email: "", taxId: "" };

export default function VendorPage() {
  const { currentDistributorId, currentUser } = useAppStore();
  const { actor } = useBackendActor();
  const { data: vendors = [], isLoading } = useVendors(currentDistributorId);
  const createVendor = useCreateVendor();
  const updateVendor = useUpdateVendor();
  const deleteVendor = useDeleteVendor();

  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Vendor | null>(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const importRef = useRef<HTMLInputElement>(null);

  function openAdd() {
    setEditing(null);
    setForm(EMPTY_FORM);
    setErrors({});
    setOpen(true);
  }

  function openEdit(v: Vendor) {
    setEditing(v);
    setForm({
      name: v.name,
      contact: v.contact,
      phone: v.phone,
      email: v.email,
      taxId: v.taxId,
    });
    setErrors({});
    setOpen(true);
  }

  function validate() {
    const e: Record<string, string> = {};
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
    const now = BigInt(Date.now()) * BigInt(1_000_000);
    const userId = currentUser?.id ?? "";
    const distId = currentDistributorId ?? "";

    if (editing) {
      const updated: Vendor = {
        ...editing,
        name: form.name,
        contact: form.contact,
        phone: form.phone,
        email: form.email,
        taxId: form.taxId,
        updatedAt: now,
        updatedBy: userId,
      };
      await updateVendor.mutateAsync(updated);
      toast.success("Vendor updated");
    } else {
      const vendor: Vendor = {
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
        updatedBy: userId,
      };
      await createVendor.mutateAsync(vendor);
      toast.success("Vendor created");
    }
    setOpen(false);
  }

  async function handleDeactivate(v: Vendor) {
    await deleteVendor.mutateAsync({
      id: v.id,
      distributorId: v.distributorId,
    });
    toast.success(`${v.name} deactivated`);
  }

  async function handleExport() {
    if (!actor || !currentDistributorId) return;
    const csv = await actor.exportVendorsCSV(currentDistributorId);
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `vendors-${new Date().toISOString().split("T")[0]}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success("Vendors exported");
  }

  async function handleImport(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file || !actor || !currentDistributorId || !currentUser) return;
    const text = await file.text();
    const result = await actor.importVendorsCSV(
      text,
      currentDistributorId,
      currentUser.id,
    );
    if (result.__kind__ === "err") {
      toast.error(`Import failed: ${result.err}`);
    } else {
      toast.success(`Imported ${result.ok} vendors`);
    }
    if (importRef.current) importRef.current.value = "";
  }

  const isPending = createVendor.isPending || updateVendor.isPending;

  return (
    <AppLayout>
      <div className="p-4 md:p-6 space-y-5" data-ocid="vendors.page">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 bg-card border border-border rounded-lg px-5 py-4 shadow-xs">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-primary/10 rounded-md">
              <TruckIcon className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h1 className="text-xl font-display font-semibold text-foreground">
                Vendors
              </h1>
              <p className="text-sm text-muted-foreground">
                {vendors.length} vendor{vendors.length !== 1 ? "s" : ""}{" "}
                registered
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button
              variant="outline"
              onClick={handleExport}
              data-ocid="vendors.export_button"
              className="gap-2"
            >
              <DownloadIcon className="w-4 h-4" />
              Export
            </Button>
            <Button
              variant="outline"
              onClick={() => importRef.current?.click()}
              data-ocid="vendors.upload_button"
              className="gap-2"
            >
              <UploadIcon className="w-4 h-4" />
              Import
            </Button>
            <input
              ref={importRef}
              type="file"
              accept=".csv"
              onChange={handleImport}
              className="hidden"
            />
            <Button
              onClick={openAdd}
              data-ocid="vendors.add_button"
              className="gap-2"
            >
              <PlusIcon className="w-4 h-4" />
              Add Vendor
            </Button>
          </div>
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
                    Contact
                  </th>
                  <th className="text-left px-4 py-3 font-medium text-muted-foreground hidden sm:table-cell">
                    Phone
                  </th>
                  <th className="text-left px-4 py-3 font-medium text-muted-foreground hidden lg:table-cell">
                    Email
                  </th>
                  <th className="text-left px-4 py-3 font-medium text-muted-foreground hidden xl:table-cell">
                    Tax ID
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
                      {Array.from({ length: 7 }).map((_, j) => (
                        // biome-ignore lint/suspicious/noArrayIndexKey: skeleton loading rows
                        <td key={j} className="px-4 py-3">
                          <Skeleton className="h-4 w-full" />
                        </td>
                      ))}
                    </tr>
                  ))
                ) : vendors.length === 0 ? (
                  <tr>
                    <td
                      colSpan={7}
                      className="px-4 py-10 text-center text-muted-foreground"
                      data-ocid="vendors.empty_state"
                    >
                      No vendors yet. Add a vendor or import a CSV file.
                    </td>
                  </tr>
                ) : (
                  vendors.map((v, idx) => (
                    <tr
                      key={v.id}
                      className="hover:bg-muted/20 transition-colors"
                      data-ocid={`vendors.item.${idx + 1}`}
                    >
                      <td className="px-4 py-3 font-medium text-foreground">
                        {v.name}
                      </td>
                      <td className="px-4 py-3 text-muted-foreground hidden md:table-cell">
                        {v.contact}
                      </td>
                      <td className="px-4 py-3 text-muted-foreground hidden sm:table-cell">
                        {v.phone}
                      </td>
                      <td className="px-4 py-3 text-muted-foreground hidden lg:table-cell">
                        {v.email}
                      </td>
                      <td className="px-4 py-3 font-mono text-xs text-muted-foreground hidden xl:table-cell">
                        {v.taxId}
                      </td>
                      <td className="px-4 py-3">
                        <Badge
                          variant={v.isActive ? "default" : "secondary"}
                          className={
                            v.isActive
                              ? "bg-emerald-100 text-emerald-700 border-emerald-200 hover:bg-emerald-100"
                              : ""
                          }
                        >
                          {v.isActive ? "Active" : "Inactive"}
                        </Badge>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex justify-end gap-2">
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => openEdit(v)}
                            data-ocid={`vendors.edit_button.${idx + 1}`}
                            className="gap-1 h-8 px-2"
                          >
                            <PencilIcon className="w-3.5 h-3.5" />
                            <span className="hidden sm:inline">Edit</span>
                          </Button>
                          {v.isActive && (
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => handleDeactivate(v)}
                              data-ocid={`vendors.delete_button.${idx + 1}`}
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

      {/* Modal */}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="sm:max-w-md" data-ocid="vendors.dialog">
          <DialogHeader>
            <DialogTitle>{editing ? "Edit Vendor" : "Add Vendor"}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-2">
            <div className="space-y-1.5">
              <Label htmlFor="vendor-name">Vendor Name</Label>
              <Input
                id="vendor-name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="e.g. Sunrise Supplies Ltd."
                data-ocid="vendors.input"
              />
              {errors.name && (
                <p
                  className="text-xs text-destructive"
                  data-ocid="vendors.field_error"
                >
                  {errors.name}
                </p>
              )}
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="vendor-contact">Contact Person</Label>
              <Input
                id="vendor-contact"
                value={form.contact}
                onChange={(e) => setForm({ ...form, contact: e.target.value })}
                placeholder="John Smith"
              />
              {errors.contact && (
                <p className="text-xs text-destructive">{errors.contact}</p>
              )}
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label htmlFor="vendor-phone">Phone</Label>
                <Input
                  id="vendor-phone"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="+1 (555) 000-0000"
                />
                {errors.phone && (
                  <p className="text-xs text-destructive">{errors.phone}</p>
                )}
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="vendor-taxid">Tax ID</Label>
                <Input
                  id="vendor-taxid"
                  value={form.taxId}
                  onChange={(e) => setForm({ ...form, taxId: e.target.value })}
                  placeholder="XX-XXXXXXX"
                />
              </div>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="vendor-email">
                Email{" "}
                <span className="text-muted-foreground text-xs">
                  (optional)
                </span>
              </Label>
              <Input
                id="vendor-email"
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="vendor@example.com"
              />
              {errors.email && (
                <p className="text-xs text-destructive">{errors.email}</p>
              )}
            </div>
          </div>
          <DialogFooter className="gap-2">
            <Button
              variant="outline"
              onClick={() => setOpen(false)}
              data-ocid="vendors.cancel_button"
            >
              Cancel
            </Button>
            <Button
              onClick={handleSubmit}
              disabled={isPending}
              data-ocid="vendors.submit_button"
            >
              {isPending
                ? "Saving…"
                : editing
                  ? "Save Changes"
                  : "Create Vendor"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </AppLayout>
  );
}
