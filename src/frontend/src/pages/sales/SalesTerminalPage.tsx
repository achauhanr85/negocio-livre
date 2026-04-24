import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { useNavigate } from "@tanstack/react-router";
import {
  ArrowLeft,
  ChevronDown,
  Plus,
  Search,
  ShoppingCart,
  Trash2,
  UserPlus,
} from "lucide-react";
import { useCallback, useMemo, useState } from "react";
import { toast } from "sonner";
import { AppLayout } from "../../components/layout/AppLayout";
import {
  useCreateSale,
  useCustomers,
  useProducts,
} from "../../hooks/useQueries";
import { useAppStore } from "../../store/app-store";
import { PaymentStatus, PaymentType } from "../../types";
import type { SaleLineItem, SplitPayment } from "../../types";

// ─── Types ───────────────────────────────────────────────────────────────────
interface LineItemRow {
  id: string;
  productId: string;
  quantity: number;
  unitPrice: number;
  discount: number;
}

// ─── Helpers ─────────────────────────────────────────────────────────────────
function lineTotal(row: LineItemRow): number {
  return row.quantity * row.unitPrice * (1 - row.discount / 100);
}

function newRow(): LineItemRow {
  return {
    id: crypto.randomUUID(),
    productId: "",
    quantity: 1,
    unitPrice: 0,
    discount: 0,
  };
}

