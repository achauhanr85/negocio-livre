import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { useNavigate } from "@tanstack/react-router";
import {
  ArrowUpDown,
  CheckCircle,
  Download,
  FileText,
  Plus,
  Printer,
  RefreshCw,
  Search,
} from "lucide-react";
import { useMemo, useRef, useState } from "react";
import { toast } from "sonner";
import { AppLayout } from "../../components/layout/AppLayout";
import {
  useCustomers,
  useProducts,
  useSales,
  useUpdatePaymentStatus,
  useUsers,
} from "../../hooks/useQueries";
import { useAppStore } from "../../store/app-store";
import { PaymentStatus, PaymentType, UserRole } from "../../types";
import type { Customer, Product, Sale, User } from "../../types";

// ─── Status Badge ─────────────────────────────────────────────────────────────
const STATUS_COLORS: Record<string, string> = {
  [PaymentStatus.Paid]: "bg-green-100 text-green-800 border-green-200",
  [PaymentStatus.Pending]: "bg-yellow-100 text-yellow-800 border-yellow-200",
  [PaymentStatus.PartiallyPaid]: "bg-blue-100 text-blue-800 border-blue-200",
};

function PaymentStatusBadge({ status }: { status: PaymentStatus }) {
  return (
    <Badge
      variant="outline"
      className={STATUS_COLORS[status] ?? "bg-muted text-muted-foreground"}
    >
      {status}
    </Badge>
  );
}

