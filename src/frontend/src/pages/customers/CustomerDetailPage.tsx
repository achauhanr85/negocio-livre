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
import { useNavigate, useParams } from "@tanstack/react-router";
import {
  Activity,
  ArrowLeft,
  CalendarDays,
  Mail,
  Phone,
  PlusCircle,
  User,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { AppLayout } from "../../components/layout/AppLayout";
import {
  useAddHealthRecord,
  useCheckFuzzyDuplicate,
  useCustomer,
  useHealthRecords,
  useUpdateCustomer,
} from "../../hooks/useQueries";
import { useAppStore } from "../../store/app-store";
import type { Customer, HealthRecord } from "../../types";

// ---------------------------------------------------------------------------
// BMI helpers
// ---------------------------------------------------------------------------
function calcBmi(weight: number, height: number): number {
  if (!height || !weight) return 0;
  return weight / (height * height);
}

function getBmiCategory(bmi: number): {
  label: string;
  color: string;
  bg: string;
} {
  if (bmi <= 0)
    return { label: "—", color: "text-muted-foreground", bg: "bg-muted" };
  if (bmi < 18.5)
    return {
      label: "Underweight",
      color: "text-blue-700 dark:text-blue-400",
      bg: "bg-blue-100 dark:bg-blue-900/30",
    };
  if (bmi < 25)
    return {
      label: "Normal",
      color: "text-green-700 dark:text-green-400",
      bg: "bg-green-100 dark:bg-green-900/30",
    };
  if (bmi < 30)
    return {
      label: "Overweight",
      color: "text-yellow-700 dark:text-yellow-400",
      bg: "bg-yellow-100 dark:bg-yellow-900/30",
    };
  return {
    label: "Obese",
    color: "text-red-700 dark:text-red-400",
    bg: "bg-red-100 dark:bg-red-900/30",
  };
}

function BmiBadge({ bmi }: { bmi: number }) {
  const { label, color, bg } = getBmiCategory(bmi);
  if (bmi <= 0) return <span className="text-muted-foreground">—</span>;
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-semibold ${bg} ${color}`}
    >
      {bmi.toFixed(1)} <span className="font-normal opacity-75">({label})</span>
    </span>
  );
}

// ---------------------------------------------------------------------------
// Edit Customer Modal (inline — reuses fuzzy duplicate logic)
// ---------------------------------------------------------------------------
interface EditCustomerModalProps {
  open: boolean;
  onClose: () => void;
  customer: Customer;
}

function EditCustomerModal({
  open,
  onClose,
  customer,
}: EditCustomerModalProps) {
  const { currentUser } = useAppStore();
  const updateCustomer = useUpdateCustomer();
  const checkFuzzy = useCheckFuzzyDuplicate();

  const [name, setName] = useState(customer.name);
  const [phone, setPhone] = useState(customer.phone);
  const [email, setEmail] = useState(customer.email);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [dupWarning, setDupWarning] = useState(false);

  const handleBlur = async () => {
    if (!name.trim() || !phone.trim()) return;
    try {
      const results = await checkFuzzy.mutateAsync({
        name: name.trim(),
        phone: phone.trim(),
        distributorId: customer.distributorId,
      });
      const top = results
        .map(([c, s]) => ({ customer: c, score: s }))
        .filter((m) => m.score > 0.65 && m.customer.id !== customer.id);
      setDupWarning(top.length > 0);
    } catch {
      /* ignore */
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
    const now = BigInt(Date.now()) * BigInt(1_000_000);
    try {
      await updateCustomer.mutateAsync({
        ...customer,
        name: name.trim(),
        phone: phone.trim(),
        email: email.trim(),
        updatedAt: now,
        updatedBy: currentUser?.id ?? "",
      });
      toast.success("Customer updated");
      onClose();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Update failed");
    }
  };

  return (
    <Dialog
      open={open}
      onOpenChange={(v) => {
        if (!v) onClose();
      }}
    >
      <DialogContent className="sm:max-w-md" data-ocid="customer_edit.dialog">
        <DialogHeader>
          <DialogTitle>Edit Customer</DialogTitle>
        </DialogHeader>
        <div className="space-y-4 py-1">
          <div className="space-y-1">
            <Label>Name *</Label>
            <Input
              value={name}
              onChange={(e) => setName(e.target.value)}
              onBlur={handleBlur}
              data-ocid="customer_edit.name_input"
            />
            {errors.name && (
              <p
                className="text-xs text-destructive"
                data-ocid="customer_edit.name_field_error"
              >
                {errors.name}
              </p>
            )}
          </div>
          <div className="space-y-1">
            <Label>Phone *</Label>
            <Input
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              onBlur={handleBlur}
              data-ocid="customer_edit.phone_input"
            />
            {errors.phone && (
              <p
                className="text-xs text-destructive"
                data-ocid="customer_edit.phone_field_error"
              >
                {errors.phone}
              </p>
            )}
          </div>
          <div className="space-y-1">
            <Label>Email</Label>
            <Input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              data-ocid="customer_edit.email_input"
            />
          </div>
          {dupWarning && (
            <div className="rounded-md border border-yellow-500/40 bg-yellow-50 p-2.5 text-xs text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-300">
              ⚠️ Another customer with a similar name or phone number exists.
            </div>
          )}
        </div>
        <DialogFooter className="gap-2">
          <Button
            variant="outline"
            onClick={onClose}
            data-ocid="customer_edit.cancel_button"
          >
            Cancel
          </Button>
          <Button
            onClick={handleSubmit}
            disabled={updateCustomer.isPending}
            data-ocid="customer_edit.submit_button"
          >
            {updateCustomer.isPending ? "Saving…" : "Save Changes"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

// ---------------------------------------------------------------------------
// Add Health Record Modal
// ---------------------------------------------------------------------------
interface HealthRecordModalProps {
  open: boolean;
  onClose: () => void;
  customer: Customer;
}

function HealthRecordModal({
  open,
  onClose,
  customer,
}: HealthRecordModalProps) {
  const { currentUser } = useAppStore();
  const addRecord = useAddHealthRecord();

  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");
  const [bodyFat, setBodyFat] = useState("");
  const [visceralFat, setVisceralFat] = useState("");
  const [bmr, setBmr] = useState("");
  const [bodyAge, setBodyAge] = useState("");
  const [trunkFat, setTrunkFat] = useState("");
  const [muscleMass, setMuscleMass] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});

  const bmi = calcBmi(Number.parseFloat(weight), Number.parseFloat(height));
  const bmiInfo = getBmiCategory(bmi);

  const resetForm = () => {
    setWeight("");
    setHeight("");
    setBodyFat("");
    setVisceralFat("");
    setBmr("");
    setBodyAge("");
    setTrunkFat("");
    setMuscleMass("");
    setErrors({});
  };

  const validate = () => {
    const e: Record<string, string> = {};
    if (
      !weight ||
      Number.isNaN(Number.parseFloat(weight)) ||
      Number.parseFloat(weight) <= 0
    )
      e.weight = "Valid weight required";
    if (
      !height ||
      Number.isNaN(Number.parseFloat(height)) ||
      Number.parseFloat(height) <= 0
    )
      e.height = "Valid height required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async () => {
    if (!validate()) return;
    const now = BigInt(Date.now()) * BigInt(1_000_000);
    const record: HealthRecord = {
      id: crypto.randomUUID(),
      customerId: customer.id,
      distributorId: customer.distributorId,
      recordedAt: now,
      createdBy: currentUser?.id ?? "",
      weight: Number.parseFloat(weight),
      height: Number.parseFloat(height),
      bmi,
      bodyFatPct: Number.parseFloat(bodyFat) || 0,
      visceralFat: Number.parseFloat(visceralFat) || 0,
      bmr: Number.parseFloat(bmr) || 0,
      bodyAge: Number.parseFloat(bodyAge) || 0,
      trunkFat: Number.parseFloat(trunkFat) || 0,
      muscleMass: Number.parseFloat(muscleMass) || 0,
    };
    try {
      await addRecord.mutateAsync(record);
      toast.success("Health record saved");
      resetForm();
      onClose();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to save record");
    }
  };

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
      <DialogContent className="sm:max-w-lg" data-ocid="health_record.dialog">
        <DialogHeader>
          <DialogTitle>Add Health Record</DialogTitle>
        </DialogHeader>

        {/* Live BMI preview */}
        {bmi > 0 && (
          <div
            className={`-mt-1 rounded-md px-3 py-2 text-sm font-medium ${bmiInfo.bg} ${bmiInfo.color} flex items-center justify-between`}
          >
            <span>BMI Preview</span>
            <span className="text-base font-bold">
              {bmi.toFixed(2)} — {bmiInfo.label}
            </span>
          </div>
        )}

        <div className="grid grid-cols-2 gap-4 py-1">
          <div className="space-y-1">
            <Label>Weight (kg) *</Label>
            <Input
              type="number"
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
              placeholder="70"
              data-ocid="health_record.weight_input"
            />
            {errors.weight && (
              <p
                className="text-xs text-destructive"
                data-ocid="health_record.weight_field_error"
              >
                {errors.weight}
              </p>
            )}
          </div>
          <div className="space-y-1">
            <Label>Height (m) *</Label>
            <Input
              type="number"
              value={height}
              onChange={(e) => setHeight(e.target.value)}
              placeholder="1.75"
              step="0.01"
              data-ocid="health_record.height_input"
            />
            {errors.height && (
              <p
                className="text-xs text-destructive"
                data-ocid="health_record.height_field_error"
              >
                {errors.height}
              </p>
            )}
          </div>
          <div className="space-y-1">
            <Label>Body Fat (%)</Label>
            <Input
              type="number"
              value={bodyFat}
              onChange={(e) => setBodyFat(e.target.value)}
              placeholder="20"
              data-ocid="health_record.body_fat_input"
            />
          </div>
          <div className="space-y-1">
            <Label>Visceral Fat (%)</Label>
            <Input
              type="number"
              value={visceralFat}
              onChange={(e) => setVisceralFat(e.target.value)}
              placeholder="8"
              data-ocid="health_record.visceral_fat_input"
            />
          </div>
          <div className="space-y-1">
            <Label>BMR</Label>
            <Input
              type="number"
              value={bmr}
              onChange={(e) => setBmr(e.target.value)}
              placeholder="1800"
              data-ocid="health_record.bmr_input"
            />
          </div>
          <div className="space-y-1">
            <Label>Body Age</Label>
            <Input
              type="number"
              value={bodyAge}
              onChange={(e) => setBodyAge(e.target.value)}
              placeholder="35"
              data-ocid="health_record.body_age_input"
            />
          </div>
          <div className="space-y-1">
            <Label>Trunk Fat (%)</Label>
            <Input
              type="number"
              value={trunkFat}
              onChange={(e) => setTrunkFat(e.target.value)}
              placeholder="18"
              data-ocid="health_record.trunk_fat_input"
            />
          </div>
          <div className="space-y-1">
            <Label>Muscle Mass (%)</Label>
            <Input
              type="number"
              value={muscleMass}
              onChange={(e) => setMuscleMass(e.target.value)}
              placeholder="45"
              data-ocid="health_record.muscle_mass_input"
            />
          </div>
        </div>

        <DialogFooter className="gap-2">
          <Button
            variant="outline"
            onClick={() => {
              resetForm();
              onClose();
            }}
            data-ocid="health_record.cancel_button"
          >
            Cancel
          </Button>
          <Button
            onClick={handleSubmit}
            disabled={addRecord.isPending}
            data-ocid="health_record.save_button"
          >
            {addRecord.isPending ? "Saving…" : "Save Record"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

// ---------------------------------------------------------------------------
// Customer Info Card
// ---------------------------------------------------------------------------
function CustomerInfoCard({
  customer,
  onEdit,
}: {
  customer: Customer;
  onEdit: () => void;
}) {
  const formatDate = (ts: bigint) =>
    new Date(Number(ts) / 1_000_000).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });

  return (
    <div className="card-elevated rounded-xl p-5 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
      <div className="flex items-start gap-4">
        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-primary/15 text-xl font-bold text-primary">
          {customer.name.charAt(0).toUpperCase()}
        </div>
        <div className="min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <h2 className="font-display text-lg font-bold text-foreground truncate">
              {customer.name}
            </h2>
            <Badge
              variant={customer.isActive ? "default" : "secondary"}
              className="text-xs shrink-0"
            >
              {customer.isActive ? "Active" : "Inactive"}
            </Badge>
          </div>
          <div className="mt-2 flex flex-col gap-1 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <Phone className="h-3.5 w-3.5 shrink-0" />
              <span>{customer.phone}</span>
            </div>
            {customer.email && (
              <div className="flex items-center gap-2">
                <Mail className="h-3.5 w-3.5 shrink-0" />
                <span className="truncate">{customer.email}</span>
              </div>
            )}
            <div className="flex items-center gap-2">
              <CalendarDays className="h-3.5 w-3.5 shrink-0" />
              <span>Member since {formatDate(customer.createdAt)}</span>
            </div>
          </div>
        </div>
      </div>
      <Button
        size="sm"
        variant="outline"
        onClick={onEdit}
        className="shrink-0"
        data-ocid="customer_detail.edit_button"
      >
        <User className="mr-1.5 h-3.5 w-3.5" /> Edit Customer
      </Button>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Health Records Table
// ---------------------------------------------------------------------------
function HealthRecordsTable({ records }: { records: HealthRecord[] }) {
  const sorted = [...records].sort(
    (a, b) => Number(b.recordedAt) - Number(a.recordedAt),
  );

  const formatDate = (ts: bigint) =>
    new Date(Number(ts) / 1_000_000).toLocaleDateString();

  const fmtNum = (n: number, dp = 1) =>
    n ? n.toFixed(dp) : <span className="text-muted-foreground/50">—</span>;

  return (
    <div className="overflow-x-auto" data-ocid="health_records.table">
      <table className="w-full text-sm table-alt min-w-[700px]">
        <thead>
          <tr className="bg-muted/60 text-left text-xs font-semibold uppercase tracking-wide text-muted-foreground">
            <th className="px-4 py-3">Date</th>
            <th className="px-4 py-3 text-right">Weight (kg)</th>
            <th className="px-4 py-3 text-right">Height (m)</th>
            <th className="px-4 py-3">BMI</th>
            <th className="px-4 py-3 text-right">Body Fat %</th>
            <th className="px-4 py-3 text-right">Visceral Fat</th>
            <th className="px-4 py-3 text-right">BMR</th>
            <th className="px-4 py-3 text-right">Body Age</th>
            <th className="px-4 py-3 text-right">Trunk Fat %</th>
            <th className="px-4 py-3 text-right">Muscle %</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {sorted.length === 0 ? (
            <tr>
              <td
                colSpan={10}
                className="px-4 py-10 text-center text-muted-foreground"
                data-ocid="health_records.empty_state"
              >
                <Activity className="mx-auto mb-2 h-7 w-7 opacity-30" />
                <p className="font-medium">No health records yet</p>
                <p className="text-xs mt-0.5">
                  Add the first measurement above
                </p>
              </td>
            </tr>
          ) : (
            sorted.map((r, idx) => (
              <tr
                key={r.id}
                className="transition-smooth hover:bg-muted/20"
                data-ocid={`health_records.row.${idx + 1}`}
              >
                <td className="px-4 py-3 text-muted-foreground">
                  {formatDate(r.recordedAt)}
                </td>
                <td className="px-4 py-3 text-right font-mono tabular-nums">
                  {fmtNum(r.weight)}
                </td>
                <td className="px-4 py-3 text-right font-mono tabular-nums">
                  {fmtNum(r.height, 2)}
                </td>
                <td className="px-4 py-3">
                  <BmiBadge bmi={r.bmi} />
                </td>
                <td className="px-4 py-3 text-right font-mono tabular-nums">
                  {fmtNum(r.bodyFatPct)}
                </td>
                <td className="px-4 py-3 text-right font-mono tabular-nums">
                  {fmtNum(r.visceralFat)}
                </td>
                <td className="px-4 py-3 text-right font-mono tabular-nums">
                  {fmtNum(r.bmr, 0)}
                </td>
                <td className="px-4 py-3 text-right font-mono tabular-nums">
                  {fmtNum(r.bodyAge, 0)}
                </td>
                <td className="px-4 py-3 text-right font-mono tabular-nums">
                  {fmtNum(r.trunkFat)}
                </td>
                <td className="px-4 py-3 text-right font-mono tabular-nums">
                  {fmtNum(r.muscleMass)}
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Main Page
// ---------------------------------------------------------------------------
export default function CustomerDetailPage() {
  const navigate = useNavigate();
  const { id } = useParams({ from: "/customers/$id" });
  const { data: customer, isLoading: loadingCustomer } = useCustomer(id);
  const { data: records = [], isLoading: loadingRecords } =
    useHealthRecords(id);

  const [editOpen, setEditOpen] = useState(false);
  const [healthOpen, setHealthOpen] = useState(false);

  if (loadingCustomer) {
    return (
      <AppLayout>
        <div className="flex flex-col gap-5 p-4 md:p-6">
          <Skeleton className="h-8 w-36" />
          <Skeleton className="h-28 w-full rounded-xl" />
          <Skeleton className="h-64 w-full rounded-lg" />
        </div>
      </AppLayout>
    );
  }

  if (!customer) {
    return (
      <AppLayout>
        <div
          className="flex flex-col items-center justify-center gap-4 p-8 text-center"
          data-ocid="customer_detail.error_state"
        >
          <User className="h-12 w-12 text-muted-foreground opacity-40" />
          <p className="font-semibold text-foreground">Customer not found</p>
          <Button
            variant="outline"
            size="sm"
            onClick={() => navigate({ to: "/customers" })}
          >
            <ArrowLeft className="mr-1.5 h-3.5 w-3.5" /> Back to Customers
          </Button>
        </div>
      </AppLayout>
    );
  }

  return (
    <AppLayout>
      <div
        className="flex flex-col gap-6 p-4 md:p-6"
        data-ocid="customer_detail.page"
      >
        {/* Back button */}
        <button
          type="button"
          className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors w-fit"
          onClick={() => navigate({ to: "/customers" })}
          data-ocid="customer_detail.back_link"
        >
          <ArrowLeft className="h-4 w-4" /> Back to Customers
        </button>

        {/* Customer info card */}
        <CustomerInfoCard
          customer={customer}
          onEdit={() => setEditOpen(true)}
        />

        {/* Health Records section */}
        <div className="card-elevated rounded-xl overflow-hidden">
          <div className="flex items-center justify-between border-b border-border bg-muted/40 px-5 py-3.5">
            <div className="flex items-center gap-2">
              <Activity className="h-4 w-4 text-primary" />
              <h3 className="font-display font-semibold text-foreground">
                Health Records
              </h3>
              <Badge variant="secondary" className="text-xs tabular-nums">
                {records.length}
              </Badge>
            </div>
            <Button
              size="sm"
              onClick={() => setHealthOpen(true)}
              data-ocid="health_records.add_button"
            >
              <PlusCircle className="mr-1.5 h-3.5 w-3.5" /> Add Record
            </Button>
          </div>

          {loadingRecords ? (
            <div
              className="p-5 space-y-2"
              data-ocid="health_records.loading_state"
            >
              {Array.from({ length: 3 }).map((_, i) => (
                // biome-ignore lint/suspicious/noArrayIndexKey: skeleton loading rows
                <Skeleton key={i} className="h-10 w-full" />
              ))}
            </div>
          ) : (
            <HealthRecordsTable records={records} />
          )}
        </div>
      </div>

      {/* Modals */}
      {customer && (
        <>
          <EditCustomerModal
            open={editOpen}
            onClose={() => setEditOpen(false)}
            customer={customer}
          />
          <HealthRecordModal
            open={healthOpen}
            onClose={() => setHealthOpen(false)}
            customer={customer}
          />
        </>
      )}
    </AppLayout>
  );
}