// ─── Customer Picker ─────────────────────────────────────────────────────────
function CustomerPicker({
  distributorId,
  selected,
  onSelect,
  onAddNew,
}: {
  distributorId: string;
  selected: string;
  onSelect: (id: string) => void;
  onAddNew: () => void;
}) {
  const { data: customers = [], isLoading } = useCustomers(distributorId);
  const [search, setSearch] = useState("");
  const [open, setOpen] = useState(false);

  const filtered = useMemo(
    () =>
      customers.filter(
        (c) =>
          c.name.toLowerCase().includes(search.toLowerCase()) ||
          c.phone.includes(search),
      ),
    [customers, search],
  );

  const selected_customer = customers.find((c) => c.id === selected);

  return (
    <div className="relative">
      <button
        type="button"
        data-ocid="sale.customer_select"
        onClick={() => setOpen((o) => !o)}
        className="flex w-full items-center justify-between rounded-md border border-input bg-background px-3 py-2 text-sm transition-smooth focus:outline-none focus:ring-2 focus:ring-ring"
      >
        <span
          className={
            selected_customer ? "text-foreground" : "text-muted-foreground"
          }
        >
          {isLoading
            ? "Loading customers…"
            : selected_customer
              ? selected_customer.name
              : "Select a customer…"}
        </span>
        <ChevronDown className="h-4 w-4 text-muted-foreground" />
      </button>

      {open && (
        <div className="absolute z-50 mt-1 w-full rounded-md border border-border bg-card shadow-lg">
          <div className="p-2 border-b border-border">
            <div className="relative">
              <Search className="absolute left-2 top-2.5 h-3.5 w-3.5 text-muted-foreground" />
              <Input
                data-ocid="sale.customer_search_input"
                autoFocus
                placeholder="Search name or phone…"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-7 h-8 text-sm"
              />
            </div>
          </div>
          <div className="max-h-52 overflow-y-auto">
            {filtered.length === 0 ? (
              <div className="px-3 py-2 text-sm text-muted-foreground">
                No customers found.
              </div>
            ) : (
              filtered.slice(0, 30).map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => {
                    onSelect(c.id);
                    setOpen(false);
                    setSearch("");
                  }}
                  className="flex w-full flex-col px-3 py-2 text-sm hover:bg-muted transition-smooth"
                >
                  <span className="font-medium text-foreground">{c.name}</span>
                  <span className="text-xs text-muted-foreground">
                    {c.phone}
                  </span>
                </button>
              ))
            )}
          </div>
          <div className="border-t border-border p-2">
            <button
              type="button"
              data-ocid="sale.add_new_customer_button"
              onClick={() => {
                setOpen(false);
                onAddNew();
              }}
              className="flex w-full items-center gap-2 rounded-sm px-2 py-1.5 text-sm text-primary hover:bg-primary/10 transition-smooth"
            >
              <UserPlus className="h-4 w-4" />
              Add New Customer
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── Product Selector ─────────────────────────────────────────────────────────
function ProductSelector({
  distributorId,
  value,
  onChange,
  rowIndex,
}: {
  distributorId: string;
  value: string;
  onChange: (productId: string, unitPrice: number) => void;
  rowIndex: number;
}) {
  const { data: products = [], isLoading } = useProducts(distributorId);
  const [search, setSearch] = useState("");
  const [open, setOpen] = useState(false);

  const filtered = useMemo(
    () =>
      products.filter(
        (p) =>
          p.isActive &&
          (p.name.toLowerCase().includes(search.toLowerCase()) ||
            p.sku.toLowerCase().includes(search.toLowerCase())),
      ),
    [products, search],
  );

  const selected = products.find((p) => p.id === value);

  return (
    <div className="relative">
      <button
        type="button"
        data-ocid={`sale.product_select.${rowIndex + 1}`}
        onClick={() => setOpen((o) => !o)}
        className="flex w-full items-center justify-between rounded-md border border-input bg-background px-2 py-1.5 text-sm transition-smooth hover:border-primary/50"
      >
        <span
          className={
            selected ? "text-foreground truncate" : "text-muted-foreground"
          }
        >
          {isLoading ? "…" : selected ? selected.name : "Select product"}
        </span>
        <ChevronDown className="h-3.5 w-3.5 shrink-0 text-muted-foreground ml-1" />
      </button>
      {open && (
        <div className="absolute z-50 mt-1 w-72 rounded-md border border-border bg-card shadow-lg">
          <div className="p-2 border-b border-border">
            <Input
              autoFocus
              placeholder="Search product…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="h-7 text-xs"
            />
          </div>
          <div className="max-h-44 overflow-y-auto">
            {filtered.slice(0, 20).map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => {
                  onChange(p.id, p.unitCost);
                  setOpen(false);
                  setSearch("");
                }}
                className="flex w-full items-center justify-between px-3 py-2 text-sm hover:bg-muted transition-smooth"
              >
                <div className="text-left">
                  <div className="font-medium text-foreground truncate max-w-40">
                    {p.name}
                  </div>
                  <div className="text-xs text-muted-foreground">{p.sku}</div>
                </div>
                <span className="text-xs font-mono text-foreground ml-2">
                  ${p.unitCost.toFixed(2)}
                </span>
              </button>
            ))}
            {filtered.length === 0 && (
              <div className="px-3 py-2 text-sm text-muted-foreground">
                No products found.
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────
export default function SalesTerminalPage() {
  const navigate = useNavigate();
  const { currentUser, currentDistributorId } = useAppStore();
  const distributorId = currentDistributorId ?? "";

  const [customerId, setCustomerId] = useState("");
  const [rows, setRows] = useState<LineItemRow[]>([newRow()]);
  const [overallDiscount, setOverallDiscount] = useState(0);
  const [paymentType, setPaymentType] = useState<PaymentType>(PaymentType.Cash);
  const [splitCash, setSplitCash] = useState(0);
  const [splitCredit, setSplitCredit] = useState(0);
  const [splitBank, setSplitBank] = useState(0);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const createSale = useCreateSale();

  // ── Calculated values ──────────────────────────────────────────────────────
  const subtotal = useMemo(
    () => rows.reduce((sum, r) => sum + lineTotal(r), 0),
    [rows],
  );
  const total = useMemo(
    () => subtotal * (1 - overallDiscount / 100),
    [subtotal, overallDiscount],
  );
  const splitTotal = useMemo(
    () => splitCash + splitCredit + splitBank,
    [splitCash, splitCredit, splitBank],
  );

  // ── Row mutations ──────────────────────────────────────────────────────────
  const addRow = useCallback(() => setRows((rs) => [...rs, newRow()]), []);
  const removeRow = useCallback(
    (id: string) => setRows((rs) => rs.filter((r) => r.id !== id)),
    [],
  );
  const updateRow = useCallback(
    <K extends keyof LineItemRow>(id: string, key: K, val: LineItemRow[K]) => {
      setRows((rs) => rs.map((r) => (r.id === id ? { ...r, [key]: val } : r)));
    },
    [],
  );

  // ── Validation ─────────────────────────────────────────────────────────────
  function validate(): boolean {
    const e: Record<string, string> = {};
    if (!customerId) e.customer = "Please select a customer.";
    if (rows.length === 0) e.items = "Add at least one line item.";
    rows.forEach((r, i) => {
      if (!r.productId) e[`row_product_${i}`] = "Select a product.";
      if (r.quantity <= 0) e[`row_qty_${i}`] = "Qty must be > 0.";
      if (r.unitPrice <= 0) e[`row_price_${i}`] = "Unit price must be > 0.";
    });
    if (paymentType === PaymentType.Split) {
      if (Math.abs(splitTotal - total) > 0.01) {
        e.split = `Split amounts must sum to total ($${total.toFixed(2)}). Currently: $${splitTotal.toFixed(2)}.`;
      }
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  // ── Submit ─────────────────────────────────────────────────────────────────
  async function handleSubmit() {
    if (!validate()) return;

    const lineItems: SaleLineItem[] = rows.map((r) => ({
      productId: r.productId,
      quantity: BigInt(r.quantity),
      unitPrice: r.unitPrice,
      discount: r.discount,
      lineTotal: lineTotal(r),
    }));

    const splitDetails: SplitPayment | undefined =
      paymentType === PaymentType.Split
        ? {
            cashAmount: splitCash,
            creditAmount: splitCredit,
            bankAmount: splitBank,
          }
        : undefined;

    const now = BigInt(Date.now()) * BigInt(1_000_000);

    try {
      await createSale.mutateAsync({
        id: crypto.randomUUID(),
        customerId,
        staffUserId: currentUser?.id ?? "",
        distributorId,
        lineItems,
        subtotal,
        discount: overallDiscount,
        total,
        paymentType,
        paymentStatus:
          paymentType === PaymentType.Credit
            ? PaymentStatus.Pending
            : PaymentStatus.Paid,
        splitDetails,
        createdBy: currentUser?.id ?? "",
        updatedBy: currentUser?.id ?? "",
        createdAt: now,
        updatedAt: now,
      });
      toast.success("Sale completed successfully!");
      navigate({ to: "/sales" });
    } catch (err) {
      toast.error(
        `Failed to create sale: ${err instanceof Error ? err.message : "Unknown error"}`,
      );
    }
  }

  return (
    <AppLayout>
      <div className="mx-auto max-w-4xl px-4 py-6 space-y-6">
        {/* Header */}
        <div className="flex items-center gap-3">
          <Button
            variant="ghost"
            size="sm"
            data-ocid="sale.back_link"
            onClick={() => navigate({ to: "/sales" })}
            className="gap-1.5 text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" />
            Sales History
          </Button>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10">
            <ShoppingCart className="h-5 w-5 text-primary" />
          </div>
          <h1 className="text-2xl font-display font-bold text-foreground">
            New Sale
          </h1>
        </div>

        {/* Step 1: Customer */}
        <div className="card-elevated rounded-lg p-4 space-y-3">
          <h2 className="text-sm font-semibold text-foreground uppercase tracking-wide">
            Step 1 — Customer
          </h2>
          <div className="space-y-1">
            <Label htmlFor="customer">Customer</Label>
            <CustomerPicker
              distributorId={distributorId}
              selected={customerId}
              onSelect={setCustomerId}
              onAddNew={() => navigate({ to: "/customers" })}
            />
            {errors.customer && (
              <p
                data-ocid="sale.customer.field_error"
                className="text-xs text-destructive mt-1"
              >
                {errors.customer}
              </p>
            )}
          </div>
        </div>

        {/* Step 2: Line Items */}
        <div className="card-elevated rounded-lg p-4 space-y-3">
          <h2 className="text-sm font-semibold text-foreground uppercase tracking-wide">
            Step 2 — Line Items
          </h2>
          {errors.items && (
            <p
              data-ocid="sale.items.field_error"
              className="text-xs text-destructive"
            >
              {errors.items}
            </p>
          )}

          {/* Desktop table header */}
          <div className="hidden md:grid md:grid-cols-[2fr_1fr_1fr_1fr_1fr_auto] gap-2 text-xs font-semibold text-muted-foreground uppercase tracking-wide px-1">
            <span>Product</span>
            <span>Qty</span>
            <span>Unit Price</span>
            <span>Discount %</span>
            <span>Line Total</span>
            <span />
          </div>

          <div className="space-y-2" data-ocid="sale.items.list">
            {rows.map((row, i) => (
              <div
                key={row.id}
                data-ocid={`sale.item.${i + 1}`}
                className="grid grid-cols-1 md:grid-cols-[2fr_1fr_1fr_1fr_1fr_auto] gap-2 p-3 rounded-md bg-muted/30 border border-border"
              >
                {/* Product */}
                <div>
                  <Label className="text-xs text-muted-foreground md:hidden">
                    Product
                  </Label>
                  <ProductSelector
                    distributorId={distributorId}
                    value={row.productId}
                    rowIndex={i}
                    onChange={(productId, unitPrice) => {
                      updateRow(row.id, "productId", productId);
                      updateRow(row.id, "unitPrice", unitPrice);
                    }}
                  />
                  {errors[`row_product_${i}`] && (
                    <p className="text-xs text-destructive mt-0.5">
                      {errors[`row_product_${i}`]}
                    </p>
                  )}
                </div>

                {/* Qty */}
                <div>
                  <Label className="text-xs text-muted-foreground md:hidden">
                    Qty
                  </Label>
                  <Input
                    data-ocid={`sale.qty_input.${i + 1}`}
                    type="number"
                    min={1}
                    value={row.quantity}
                    onChange={(e) =>
                      updateRow(row.id, "quantity", Number(e.target.value))
                    }
                    className="h-9 text-sm"
                  />
                  {errors[`row_qty_${i}`] && (
                    <p className="text-xs text-destructive mt-0.5">
                      {errors[`row_qty_${i}`]}
                    </p>
                  )}
                </div>

                {/* Unit Price */}
                <div>
                  <Label className="text-xs text-muted-foreground md:hidden">
                    Unit Price
                  </Label>
                  <div className="relative">
                    <span className="absolute left-2.5 top-2 text-xs text-muted-foreground">
                      $
                    </span>
                    <Input
                      data-ocid={`sale.unit_price_input.${i + 1}`}
                      type="number"
                      min={0}
                      step={0.01}
                      value={row.unitPrice}
                      onChange={(e) =>
                        updateRow(row.id, "unitPrice", Number(e.target.value))
                      }
                      className="h-9 pl-6 text-sm"
                    />
                  </div>
                  {errors[`row_price_${i}`] && (
                    <p className="text-xs text-destructive mt-0.5">
                      {errors[`row_price_${i}`]}
                    </p>
                  )}
                </div>

                {/* Discount */}
                <div>
                  <Label className="text-xs text-muted-foreground md:hidden">
                    Discount %
                  </Label>
                  <div className="relative">
                    <Input
                      data-ocid={`sale.discount_input.${i + 1}`}
                      type="number"
                      min={0}
                      max={100}
                      value={row.discount}
                      onChange={(e) =>
                        updateRow(row.id, "discount", Number(e.target.value))
                      }
                      className="h-9 pr-6 text-sm"
                    />
                    <span className="absolute right-2.5 top-2 text-xs text-muted-foreground">
                      %
                    </span>
                  </div>
                </div>

                {/* Line Total */}
                <div className="flex items-center">
                  <div className="md:hidden text-xs text-muted-foreground mr-1">
                    Line Total:
                  </div>
                  <span className="text-sm font-semibold font-mono text-foreground">
                    ${lineTotal(row).toFixed(2)}
                  </span>
                </div>

                {/* Remove */}
                <div className="flex items-center">
                  <Button
                    variant="ghost"
                    size="sm"
                    data-ocid={`sale.remove_item_button.${i + 1}`}
                    onClick={() => removeRow(row.id)}
                    disabled={rows.length === 1}
                    className="h-9 w-9 p-0 text-destructive hover:bg-destructive/10"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>

          <Button
            variant="outline"
            size="sm"
            data-ocid="sale.add_item_button"
            onClick={addRow}
            className="gap-1.5"
          >
            <Plus className="h-4 w-4" />
            Add Item
          </Button>
        </div>

        {/* Summary + Payment */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Summary */}
          <div className="card-elevated rounded-lg p-4 space-y-3">
            <h2 className="text-sm font-semibold text-foreground uppercase tracking-wide">
              Summary
            </h2>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Subtotal</span>
                <span className="font-mono font-medium">
                  ${subtotal.toFixed(2)}
                </span>
              </div>
              <div className="flex items-center justify-between gap-3">
                <Label
                  htmlFor="overall-discount"
                  className="text-muted-foreground shrink-0"
                >
                  Overall Discount %
                </Label>
                <div className="relative w-24">
                  <Input
                    id="overall-discount"
                    data-ocid="sale.overall_discount_input"
                    type="number"
                    min={0}
                    max={100}
                    value={overallDiscount}
                    onChange={(e) => setOverallDiscount(Number(e.target.value))}
                    className="h-7 pr-6 text-sm text-right"
                  />
                  <span className="absolute right-2 top-1 text-xs text-muted-foreground">
                    %
                  </span>
                </div>
              </div>
              <div className="flex justify-between border-t border-border pt-2">
                <span className="font-semibold text-foreground">Total</span>
                <span className="font-mono font-bold text-lg text-primary">
                  ${total.toFixed(2)}
                </span>
              </div>
            </div>
          </div>

          {/* Payment */}
          <div className="card-elevated rounded-lg p-4 space-y-3">
            <h2 className="text-sm font-semibold text-foreground uppercase tracking-wide">
              Payment
            </h2>
            <div>
              <Label className="text-xs text-muted-foreground mb-2 block">
                Payment Type
              </Label>
              <div className="grid grid-cols-2 gap-2">
                {[
                  PaymentType.Cash,
                  PaymentType.Credit,
                  PaymentType.Bank,
                  PaymentType.Split,
                ].map((pt) => (
                  <button
                    key={pt}
                    type="button"
                    data-ocid={`sale.payment_type_${pt.toLowerCase()}`}
                    onClick={() => setPaymentType(pt)}
                    className={`rounded-md border px-3 py-2 text-sm font-medium transition-smooth ${
                      paymentType === pt
                        ? "border-primary bg-primary/10 text-primary"
                        : "border-border bg-background text-foreground hover:bg-muted"
                    }`}
                  >
                    {pt}
                  </button>
                ))}
              </div>
            </div>

            {paymentType === PaymentType.Split && (
              <div
                className="space-y-2 pt-1"
                data-ocid="sale.split_payment_section"
              >
                <p className="text-xs text-muted-foreground">
                  Must sum to{" "}
                  <span className="font-mono font-semibold text-foreground">
                    ${total.toFixed(2)}
                  </span>{" "}
                  (current:{" "}
                  <span
                    className={`font-mono font-semibold ${Math.abs(splitTotal - total) > 0.01 ? "text-destructive" : "text-foreground"}`}
                  >
                    ${splitTotal.toFixed(2)}
                  </span>
                  )
                </p>
                {[
                  {
                    label: "Cash",
                    val: splitCash,
                    set: setSplitCash,
                    id: "sale.split_cash_input",
                  },
                  {
                    label: "Credit",
                    val: splitCredit,
                    set: setSplitCredit,
                    id: "sale.split_credit_input",
                  },
                  {
                    label: "Bank",
                    val: splitBank,
                    set: setSplitBank,
                    id: "sale.split_bank_input",
                  },
                ].map(({ label, val, set, id }) => (
                  <div key={label} className="flex items-center gap-2">
                    <Label className="w-14 shrink-0 text-xs">{label}</Label>
                    <div className="relative flex-1">
                      <span className="absolute left-2 top-1.5 text-xs text-muted-foreground">
                        $
                      </span>
                      <Input
                        data-ocid={id}
                        type="number"
                        min={0}
                        step={0.01}
                        value={val}
                        onChange={(e) => set(Number(e.target.value))}
                        className="h-7 pl-5 text-sm"
                      />
                    </div>
                  </div>
                ))}
                {errors.split && (
                  <p
                    data-ocid="sale.split.field_error"
                    className="text-xs text-destructive"
                  >
                    {errors.split}
                  </p>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Complete Sale */}
        <div className="flex justify-end gap-3 pb-8">
          <Button
            variant="outline"
            data-ocid="sale.cancel_button"
            onClick={() => navigate({ to: "/sales" })}
          >
            Cancel
          </Button>
          <Button
            data-ocid="sale.submit_button"
            disabled={createSale.isPending}
            onClick={handleSubmit}
            className="gap-2 px-6"
          >
            {createSale.isPending ? (
              <>
                <div className="h-4 w-4 animate-spin rounded-full border-2 border-primary-foreground border-t-transparent" />
                Processing…
              </>
            ) : (
              <>
                <ShoppingCart className="h-4 w-4" />
                Complete Sale
              </>
            )}
          </Button>
        </div>
      </div>
    </AppLayout>
  );
}