// ─── PDF Print Invoice ────────────────────────────────────────────────────────
function printInvoice(
  sale: Sale,
  customer: Customer | undefined,
  products: Product[],
  distributor: string,
  staff: string,
) {
  const productMap = new Map(products.map((p) => [p.id, p]));
  const dateStr = new Date(Number(sale.createdAt) / 1_000_000).toLocaleString();

  const rows = sale.lineItems
    .map((item) => {
      const p = productMap.get(item.productId);
      return `
      <tr>
        <td>${p?.sku ?? "—"}</td>
        <td>${p?.name ?? item.productId}</td>
        <td class="num">${item.quantity}</td>
        <td class="num">$${item.unitPrice.toFixed(2)}</td>
        <td class="num">${item.discount}%</td>
        <td class="num">$${item.lineTotal.toFixed(2)}</td>
      </tr>`;
    })
    .join("");

  const splitRows =
    sale.paymentType === PaymentType.Split && sale.splitDetails
      ? `
      <tr><td colspan="2">Cash Amount</td><td class="num" colspan="4">$${sale.splitDetails.cashAmount.toFixed(2)}</td></tr>
      <tr><td colspan="2">Credit Amount</td><td class="num" colspan="4">$${sale.splitDetails.creditAmount.toFixed(2)}</td></tr>
      <tr><td colspan="2">Bank Amount</td><td class="num" colspan="4">$${sale.splitDetails.bankAmount.toFixed(2)}</td></tr>`
      : "";

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>Invoice — ${sale.id}</title>
  <style>
    body { font-family: Arial, sans-serif; font-size: 13px; color: #111; margin: 0; padding: 32px; }
    .header { display: flex; justify-content: space-between; align-items: flex-start; border-bottom: 2px solid #111; padding-bottom: 12px; margin-bottom: 20px; }
    .company { font-size: 22px; font-weight: 800; letter-spacing: -0.5px; }
    .meta { font-size: 12px; color: #555; }
    .section-title { font-weight: 700; font-size: 11px; text-transform: uppercase; letter-spacing: 0.05em; color: #555; margin-bottom: 6px; margin-top: 18px; }
    .customer-block { background: #f5f5f5; border-radius: 6px; padding: 10px 14px; margin-bottom: 18px; }
    table { width: 100%; border-collapse: collapse; margin-top: 8px; }
    th { text-align: left; font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.04em; color: #555; border-bottom: 1px solid #ddd; padding: 6px 8px; }
    td { padding: 7px 8px; border-bottom: 1px solid #eee; }
    .num { text-align: right; font-family: monospace; }
    .totals { margin-top: 12px; text-align: right; }
    .totals td { border: none; padding: 3px 8px; }
    .total-row td { font-weight: 700; font-size: 15px; border-top: 2px solid #111; padding-top: 8px; }
    .footer { margin-top: 40px; text-align: center; font-size: 12px; color: #888; border-top: 1px solid #eee; padding-top: 14px; }
    .payment-badge { display: inline-block; padding: 3px 10px; border-radius: 100px; font-size: 11px; font-weight: 700; }
    .paid { background: #d1fae5; color: #065f46; }
    .pending { background: #fef3c7; color: #92400e; }
    .partial { background: #dbeafe; color: #1e40af; }
    @media print { body { padding: 16px; } }
  </style>
</head>
<body>
  <div class="header">
    <div>
      <div class="company">Negocio Livre</div>
      <div class="meta">${distributor}</div>
    </div>
    <div style="text-align:right">
      <div style="font-size:12px;color:#555">Invoice #${sale.id.slice(0, 8).toUpperCase()}</div>
      <div style="font-size:12px;color:#555">${dateStr}</div>
    </div>
  </div>

  <div class="section-title">Customer</div>
  <div class="customer-block">
    <strong>${customer?.name ?? "—"}</strong><br/>
    <span style="color:#555">${customer?.phone ?? ""}</span>
    ${customer?.email ? `<br/><span style="color:#555">${customer.email}</span>` : ""}
  </div>

  <div class="section-title">Items</div>
  <table>
    <thead>
      <tr>
        <th>SKU</th><th>Product</th><th class="num">Qty</th>
        <th class="num">Unit Price</th><th class="num">Discount</th><th class="num">Line Total</th>
      </tr>
    </thead>
    <tbody>${rows}</tbody>
  </table>

  <table class="totals">
    <tr><td>Subtotal</td><td class="num">$${sale.subtotal.toFixed(2)}</td></tr>
    ${sale.discount > 0 ? `<tr><td>Discount (${sale.discount}%)</td><td class="num">-$${((sale.subtotal * sale.discount) / 100).toFixed(2)}</td></tr>` : ""}
    <tr class="total-row"><td><strong>Total</strong></td><td class="num"><strong>$${sale.total.toFixed(2)}</strong></td></tr>
  </table>

  <div class="section-title" style="margin-top:20px">Payment</div>
  <table>
    <tr>
      <td colspan="2">Payment Mode</td>
      <td class="num" colspan="4"><strong>${sale.paymentType}</strong></td>
    </tr>
    ${splitRows}
    <tr>
      <td colspan="2">Payment Status</td>
      <td class="num" colspan="4">
        <span class="payment-badge ${sale.paymentStatus === PaymentStatus.Paid ? "paid" : sale.paymentStatus === PaymentStatus.Pending ? "pending" : "partial"}">
          ${sale.paymentStatus}
        </span>
      </td>
    </tr>
    <tr>
      <td colspan="2">Staff</td>
      <td class="num" colspan="4">${staff}</td>
    </tr>
  </table>

  <div class="footer">Thank you for your business!</div>
</body>
</html>`;

  const win = window.open("", "_blank");
  if (!win) {
    toast.error("Pop-up blocked. Allow pop-ups to print invoices.");
    return;
  }
  win.document.write(html);
  win.document.close();
  win.focus();
  setTimeout(() => win.print(), 400);
}

// ─── CSV Export ───────────────────────────────────────────────────────────────
function exportCsv(sales: Sale[], customers: Customer[], products: Product[]) {
  const customerMap = new Map(customers.map((c) => [c.id, c]));
  const _productMap = new Map(products.map((p) => [p.id, p]));
  const header = [
    "Date",
    "Sale ID",
    "Customer",
    "Phone",
    "Staff ID",
    "Subtotal",
    "Discount%",
    "Total",
    "Payment Type",
    "Payment Status",
  ];
  const rows = sales.map((s) => {
    const c = customerMap.get(s.customerId);
    const date = new Date(Number(s.createdAt) / 1_000_000).toLocaleDateString();
    return [
      date,
      s.id.slice(0, 8),
      c?.name ?? "—",
      c?.phone ?? "—",
      s.staffUserId.slice(0, 8),
      s.subtotal.toFixed(2),
      s.discount,
      s.total.toFixed(2),
      s.paymentType,
      s.paymentStatus,
    ];
  });
  const csv = [header, ...rows]
    .map((r) =>
      r
        .map(String)
        .map((v) => `"${v.replace(/"/g, '""')}"`)
        .join(","),
    )
    .join("\n");
  const blob = new Blob([csv], { type: "text/csv" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `sales_${new Date().toISOString().slice(0, 10)}.csv`;
  a.click();
  URL.revokeObjectURL(url);
}

// ─── Status Update Modal ──────────────────────────────────────────────────────
function StatusUpdateRow({
  sale,
  distributorId,
  updatedBy,
}: {
  sale: Sale;
  distributorId: string;
  updatedBy: string;
}) {
  const [status, setStatus] = useState<PaymentStatus>(sale.paymentStatus);
  const updateStatus = useUpdatePaymentStatus();

  async function handleUpdate() {
    try {
      await updateStatus.mutateAsync({
        saleId: sale.id,
        status,
        updatedBy,
        distributorId,
      });
      toast.success("Payment status updated.");
    } catch (err) {
      toast.error(
        `Update failed: ${err instanceof Error ? err.message : "Unknown error"}`,
      );
    }
  }

  return (
    <div
      className="flex items-center gap-2"
      data-ocid={`sale.update_status_row.${sale.id.slice(0, 8)}`}
    >
      <Select
        value={status}
        onValueChange={(v) => setStatus(v as PaymentStatus)}
      >
        <SelectTrigger
          data-ocid="sale.status_select"
          className="h-7 w-36 text-xs"
        >
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value={PaymentStatus.Pending}>Pending</SelectItem>
          <SelectItem value={PaymentStatus.Paid}>Paid</SelectItem>
          <SelectItem value={PaymentStatus.PartiallyPaid}>
            Partially Paid
          </SelectItem>
        </SelectContent>
      </Select>
      <Button
        size="sm"
        variant="outline"
        data-ocid="sale.update_status_button"
        onClick={handleUpdate}
        disabled={updateStatus.isPending || status === sale.paymentStatus}
        className="h-7 px-2 text-xs gap-1"
      >
        {updateStatus.isPending ? (
          <RefreshCw className="h-3 w-3 animate-spin" />
        ) : (
          <CheckCircle className="h-3 w-3" />
        )}
        Update
      </Button>
    </div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────
export default function SalesHistoryPage() {
  const navigate = useNavigate();
  const { currentUser, currentDistributorId } = useAppStore();
  const distributorId = currentDistributorId ?? "";

  const {
    data: sales = [],
    isLoading,
    isError,
    refetch,
  } = useSales(distributorId);
  const { data: customers = [] } = useCustomers(distributorId);
  const { data: products = [] } = useProducts(distributorId);
  const { data: users = [] } = useUsers(distributorId);

  // ── Filters ────────────────────────────────────────────────────────────────
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");

  const canUpdateStatus =
    currentUser?.role === UserRole.SuperAdmin ||
    currentUser?.role === UserRole.ProfileManager;

  const customerMap = useMemo(
    () => new Map(customers.map((c) => [c.id, c])),
    [customers],
  );
  const userMap = useMemo(() => new Map(users.map((u) => [u.id, u])), [users]);

  const filtered = useMemo(() => {
    return sales
      .filter((s) => {
        const customer = customerMap.get(s.customerId);
        const matchSearch =
          !search ||
          customer?.name.toLowerCase().includes(search.toLowerCase()) ||
          s.id.toLowerCase().includes(search.toLowerCase());
        const matchStatus =
          statusFilter === "all" || s.paymentStatus === statusFilter;
        const saleDate = new Date(Number(s.createdAt) / 1_000_000);
        const matchFrom = !dateFrom || saleDate >= new Date(dateFrom);
        const matchTo = !dateTo || saleDate <= new Date(`${dateTo}T23:59:59`);
        return matchSearch && matchStatus && matchFrom && matchTo;
      })
      .sort((a, b) => Number(b.createdAt - a.createdAt));
  }, [sales, search, statusFilter, dateFrom, dateTo, customerMap]);

  // ── Totals summary ─────────────────────────────────────────────────────────
  const totalRevenue = useMemo(
    () => filtered.reduce((sum, s) => sum + s.total, 0),
    [filtered],
  );
  const paidCount = useMemo(
    () => filtered.filter((s) => s.paymentStatus === PaymentStatus.Paid).length,
    [filtered],
  );
  const pendingCount = useMemo(
    () =>
      filtered.filter((s) => s.paymentStatus === PaymentStatus.Pending).length,
    [filtered],
  );

  return (
    <AppLayout>
      <div className="mx-auto max-w-7xl px-4 py-6 space-y-5">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10">
              <FileText className="h-5 w-5 text-primary" />
            </div>
            <h1 className="text-2xl font-display font-bold text-foreground">
              Sales History
            </h1>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              data-ocid="sales.export_csv_button"
              onClick={() => exportCsv(filtered, customers, products)}
              className="gap-1.5"
            >
              <Download className="h-4 w-4" />
              Export CSV
            </Button>
            <Button
              size="sm"
              data-ocid="sales.new_sale_button"
              onClick={() => navigate({ to: "/sales/new" })}
              className="gap-1.5"
            >
              <Plus className="h-4 w-4" />
              New Sale
            </Button>
          </div>
        </div>

        {/* Summary cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          <div className="card-elevated rounded-lg p-3">
            <div className="text-xs text-muted-foreground uppercase tracking-wide">
              Revenue
            </div>
            <div className="text-xl font-bold font-mono text-foreground mt-1">
              ${totalRevenue.toFixed(2)}
            </div>
            <div className="text-xs text-muted-foreground">
              {filtered.length} sale{filtered.length !== 1 ? "s" : ""}
            </div>
          </div>
          <div className="card-elevated rounded-lg p-3">
            <div className="text-xs text-muted-foreground uppercase tracking-wide">
              Paid
            </div>
            <div className="text-xl font-bold text-green-700 mt-1">
              {paidCount}
            </div>
            <div className="text-xs text-muted-foreground">Sales</div>
          </div>
          <div className="card-elevated rounded-lg p-3 col-span-2 sm:col-span-1">
            <div className="text-xs text-muted-foreground uppercase tracking-wide">
              Pending
            </div>
            <div className="text-xl font-bold text-yellow-700 mt-1">
              {pendingCount}
            </div>
            <div className="text-xs text-muted-foreground">Outstanding</div>
          </div>
        </div>

        {/* Filters */}
        <div className="card-elevated rounded-lg p-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <div className="relative col-span-1 sm:col-span-2 lg:col-span-1">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground pointer-events-none" />
              <Input
                data-ocid="sales.search_input"
                placeholder="Search customer or sale ID…"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-9"
              />
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger data-ocid="sales.status_filter">
                <SelectValue placeholder="Payment status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Statuses</SelectItem>
                <SelectItem value={PaymentStatus.Paid}>Paid</SelectItem>
                <SelectItem value={PaymentStatus.Pending}>Pending</SelectItem>
                <SelectItem value={PaymentStatus.PartiallyPaid}>
                  Partially Paid
                </SelectItem>
              </SelectContent>
            </Select>
            <div className="flex items-center gap-2">
              <label
                htmlFor="date-from-input"
                className="text-xs text-muted-foreground shrink-0"
              >
                From
              </label>
              <Input
                id="date-from-input"
                data-ocid="sales.date_from_input"
                type="date"
                value={dateFrom}
                onChange={(e) => setDateFrom(e.target.value)}
                className="text-sm"
              />
            </div>
            <div className="flex items-center gap-2">
              <label
                htmlFor="date-to-input"
                className="text-xs text-muted-foreground shrink-0"
              >
                To
              </label>
              <Input
                id="date-to-input"
                data-ocid="sales.date_to_input"
                type="date"
                value={dateTo}
                onChange={(e) => setDateTo(e.target.value)}
                className="text-sm"
              />
            </div>
          </div>
        </div>

        {/* Table */}
        <div className="card-elevated rounded-lg overflow-hidden">
          {isLoading ? (
            <div className="p-4 space-y-3" data-ocid="sales.loading_state">
              {Array.from({ length: 6 }).map((_, i) => (
                // biome-ignore lint/suspicious/noArrayIndexKey: skeleton loading rows
                <Skeleton key={i} className="h-11 w-full rounded-md" />
              ))}
            </div>
          ) : isError ? (
            <div
              className="flex flex-col items-center justify-center gap-3 py-16"
              data-ocid="sales.error_state"
            >
              <p className="text-sm text-destructive">
                Failed to load sales data.
              </p>
              <Button
                variant="outline"
                size="sm"
                onClick={() => refetch()}
                className="gap-1.5"
              >
                <RefreshCw className="h-4 w-4" />
                Retry
              </Button>
            </div>
          ) : filtered.length === 0 ? (
            <div
              className="flex flex-col items-center justify-center gap-3 py-16 text-center"
              data-ocid="sales.empty_state"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-muted">
                <FileText className="h-6 w-6 text-muted-foreground" />
              </div>
              <div>
                <p className="font-medium text-foreground">No sales found</p>
                <p className="text-sm text-muted-foreground">
                  Adjust your filters or create a new sale.
                </p>
              </div>
              <Button
                size="sm"
                data-ocid="sales.empty_state.new_sale_button"
                onClick={() => navigate({ to: "/sales/new" })}
                className="gap-1.5"
              >
                <Plus className="h-4 w-4" />
                New Sale
              </Button>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full table-alt">
                <thead>
                  <tr className="bg-muted/60 border-b border-border">
                    {[
                      "Date",
                      "Customer",
                      "Staff",
                      "Total",
                      "Payment Type",
                      "Status",
                      "Actions",
                    ].map((h) => (
                      <th
                        key={h}
                        className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wide whitespace-nowrap"
                      >
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((sale, idx) => {
                    const customer = customerMap.get(sale.customerId);
                    const staff = userMap.get(sale.staffUserId);
                    const date = new Date(Number(sale.createdAt) / 1_000_000);
                    return (
                      <tr
                        key={sale.id}
                        data-ocid={`sales.item.${idx + 1}`}
                        className="border-b border-border hover:bg-muted/30 transition-smooth"
                      >
                        <td className="px-4 py-3 text-sm text-foreground whitespace-nowrap">
                          <div>{date.toLocaleDateString()}</div>
                          <div className="text-xs text-muted-foreground">
                            {date.toLocaleTimeString([], {
                              hour: "2-digit",
                              minute: "2-digit",
                            })}
                          </div>
                        </td>
                        <td className="px-4 py-3 text-sm">
                          <div className="font-medium text-foreground truncate max-w-36">
                            {customer?.name ?? "—"}
                          </div>
                          <div className="text-xs text-muted-foreground">
                            {customer?.phone ?? ""}
                          </div>
                        </td>
                        <td className="px-4 py-3 text-sm text-muted-foreground">
                          <span className="truncate max-w-28 block">
                            {staff?.name ?? sale.staffUserId.slice(0, 8)}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-sm font-mono font-semibold text-foreground whitespace-nowrap">
                          ${sale.total.toFixed(2)}
                        </td>
                        <td className="px-4 py-3 text-sm">
                          <Badge variant="outline" className="text-xs">
                            {sale.paymentType}
                          </Badge>
                        </td>
                        <td className="px-4 py-3">
                          <PaymentStatusBadge status={sale.paymentStatus} />
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex flex-col gap-2 min-w-[280px]">
                            {canUpdateStatus && (
                              <StatusUpdateRow
                                sale={sale}
                                distributorId={distributorId}
                                updatedBy={currentUser?.id ?? ""}
                              />
                            )}
                            <Button
                              size="sm"
                              variant="ghost"
                              data-ocid={`sales.download_invoice_button.${idx + 1}`}
                              onClick={() =>
                                printInvoice(
                                  sale,
                                  customer,
                                  products,
                                  currentDistributorId ?? "Distributor",
                                  staff?.name ?? sale.staffUserId,
                                )
                              }
                              className="h-7 gap-1.5 text-xs justify-start"
                            >
                              <Printer className="h-3.5 w-3.5" />
                              Download Invoice
                            </Button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </AppLayout>
  );
}
