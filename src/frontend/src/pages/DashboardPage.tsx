import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Activity,
  ArrowRightLeft,
  DollarSign,
  Package,
  ShoppingCart,
  Users,
} from "lucide-react";
import {
  useCustomers,
  useProducts,
  useSales,
  useStockTransfers,
  useUsers,
} from "../hooks/useQueries";
import { useAppStore } from "../store/app-store";
import { PaymentStatus } from "../types";

function StatCard({
  label,
  value,
  icon: Icon,
  loading,
}: {
  label: string;
  value: number | string;
  icon: React.ComponentType<{ className?: string }>;
  loading?: boolean;
}) {
  return (
    <div
      className="card-elevated rounded-xl p-5"
      data-ocid="dashboard.stat.card"
    >
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
            {label}
          </p>
          {loading ? (
            <Skeleton className="mt-2 h-7 w-20" />
          ) : (
            <p className="mt-1 text-2xl font-bold font-display text-foreground">
              {value}
            </p>
          )}
        </div>
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
          <Icon className="h-5 w-5 text-primary" />
        </div>
      </div>
    </div>
  );
}

function paymentStatusBadge(status: PaymentStatus) {
  const map: Record<PaymentStatus, { label: string; cls: string }> = {
    [PaymentStatus.Paid]: {
      label: "Paid",
      cls: "bg-green-100 text-green-800 border-green-200",
    },
    [PaymentStatus.Pending]: {
      label: "Pending",
      cls: "bg-yellow-100 text-yellow-800 border-yellow-200",
    },
    [PaymentStatus.PartiallyPaid]: {
      label: "Partial",
      cls: "bg-blue-100 text-blue-800 border-blue-200",
    },
  };
  const m = map[status] ?? { label: status, cls: "" };
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2 py-0.5 text-xs font-medium ${m.cls}`}
    >
      {m.label}
    </span>
  );
}

export default function DashboardPage() {
  const { currentDistributorId } = useAppStore();

  const { data: products = [], isLoading: loadingProducts } =
    useProducts(currentDistributorId);
  const { data: sales = [], isLoading: loadingSales } =
    useSales(currentDistributorId);
  const { data: customers = [], isLoading: loadingCustomers } =
    useCustomers(currentDistributorId);
  const { data: users = [], isLoading: loadingUsers } =
    useUsers(currentDistributorId);
  const { data: transfers = [], isLoading: loadingTransfers } =
    useStockTransfers(currentDistributorId);

  const recentSales = [...sales]
    .sort((a, b) => Number(b.createdAt) - Number(a.createdAt))
    .slice(0, 5);

  const recentTransfers = [...transfers]
    .sort((a, b) => Number(b.createdAt) - Number(a.createdAt))
    .slice(0, 5);

  const totalRevenue = sales.reduce((acc, s) => acc + s.total, 0);

  // Lookup maps for display
  const customersById = Object.fromEntries(customers.map((c) => [c.id, c]));
  const usersById = Object.fromEntries(users.map((u) => [u.id, u]));

  const statsLoading =
    loadingProducts || loadingSales || loadingCustomers || loadingUsers;

  return (
    <div className="space-y-6" data-ocid="dashboard.page">
      {/* Page Header */}
      <div>
        <h1 className="font-display text-xl font-bold text-foreground">
          Dashboard Overview
        </h1>
        <p className="mt-0.5 text-sm text-muted-foreground">
          Welcome back — here's what's happening today.
        </p>
      </div>

      {/* Stat Cards */}
      <div
        className="grid grid-cols-2 gap-4 lg:grid-cols-4"
        data-ocid="dashboard.stats.section"
      >
        <StatCard
          label="Total Products"
          value={products.length}
          icon={Package}
          loading={statsLoading}
        />
        <StatCard
          label="Total Revenue"
          value={`$${totalRevenue.toFixed(2)}`}
          icon={DollarSign}
          loading={statsLoading}
        />
        <StatCard
          label="Active Customers"
          value={customers.filter((c) => c.isActive).length}
          icon={Users}
          loading={statsLoading}
        />
        <StatCard
          label="Staff Members"
          value={users.filter((u) => u.isActive).length}
          icon={Activity}
          loading={statsLoading}
        />
      </div>

      {/* Recent Sales */}
      <div
        className="card-elevated overflow-hidden rounded-xl"
        data-ocid="dashboard.recent-sales.section"
      >
        <div className="flex items-center gap-2 border-b border-border px-5 py-3">
          <ShoppingCart className="h-4 w-4 text-primary" />
          <h2 className="font-display text-sm font-semibold text-foreground">
            Recent Sales
          </h2>
          <Badge variant="secondary" className="ml-auto text-xs">
            Last 5
          </Badge>
        </div>
        {loadingSales ? (
          <div className="space-y-2 p-5">
            {["sk-s1", "sk-s2", "sk-s3", "sk-s4", "sk-s5"].map((k) => (
              <Skeleton key={k} className="h-9 w-full" />
            ))}
          </div>
        ) : recentSales.length === 0 ? (
          <div
            className="py-10 text-center text-sm text-muted-foreground"
            data-ocid="dashboard.recent-sales.empty_state"
          >
            No sales recorded yet.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm table-alt">
              <thead>
                <tr className="border-b border-border bg-muted/30 text-left text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                  <th className="px-5 py-3">Date</th>
                  <th className="px-5 py-3">Customer</th>
                  <th className="px-5 py-3 text-right">Total</th>
                  <th className="px-5 py-3">Payment</th>
                  <th className="px-5 py-3">Method</th>
                </tr>
              </thead>
              <tbody>
                {recentSales.map((sale, i) => (
                  <tr
                    key={sale.id}
                    className="border-b border-border/50 hover:bg-muted/20 transition-colors"
                    data-ocid={`dashboard.sale.item.${i + 1}`}
                  >
                    <td className="px-5 py-3 text-muted-foreground">
                      {new Date(
                        Number(sale.createdAt) / 1_000_000,
                      ).toLocaleDateString()}
                    </td>
                    <td className="px-5 py-3 font-medium text-foreground truncate max-w-[120px]">
                      {customersById[sale.customerId]?.name ??
                        sale.customerId.slice(0, 8)}
                    </td>
                    <td className="px-5 py-3 text-right font-mono font-semibold text-foreground">
                      ${sale.total.toFixed(2)}
                    </td>
                    <td className="px-5 py-3">
                      {paymentStatusBadge(sale.paymentStatus)}
                    </td>
                    <td className="px-5 py-3 text-muted-foreground capitalize">
                      {sale.paymentType}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Recent Stock Issues */}
      <div
        className="card-elevated overflow-hidden rounded-xl"
        data-ocid="dashboard.recent-transfers.section"
      >
        <div className="flex items-center gap-2 border-b border-border px-5 py-3">
          <ArrowRightLeft className="h-4 w-4 text-primary" />
          <h2 className="font-display text-sm font-semibold text-foreground">
            Recent Stock Issues
          </h2>
          <Badge variant="secondary" className="ml-auto text-xs">
            Last 5
          </Badge>
        </div>
        {loadingTransfers ? (
          <div className="space-y-2 p-5">
            {["sk-t1", "sk-t2", "sk-t3", "sk-t4", "sk-t5"].map((k) => (
              <Skeleton key={k} className="h-9 w-full" />
            ))}
          </div>
        ) : recentTransfers.length === 0 ? (
          <div
            className="py-10 text-center text-sm text-muted-foreground"
            data-ocid="dashboard.recent-transfers.empty_state"
          >
            No stock transfers recorded yet.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm table-alt">
              <thead>
                <tr className="border-b border-border bg-muted/30 text-left text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                  <th className="px-5 py-3">Date</th>
                  <th className="px-5 py-3">Staff</th>
                  <th className="px-5 py-3">Items</th>
                  <th className="px-5 py-3">Note</th>
                  <th className="px-5 py-3">By</th>
                </tr>
              </thead>
              <tbody>
                {recentTransfers.map((t, i) => (
                  <tr
                    key={t.id}
                    className="border-b border-border/50 hover:bg-muted/20 transition-colors"
                    data-ocid={`dashboard.transfer.item.${i + 1}`}
                  >
                    <td className="px-5 py-3 text-muted-foreground">
                      {new Date(
                        Number(t.createdAt) / 1_000_000,
                      ).toLocaleDateString()}
                    </td>
                    <td className="px-5 py-3 font-medium text-foreground">
                      {usersById[t.toStaffUserId]?.name ??
                        t.toStaffUserId.slice(0, 8)}
                    </td>
                    <td className="px-5 py-3 text-center font-mono font-semibold text-foreground">
                      {t.lineItems.length}
                    </td>
                    <td className="px-5 py-3 max-w-[160px] truncate text-muted-foreground">
                      {t.note || "—"}
                    </td>
                    <td className="px-5 py-3 text-muted-foreground">
                      {t.createdBy || "—"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
