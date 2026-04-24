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
import { useNavigate } from "@tanstack/react-router";
import {
  Download,
  Eye,
  Pencil,
  Plus,
  Search,
  Upload,
  Users,
} from "lucide-react";
import { useRef, useState } from "react";
import { toast } from "sonner";
import { AppLayout } from "../../components/layout/AppLayout";
import {
  useCheckFuzzyDuplicate,
  useCreateCustomer,
  useCustomers,
  useUpdateCustomer,
} from "../../hooks/useQueries";
import { useBackendActor } from "../../lib/backend";
import { useAppStore } from "../../store/app-store";
import type { Customer } from "../../types";

// ---------------------------------------------------------------------------
// Fuzzy duplicate warning banner
// ---------------------------------------------------------------------------
interface FuzzyMatch {
  customer: Customer;
  score: number;
}

function DuplicateWarning({
  matches,
  onCancel,
  onContinue,
}: {
  matches: FuzzyMatch[];
  onCancel: () => void;
  onContinue: () => void;
}) {
  const topMatch = matches[0];
  const pct = Math.round(topMatch.score * 100);
  const isHighRisk = topMatch.score > 0.85;

  return (
    <div
      className={`rounded-md border p-3 text-sm ${
        isHighRisk
          ? "border-destructive/50 bg-destructive/10 text-destructive"
          : "border-yellow-500/40 bg-yellow-50 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-300"
      }`}
      data-ocid="customer.duplicate_warning"
    >
      <p className="font-semibold">
        {isHighRisk
          ? "⛔ High-risk duplicate detected"
          : "⚠️ Possible duplicate found"}
      </p>
      <p className="mt-1">
        <span className="font-medium">{topMatch.customer.name}</span> (
        {topMatch.customer.phone}) — {pct}% match. Do you want to continue?
      </p>
      <div className="mt-2 flex gap-2">
        <Button
          size="sm"
          variant="outline"
          onClick={onCancel}
          data-ocid="customer.duplicate_cancel_button"
        >
          Cancel
        </Button>
        {!isHighRisk && (
          <Button
            size="sm"
            variant="destructive"
            onClick={onContinue}
            data-ocid="customer.duplicate_continue_button"
          >
            Create Anyway
          </Button>
        )}
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Add / Edit Customer Modal
// ---------------------------------------------------------------------------
interface CustomerModalProps {
  open: boolean;
  onClose: () => void;
  editCustomer?: Customer | null;
}

function CustomerModal({ open, onClose, editCustomer }: CustomerModalProps) {
  const { currentDistributorId, currentUser } = useAppStore();
  const createCustomer = useCreateCustomer();
  const updateCustomer = useUpdateCustomer();
  const checkFuzzy = useCheckFuzzyDuplicate();

  const [name, setName] = useState(editCustomer?.name ?? "");
  const [phone, setPhone] = useState(editCustomer?.phone ?? "");
  const [email, setEmail] = useState(editCustomer?.email ?? "");
  const [dupMatches, setDupMatches] = useState<FuzzyMatch[]>([]);
  const [bypassDup, setBypassDup] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const isEdit = !!editCustomer;

  // Reset state when modal opens/closes
  const resetForm = () => {
    setName(editCustomer?.name ?? "");
    setPhone(editCustomer?.phone ?? "");
    setEmail(editCustomer?.email ?? "");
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
        distributorId: currentDistributorId,
      });
      const filtered = results
        .map(([c, s]) => ({ customer: c, score: s }))
        .filter((m) => m.score > 0.65);
      setDupMatches(filtered);
    } catch {
      // ignore
    }
  };

  const validate = () => {
    const e: Record<string, string> = {};
    if (!name.trim()) e.name = "Name is required";
    if (!phone.trim()) e.phone = "Phone is required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async () => {
    if (!validate()) return;
    if (dupMatches.length > 0 && !bypassDup) return; // show warning, wait for user

    const now = BigInt(Date.now()) * BigInt(1_000_000);
    const userId = currentUser?.id ?? "";
    const distId = currentDistributorId ?? "";

    try {
      if (isEdit && editCustomer) {
        await updateCustomer.mutateAsync({
          ...editCustomer,
          name: name.trim(),
          phone: phone.trim(),
          email: email.trim(),
          updatedAt: now,
          updatedBy: userId,
        });
        toast.success("Customer updated");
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
          isActive: true,
        });
        toast.success("Customer created");
      }
      resetForm();
      onClose();
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Failed to save customer",
      );
    }
  };

  const isPending = createCustomer.isPending || updateCustomer.isPending;

  return (
    <Dialog
      open={open}
      onOpenChange={(v) => {
        if (!v) {
          resetForm();
          onClose();
        }
      }}
    >
      <DialogContent className="sm:max-w-md" data-ocid="customer.dialog">
        <DialogHeader>
          <DialogTitle>{isEdit ? "Edit Customer" : "Add Customer"}</DialogTitle>
        </DialogHeader>

        <div className="space-y-4 py-1">
          {/* Name */}
          <div className="space-y-1">
            <Label htmlFor="cust-name">Name *</Label>
            <Input
              id="cust-name"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                setDupMatches([]);
                setBypassDup(false);
              }}
              onBlur={handleBlurCheck}
              placeholder="Full name"
              data-ocid="customer.name_input"
            />
            {errors.name && (
              <p
                className="text-xs text-destructive"
                data-ocid="customer.name_field_error"
              >
                {errors.name}
              </p>
            )}
          </div>

          {/* Phone */}
          <div className="space-y-1">
            <Label htmlFor="cust-phone">Phone *</Label>
            <Input
              id="cust-phone"
              value={phone}
              onChange={(e) => {
                setPhone(e.target.value);
                setDupMatches([]);
                setBypassDup(false);
              }}
              onBlur={handleBlurCheck}
              placeholder="+1 234 567 8900"
              data-ocid="customer.phone_input"
            />
            {errors.phone && (
              <p
                className="text-xs text-destructive"
                data-ocid="customer.phone_field_error"
              >
                {errors.phone}
              </p>
            )}
          </div>

          {/* Email */}
          <div className="space-y-1">
            <Label htmlFor="cust-email">Email</Label>
            <Input
              id="cust-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="customer@example.com"
              data-ocid="customer.email_input"
            />
          </div>

          {/* Duplicate warning */}
          {dupMatches.length > 0 && !bypassDup && (
            <DuplicateWarning
              matches={dupMatches}
              onCancel={() => {
                setDupMatches([]);
                setBypassDup(false);
              }}
              onContinue={() => setBypassDup(true)}
            />
          )}
        </div>

        <DialogFooter className="gap-2">
          <Button
            variant="outline"
            onClick={() => {
              resetForm();
              onClose();
            }}
            data-ocid="customer.cancel_button"
          >
            Cancel
          </Button>
          <Button
            onClick={handleSubmit}
            disabled={
              isPending ||
              (dupMatches.length > 0 &&
                !bypassDup &&
                dupMatches[0].score > 0.85)
            }
            data-ocid="customer.submit_button"
          >
            {isPending
              ? "Saving…"
              : isEdit
                ? "Update Customer"
                : "Create Customer"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

// ---------------------------------------------------------------------------
// Main Page
// ---------------------------------------------------------------------------
export default function CustomerListPage() {
  const navigate = useNavigate();
  const { currentDistributorId, currentUser } = useAppStore();
  const { actor } = useBackendActor();
  const { data: customers = [], isLoading } =
    useCustomers(currentDistributorId);

  const [search, setSearch] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [editCustomer, setEditCustomer] = useState<Customer | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const filtered = customers.filter(
    (c) =>
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.phone.toLowerCase().includes(search.toLowerCase()),
  );

  const handleOpenEdit = (c: Customer) => {
    setEditCustomer(c);
    setModalOpen(true);
  };

  const handleCloseModal = () => {
    setModalOpen(false);
    setEditCustomer(null);
  };

  // CSV Export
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
      toast.success("Customers exported");
    } catch {
      toast.error("Export failed");
    }
  };

  // CSV Import
  const handleImport = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !actor || !currentDistributorId || !currentUser) return;
    const text = await file.text();
    try {
      const r = await actor.importCustomersCSV(
        text,
        currentDistributorId,
        currentUser.id,
      );
      if (r.__kind__ === "err") throw new Error(r.err);
      toast.success(`Imported ${r.ok} customers`);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Import failed");
    }
    e.target.value = "";
  };

  const formatDate = (ts: bigint) =>
    new Date(Number(ts) / 1_000_000).toLocaleDateString();

  return (
    <AppLayout>
      <div
        className="flex flex-col gap-6 p-4 md:p-6"
        data-ocid="customers.page"
      >
        {/* Page header */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2">
            <div className="rounded-lg bg-primary/10 p-2">
              <Users className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h1 className="font-display text-xl font-semibold text-foreground">
                Customers
              </h1>
              <p className="text-sm text-muted-foreground">
                {customers.length} total
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <input
              ref={fileInputRef}
              type="file"
              accept=".csv"
              className="hidden"
              onChange={handleImport}
            />
            <Button
              variant="outline"
              size="sm"
              onClick={() => fileInputRef.current?.click()}
              data-ocid="customers.import_button"
            >
              <Upload className="mr-1.5 h-3.5 w-3.5" /> Import CSV
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={handleExport}
              data-ocid="customers.export_button"
            >
              <Download className="mr-1.5 h-3.5 w-3.5" /> Export CSV
            </Button>
            <Button
              size="sm"
              onClick={() => {
                setEditCustomer(null);
                setModalOpen(true);
              }}
              data-ocid="customers.add_button"
            >
              <Plus className="mr-1.5 h-3.5 w-3.5" /> Add Customer
            </Button>
          </div>
        </div>

        {/* Search */}
        <div className="relative max-w-sm">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search by name or phone…"
            className="pl-9"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            data-ocid="customers.search_input"
          />
        </div>

        {/* Table card */}
        <div
          className="card-elevated rounded-lg overflow-hidden"
          data-ocid="customers.table"
        >
          <div className="overflow-x-auto">
            <table className="w-full text-sm table-alt">
              <thead>
                <tr className="bg-muted/60 text-left text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                  <th className="px-4 py-3">Name</th>
                  <th className="px-4 py-3">Phone</th>
                  <th className="hidden px-4 py-3 sm:table-cell">Email</th>
                  <th className="hidden px-4 py-3 md:table-cell">Status</th>
                  <th className="hidden px-4 py-3 lg:table-cell">Created</th>
                  <th className="px-4 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {isLoading ? (
                  Array.from({ length: 5 }).map((_, i) => (
                    // biome-ignore lint/suspicious/noArrayIndexKey: skeleton loading rows
                    <tr key={i} data-ocid={`customers.loading_state.${i + 1}`}>
                      {Array.from({ length: 6 }).map((__, j) => (
                        // biome-ignore lint/suspicious/noArrayIndexKey: skeleton loading rows
                        <td key={j} className="px-4 py-3">
                          <Skeleton className="h-4 w-full" />
                        </td>
                      ))}
                    </tr>
                  ))
                ) : filtered.length === 0 ? (
                  <tr>
                    <td
                      colSpan={6}
                      className="px-4 py-12 text-center text-muted-foreground"
                      data-ocid="customers.empty_state"
                    >
                      <Users className="mx-auto mb-2 h-8 w-8 opacity-30" />
                      <p className="font-medium">No customers found</p>
                      <p className="text-xs mt-1">
                        Add your first customer or adjust your search
                      </p>
                      <Button
                        size="sm"
                        className="mt-3"
                        onClick={() => {
                          setEditCustomer(null);
                          setModalOpen(true);
                        }}
                        data-ocid="customers.empty_add_button"
                      >
                        <Plus className="mr-1 h-3.5 w-3.5" /> Add Customer
                      </Button>
                    </td>
                  </tr>
                ) : (
                  filtered.map((c, idx) => (
                    <tr
                      key={c.id}
                      className="transition-smooth hover:bg-muted/30 cursor-pointer"
                      onClick={() =>
                        navigate({ to: "/customers/$id", params: { id: c.id } })
                      }
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ")
                          navigate({
                            to: "/customers/$id",
                            params: { id: c.id },
                          });
                      }}
                      data-ocid={`customers.row.${idx + 1}`}
                    >
                      <td className="px-4 py-3 font-medium text-foreground">
                        <div className="flex items-center gap-2.5 min-w-0">
                          <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary">
                            {c.name.charAt(0).toUpperCase()}
                          </div>
                          <span className="truncate">{c.name}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-muted-foreground">
                        {c.phone}
                      </td>
                      <td className="hidden px-4 py-3 text-muted-foreground sm:table-cell">
                        {c.email || (
                          <span className="text-muted-foreground/50">—</span>
                        )}
                      </td>
                      <td className="hidden px-4 py-3 md:table-cell">
                        <Badge
                          variant={c.isActive ? "default" : "secondary"}
                          className="text-xs"
                        >
                          {c.isActive ? "Active" : "Inactive"}
                        </Badge>
                      </td>
                      <td className="hidden px-4 py-3 text-muted-foreground lg:table-cell">
                        {formatDate(c.createdAt)}
                      </td>
                      <td
                        className="px-4 py-3 text-right"
                        onClick={(e) => e.stopPropagation()}
                        onKeyDown={(e) => e.stopPropagation()}
                      >
                        <div className="flex items-center justify-end gap-1">
                          <Button
                            variant="ghost"
                            size="sm"
                            className="h-7 w-7 p-0"
                            onClick={() =>
                              navigate({
                                to: "/customers/$id",
                                params: { id: c.id },
                              })
                            }
                            aria-label="View details"
                            data-ocid={`customers.view_button.${idx + 1}`}
                          >
                            <Eye className="h-3.5 w-3.5" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="h-7 w-7 p-0"
                            onClick={() => handleOpenEdit(c)}
                            aria-label="Edit customer"
                            data-ocid={`customers.edit_button.${idx + 1}`}
                          >
                            <Pencil className="h-3.5 w-3.5" />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Footer count */}
        {!isLoading && filtered.length > 0 && (
          <p className="text-xs text-muted-foreground text-right">
            Showing {filtered.length} of {customers.length} customers
          </p>
        )}
      </div>

      {/* Add/Edit modal */}
      <CustomerModal
        open={modalOpen}
        onClose={handleCloseModal}
        editCustomer={editCustomer}
      />
    </AppLayout>
  );
}
