import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { useNavigate } from "@tanstack/react-router";
import { ArrowLeft, Calculator, Plus, Trash2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { AppLayout } from "../../components/layout/AppLayout";
import { useProducts, useReceivePO, useVendors } from "../../hooks/useQueries";
import { useAppStore } from "../../store/app-store";

interface LineItem {
  productId: string;
  quantity: string;
  unitCost: string;
}

function newLine(): LineItem {
  return { productId: "", quantity: "", unitCost: "" };
}

export default function ReceivePOPage() {
  const navigate = useNavigate();
  const { currentDistributorId, currentUser } = useAppStore();

  const { data: vendors = [], isLoading: vendorsLoading } =
    useVendors(currentDistributorId);
  const { data: products = [], isLoading: productsLoading } =
    useProducts(currentDistributorId);
  const receivePO = useReceivePO();

  const [vendorId, setVendorId] = useState("");
  const [lines, setLines] = useState<LineItem[]>([newLine()]);

  const isLoading = vendorsLoading || productsLoading;

  function updateLine(idx: number, field: keyof LineItem, value: string) {
    setLines((prev) =>
      prev.map((l, i) => (i === idx ? { ...l, [field]: value } : l)),
    );
  }

  function addLine() {
    setLines((prev) => [...prev, newLine()]);
  }

  function removeLine(idx: number) {
    setLines((prev) => prev.filter((_, i) => i !== idx));
  }

  const totalCost = lines.reduce((sum, l) => {
    const qty = Number.parseFloat(l.quantity) || 0;
    const cost = Number.parseFloat(l.unitCost) || 0;
    return sum + qty * cost;
  }, 0);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!currentDistributorId || !currentUser) return;
    if (!vendorId) {
      toast.error("Please select a vendor.");
      return;
    }
    const validLines = lines.filter(
      (l) => l.productId && l.quantity && l.unitCost,
    );
    if (validLines.length === 0) {
      toast.error("Add at least one line item.");
      return;
    }

    const now = BigInt(Date.now()) * BigInt(1_000_000);
    try {
      await receivePO.mutateAsync({
        id: crypto.randomUUID(),
        vendorId,
        distributorId: currentDistributorId,
        createdBy: currentUser.id,
        receivedAt: now,
        totalCost,
        lineItems: validLines.map((l) => ({
          productId: l.productId,
          quantity: BigInt(Math.round(Number.parseFloat(l.quantity))),
          unitCost: Number.parseFloat(l.unitCost),
        })),
      });
      toast.success("Purchase Order received successfully!");
      navigate({ to: "/inventory" });
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to receive PO.");
    }
  }

  return (
    <AppLayout>
      <div className="p-4 sm:p-6 max-w-3xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center gap-3">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => navigate({ to: "/inventory" })}
            data-ocid="receive-po.back_button"
          >
            <ArrowLeft className="w-4 h-4 mr-1" /> Back
          </Button>
          <div>
            <h1
              className="text-2xl font-display font-bold text-foreground"
              data-ocid="receive-po.page"
            >
              Receive Purchase Order
            </h1>
            <p className="text-sm text-muted-foreground">
              Record incoming stock from a vendor
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Vendor Selector */}
          <div className="card-elevated rounded-lg p-4 space-y-3">
            <h2 className="font-semibold text-foreground">Vendor</h2>
            {isLoading ? (
              <Skeleton className="h-9 w-full" />
            ) : (
              <div className="space-y-1.5">
                <Label htmlFor="vendor-select">Select Vendor *</Label>
                <select
                  id="vendor-select"
                  className="w-full h-9 rounded-md border border-input bg-background px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                  value={vendorId}
                  onChange={(e) => setVendorId(e.target.value)}
                  data-ocid="receive-po.vendor_select"
                >
                  <option value="">— Choose vendor —</option>
                  {vendors.map((v) => (
                    <option key={v.id} value={v.id}>
                      {v.name}
                    </option>
                  ))}
                </select>
                {vendors.length === 0 && (
                  <p className="text-xs text-muted-foreground">
                    No vendors found. Add vendors first.
                  </p>
                )}
              </div>
            )}
          </div>

          {/* Line Items */}
          <div className="card-elevated rounded-lg p-4 space-y-4">
            <h2 className="font-semibold text-foreground">Line Items</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left pb-2 font-medium text-muted-foreground">
                      Product
                    </th>
                    <th className="text-right pb-2 font-medium text-muted-foreground w-24">
                      Qty
                    </th>
                    <th className="text-right pb-2 font-medium text-muted-foreground w-28">
                      Unit Cost
                    </th>
                    <th className="text-right pb-2 font-medium text-muted-foreground w-28 hidden sm:table-cell">
                      Subtotal
                    </th>
                    <th className="w-10" />
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {lines.map((line, idx) => {
                    const sub =
                      (Number.parseFloat(line.quantity) || 0) *
                      (Number.parseFloat(line.unitCost) || 0);
                    return (
                      // biome-ignore lint/suspicious/noArrayIndexKey: user-managed ephemeral rows
                      <tr key={idx} data-ocid={`receive-po.item.${idx + 1}`}>
                        <td className="py-2 pr-2">
                          <select
                            className="w-full h-8 rounded-md border border-input bg-background px-2 text-sm focus:outline-none focus:ring-1 focus:ring-ring"
                            value={line.productId}
                            onChange={(e) =>
                              updateLine(idx, "productId", e.target.value)
                            }
                            data-ocid={`receive-po.product_select.${idx + 1}`}
                          >
                            <option value="">— Product —</option>
                            {products.map((p) => (
                              <option key={p.id} value={p.id}>
                                {p.name} ({p.sku})
                              </option>
                            ))}
                          </select>
                        </td>
                        <td className="py-2 px-1">
                          <Input
                            type="number"
                            min="1"
                            step="1"
                            className="h-8 text-right"
                            placeholder="0"
                            value={line.quantity}
                            onChange={(e) =>
                              updateLine(idx, "quantity", e.target.value)
                            }
                            data-ocid={`receive-po.qty_input.${idx + 1}`}
                          />
                        </td>
                        <td className="py-2 px-1">
                          <Input
                            type="number"
                            min="0"
                            step="0.01"
                            className="h-8 text-right"
                            placeholder="0.00"
                            value={line.unitCost}
                            onChange={(e) =>
                              updateLine(idx, "unitCost", e.target.value)
                            }
                            data-ocid={`receive-po.cost_input.${idx + 1}`}
                          />
                        </td>
                        <td className="py-2 pl-2 text-right tabular-nums font-medium hidden sm:table-cell">
                          ${sub.toFixed(2)}
                        </td>
                        <td className="py-2 pl-2 text-right">
                          <Button
                            type="button"
                            variant="ghost"
                            size="sm"
                            className="h-8 w-8 p-0 text-destructive hover:text-destructive"
                            onClick={() => removeLine(idx)}
                            disabled={lines.length === 1}
                            data-ocid={`receive-po.delete_button.${idx + 1}`}
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </Button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={addLine}
              data-ocid="receive-po.add_line_button"
            >
              <Plus className="w-4 h-4 mr-1" /> Add Item
            </Button>
          </div>

          {/* Total */}
          <div className="card-elevated rounded-lg p-4 flex items-center justify-between">
            <div className="flex items-center gap-2 text-muted-foreground">
              <Calculator className="w-4 h-4" />
              <span className="text-sm font-medium">Total Cost</span>
            </div>
            <span
              className="text-2xl font-display font-bold text-foreground tabular-nums"
              data-ocid="receive-po.total_cost"
            >
              ${totalCost.toFixed(2)}
            </span>
          </div>

          {/* Submit */}
          <div className="flex justify-end gap-3">
            <Button
              type="button"
              variant="outline"
              onClick={() => navigate({ to: "/inventory" })}
              data-ocid="receive-po.cancel_button"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={receivePO.isPending}
              data-ocid="receive-po.submit_button"
            >
              {receivePO.isPending ? "Submitting…" : "Submit PO"}
            </Button>
          </div>
        </form>
      </div>
    </AppLayout>
  );
}
