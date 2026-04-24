import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useNavigate } from "@tanstack/react-router";
import {
  ArrowLeft,
  Boxes,
  ChevronDown,
  ChevronRight,
  Download,
  RefreshCw,
  Users,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { AppLayout } from "../../components/layout/AppLayout";
import {
  useAllStaffInventories,
  useMasterInventory,
  useProducts,
  useUsers,
} from "../../hooks/useQueries";
import { useBackendActor } from "../../lib/backend";
import { useAppStore } from "../../store/app-store";
import type { User } from "../../types";

export default function ReconciliationPage() {
  const navigate = useNavigate();
  const { currentDistributorId } = useAppStore();
  const { actor } = useBackendActor();

  const {
    data: masterInventory = [],
    isLoading: masterLoading,
    refetch: refetchMaster,
  } = useMasterInventory(currentDistributorId);

  const {
    data: staffInventories = [],
    isLoading: staffLoading,
    refetch: refetchStaff,
  } = useAllStaffInventories(currentDistributorId);

  const { data: products = [], isLoading: productsLoading } =
    useProducts(currentDistributorId);
  const { data: allUsers = [], isLoading: usersLoading } =
    useUsers(currentDistributorId);

  const [expandedStaff, setExpandedStaff] = useState<Set<string>>(new Set());

  const isLoading =
    masterLoading || staffLoading || productsLoading || usersLoading;

  const productMap = new Map(products.map((p) => [p.id, p]));
  const userMap = new Map((allUsers as User[]).map((u) => [u.id, u]));

  function toggleStaff(staffId: string) {
    setExpandedStaff((prev) => {
      const next = new Set(prev);
      if (next.has(staffId)) next.delete(staffId);
      else next.add(staffId);
      return next;
    });
  }

  function refetchAll() {
    refetchMaster();
    refetchStaff();
  }

  const masterTotal = masterInventory.reduce(
    (sum, item) => sum + Number(item.totalQty),
    0,
  );
  const staffTotal = staffInventories.reduce(
    (sum, [, items]) => sum + items.reduce((s, i) => s + Number(i.quantity), 0),
    0,
  );
  const grandTotal = masterTotal + staffTotal;

  async function handleExportCSV() {
    if (!actor || !currentDistributorId) return;
    try {
      const csv = await actor.exportInventoryCSV(currentDistributorId);
      const blob = new Blob([csv], { type: "text/csv" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "reconciliation.csv";
      a.click();
      URL.revokeObjectURL(url);
      toast.success("Reconciliation CSV exported.");
    } catch {
      toast.error("Export failed.");
    }
  }

  return (
    <AppLayout>
      <div className="p-4 sm:p-6 space-y-6">
        {/* Header */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => navigate({ to: "/inventory" })}
              data-ocid="reconciliation.back_button"
            >
              <ArrowLeft className="w-4 h-4 mr-1" /> Back
            </Button>
            <div>
              <h1
                className="text-2xl font-display font-bold text-foreground"
                data-ocid="reconciliation.page"
              >
                Inventory Reconciliation
              </h1>
              <p className="text-sm text-muted-foreground">
                Full view across warehouse and staff sub-inventories
              </p>
            </div>
          </div>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={refetchAll}
              data-ocid="reconciliation.refresh_button"
            >
              <RefreshCw className="w-4 h-4 mr-1" /> Refresh
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={handleExportCSV}
              data-ocid="reconciliation.export_button"
            >
              <Download className="w-4 h-4 mr-1" /> Export CSV
            </Button>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-3 gap-3">
          <div className="card-elevated rounded-lg p-4 text-center">
            <Boxes className="w-5 h-5 mx-auto text-primary mb-1" />
            <p className="text-xs text-muted-foreground">Warehouse</p>
            {isLoading ? (
              <Skeleton className="h-6 w-12 mx-auto mt-1" />
            ) : (
              <p className="text-xl font-bold font-display text-foreground tabular-nums">
                {masterTotal.toLocaleString()}
              </p>
            )}
          </div>
          <div className="card-elevated rounded-lg p-4 text-center">
            <Users className="w-5 h-5 mx-auto text-primary mb-1" />
            <p className="text-xs text-muted-foreground">Staff Total</p>
            {isLoading ? (
              <Skeleton className="h-6 w-12 mx-auto mt-1" />
            ) : (
              <p className="text-xl font-bold font-display text-foreground tabular-nums">
                {staffTotal.toLocaleString()}
              </p>
            )}
          </div>
          <div className="card-elevated rounded-lg p-4 text-center">
            <Boxes className="w-5 h-5 mx-auto text-accent mb-1" />
            <p className="text-xs text-muted-foreground">Grand Total</p>
            {isLoading ? (
              <Skeleton className="h-6 w-16 mx-auto mt-1" />
            ) : (
              <p className="text-xl font-bold font-display text-foreground tabular-nums">
                {grandTotal.toLocaleString()}
              </p>
            )}
          </div>
        </div>

        {/* Section 1: Master Warehouse */}
        <div className="card-elevated rounded-lg overflow-hidden">
          <div className="bg-muted/40 px-4 py-3 border-b border-border flex items-center gap-2">
            <Boxes className="w-4 h-4 text-primary" />
            <h2 className="font-semibold text-foreground">Master Warehouse</h2>
            <Badge variant="secondary" className="ml-auto">
              {masterInventory.length} SKUs
            </Badge>
          </div>
          <div className="overflow-x-auto">
            <table
              className="w-full text-sm table-alt"
              data-ocid="reconciliation.master_table"
            >
              <thead>
                <tr className="bg-muted/20">
                  <th className="text-left px-4 py-3 font-semibold text-muted-foreground">
                    Product
                  </th>
                  <th className="text-left px-4 py-3 font-semibold text-muted-foreground hidden sm:table-cell">
                    SKU
                  </th>
                  <th className="text-right px-4 py-3 font-semibold text-muted-foreground">
                    Total Qty
                  </th>
                  <th className="text-right px-4 py-3 font-semibold text-muted-foreground hidden sm:table-cell">
                    Avg Cost
                  </th>
                </tr>
              </thead>
              <tbody>
                {isLoading ? (
                  Array.from({ length: 4 }).map((_, i) => (
                    // biome-ignore lint/suspicious/noArrayIndexKey: skeleton loading rows
                    <tr key={i} className="border-t border-border">
                      <td className="px-4 py-3">
                        <Skeleton className="h-4 w-32" />
                      </td>
                      <td className="px-4 py-3 hidden sm:table-cell">
                        <Skeleton className="h-4 w-20" />
                      </td>
                      <td className="px-4 py-3 text-right">
                        <Skeleton className="h-4 w-12 ml-auto" />
                      </td>
                      <td className="px-4 py-3 text-right hidden sm:table-cell">
                        <Skeleton className="h-4 w-16 ml-auto" />
                      </td>
                    </tr>
                  ))
                ) : masterInventory.length === 0 ? (
                  <tr>
                    <td
                      colSpan={4}
                      className="px-4 py-8 text-center text-muted-foreground"
                      data-ocid="reconciliation.master_empty_state"
                    >
                      No inventory in master warehouse.
                    </td>
                  </tr>
                ) : (
                  masterInventory.map((item, idx) => {
                    const product = productMap.get(item.productId);
                    return (
                      <tr
                        key={item.productId}
                        data-ocid={`reconciliation.master_item.${idx + 1}`}
                      >
                        <td className="px-4 py-3 font-medium text-foreground">
                          {product?.name ?? item.productId}
                        </td>
                        <td className="px-4 py-3 font-mono text-xs text-muted-foreground hidden sm:table-cell">
                          {product?.sku ?? "—"}
                        </td>
                        <td className="px-4 py-3 text-right font-semibold tabular-nums">
                          {Number(item.totalQty).toLocaleString()}
                        </td>
                        <td className="px-4 py-3 text-right text-muted-foreground hidden sm:table-cell tabular-nums">
                          ${item.avgUnitCost.toFixed(2)}
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
              {!isLoading && masterInventory.length > 0 && (
                <tfoot>
                  <tr className="border-t-2 border-border bg-muted/30">
                    <td
                      colSpan={2}
                      className="px-4 py-3 font-semibold text-foreground hidden sm:table-cell"
                    >
                      Warehouse Total
                    </td>
                    <td className="px-4 py-3 font-semibold text-foreground sm:hidden">
                      Warehouse Total
                    </td>
                    <td className="px-4 py-3 text-right font-bold tabular-nums text-foreground">
                      {masterTotal.toLocaleString()}
                    </td>
                    <td className="hidden sm:table-cell" />
                  </tr>
                </tfoot>
              )}
            </table>
          </div>
        </div>

        {/* Section 2: Staff Sub-Inventories */}
        <div className="card-elevated rounded-lg overflow-hidden">
          <div className="bg-muted/40 px-4 py-3 border-b border-border flex items-center gap-2">
            <Users className="w-4 h-4 text-primary" />
            <h2 className="font-semibold text-foreground">
              Staff Sub-Inventories
            </h2>
            <Badge variant="secondary" className="ml-auto">
              {staffInventories.length} staff
            </Badge>
          </div>

          {isLoading ? (
            <div className="p-4 space-y-3">
              {Array.from({ length: 3 }).map((_, i) => (
                // biome-ignore lint/suspicious/noArrayIndexKey: skeleton loading rows
                <Skeleton key={i} className="h-10 w-full" />
              ))}
            </div>
          ) : staffInventories.length === 0 ? (
            <div
              className="px-4 py-8 text-center text-muted-foreground"
              data-ocid="reconciliation.staff_empty_state"
            >
              No staff inventory records found.
            </div>
          ) : (
            <div className="divide-y divide-border">
              {staffInventories.map(([staffId, items], staffIdx) => {
                const staffUser = userMap.get(staffId);
                const staffName = staffUser?.name ?? staffId;
                const staffTotal = items.reduce(
                  (s, i) => s + Number(i.quantity),
                  0,
                );
                const isExpanded = expandedStaff.has(staffId);
                return (
                  <div
                    key={staffId}
                    data-ocid={`reconciliation.staff_item.${staffIdx + 1}`}
                  >
                    <button
                      type="button"
                      className="w-full flex items-center gap-3 px-4 py-3 hover:bg-muted/30 transition-colors text-left"
                      onClick={() => toggleStaff(staffId)}
                      data-ocid={`reconciliation.staff_toggle.${staffIdx + 1}`}
                    >
                      {isExpanded ? (
                        <ChevronDown className="w-4 h-4 text-muted-foreground flex-shrink-0" />
                      ) : (
                        <ChevronRight className="w-4 h-4 text-muted-foreground flex-shrink-0" />
                      )}
                      <span className="font-medium text-foreground flex-1">
                        {staffName}
                      </span>
                      <span className="text-sm text-muted-foreground">
                        {items.length} products
                      </span>
                      <Badge variant="outline" className="ml-2 tabular-nums">
                        {staffTotal.toLocaleString()} units
                      </Badge>
                    </button>
                    {isExpanded && (
                      <div className="overflow-x-auto border-t border-border/60">
                        <table className="w-full text-sm table-alt">
                          <thead>
                            <tr className="bg-muted/10">
                              <th className="text-left px-8 py-2 font-medium text-muted-foreground">
                                Product
                              </th>
                              <th className="text-left px-4 py-2 font-medium text-muted-foreground hidden sm:table-cell">
                                SKU
                              </th>
                              <th className="text-right px-4 py-2 font-medium text-muted-foreground">
                                Qty
                              </th>
                            </tr>
                          </thead>
                          <tbody>
                            {items.map((item, iIdx) => {
                              const product = productMap.get(item.productId);
                              return (
                                <tr
                                  key={item.id}
                                  data-ocid={`reconciliation.staff_item.${staffIdx + 1}.product.${iIdx + 1}`}
                                >
                                  <td className="px-8 py-2 font-medium text-foreground">
                                    {product?.name ?? item.productId}
                                  </td>
                                  <td className="px-4 py-2 font-mono text-xs text-muted-foreground hidden sm:table-cell">
                                    {product?.sku ?? "—"}
                                  </td>
                                  <td className="px-4 py-2 text-right tabular-nums font-semibold">
                                    {Number(item.quantity).toLocaleString()}
                                  </td>
                                </tr>
                              );
                            })}
                            <tr className="border-t border-border/60 bg-muted/10">
                              <td
                                colSpan={2}
                                className="px-8 py-2 font-semibold text-muted-foreground"
                              >
                                Subtotal
                              </td>
                              <td className="px-4 py-2 text-right font-bold tabular-nums">
                                {staffTotal.toLocaleString()}
                              </td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Grand Total Footer */}
        {!isLoading && grandTotal > 0 && (
          <div className="card-elevated rounded-lg p-4 flex items-center justify-between bg-primary/5 border-primary/20">
            <span className="font-display font-bold text-foreground">
              Grand Total (All Inventories)
            </span>
            <span
              className="text-2xl font-display font-bold text-primary tabular-nums"
              data-ocid="reconciliation.grand_total"
            >
              {grandTotal.toLocaleString()} units
            </span>
          </div>
        )}
      </div>
    </AppLayout>
  );
}
