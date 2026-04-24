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
  ArrowRight,
  Boxes,
  Download,
  Package,
  Pencil,
  Plus,
  RefreshCw,
  Upload,
} from "lucide-react";
import { useRef, useState } from "react";
import { toast } from "sonner";
import { AppLayout } from "../../components/layout/AppLayout";
import {
  useCreateProduct,
  useMasterInventory,
  useProducts,
  useUpdateProduct,
} from "../../hooks/useQueries";
import { useBackendActor } from "../../lib/backend";
import { useAppStore } from "../../store/app-store";
import type { Product } from "../../types";

export default function MasterInventoryPage() {
  const navigate = useNavigate();
  const { currentDistributorId, currentUser } = useAppStore();
  const { actor } = useBackendActor();

  const {
    data: inventory = [],
    isLoading: invLoading,
    refetch,
  } = useMasterInventory(currentDistributorId);
  const { data: products = [], isLoading: prodLoading } =
    useProducts(currentDistributorId);
  const createProduct = useCreateProduct();
  const updateProduct = useUpdateProduct();

  const [productModal, setProductModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [form, setForm] = useState({
    sku: "",
    name: "",
    category: "",
    unitCost: "",
  });
  const fileInputRef = useRef<HTMLInputElement>(null);

  const isLoading = invLoading || prodLoading;

  // Build a map: productId → Product for quick lookup
  const productMap = new Map(products.map((p) => [p.id, p]));

  const totalSKUs = inventory.length;
  const totalUnits = inventory.reduce(
    (sum, item) => sum + Number(item.totalQty),
    0,
  );

  function openAddModal() {
    setEditingProduct(null);
    setForm({ sku: "", name: "", category: "", unitCost: "" });
    setProductModal(true);
  }

  function openEditModal(product: Product) {
    setEditingProduct(product);
    setForm({
      sku: product.sku,
      name: product.name,
      category: product.category,
      unitCost: String(product.unitCost),
    });
    setProductModal(true);
  }

  async function handleProductSubmit() {
    if (!currentDistributorId || !currentUser) return;
    const unitCost = Number.parseFloat(form.unitCost);
    if (!form.sku || !form.name || Number.isNaN(unitCost)) {
      toast.error("SKU, Name, and Unit Cost are required.");
      return;
    }
    const now = BigInt(Date.now()) * BigInt(1_000_000);
    try {
      if (editingProduct) {
        await updateProduct.mutateAsync({
          ...editingProduct,
          sku: form.sku,
          name: form.name,
          category: form.category,
          unitCost,
        });
        toast.success("Product updated.");
      } else {
        await createProduct.mutateAsync({
          id: crypto.randomUUID(),
          sku: form.sku,
          name: form.name,
          category: form.category,
          unitCost,
          distributorId: currentDistributorId,
          isActive: true,
          createdAt: now,
          createdBy: currentUser.id,
        });
        toast.success("Product added.");
      }
      setProductModal(false);
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Failed to save product.");
    }
  }

  async function handleExportCSV() {
    if (!actor || !currentDistributorId) return;
    try {
      const csv = await actor.exportInventoryCSV(currentDistributorId);
      const blob = new Blob([csv], { type: "text/csv" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "inventory.csv";
      a.click();
      URL.revokeObjectURL(url);
      toast.success("CSV exported.");
    } catch {
      toast.error("Export failed.");
    }
  }

  async function handleImportCSV(e: React.ChangeEvent<HTMLInputElement>) {
    if (!actor || !currentDistributorId || !currentUser) return;
    const file = e.target.files?.[0];
    if (!file) return;
    const text = await file.text();
    try {
      const r = await actor.importInventoryCSV(
        text,
        currentDistributorId,
        currentUser.id,
      );
      if (r.__kind__ === "err") throw new Error(r.err);
      toast.success(`Imported ${Number(r.ok)} records.`);
      refetch();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Import failed.");
    }
    e.target.value = "";
  }

  const isSubmitting = createProduct.isPending || updateProduct.isPending;

  return (
    <AppLayout>
      <div className="p-4 sm:p-6 space-y-6">
        {/* Page Header */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1
              className="text-2xl font-display font-bold text-foreground"
              data-ocid="master-inventory.page"
            >
              Master Inventory
            </h1>
            <p className="text-sm text-muted-foreground mt-0.5">
              Main Warehouse Stock
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => navigate({ to: "/inventory/receive" })}
              data-ocid="master-inventory.receive_button"
            >
              <Plus className="w-4 h-4 mr-1" /> Receive PO
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => navigate({ to: "/inventory/issue" })}
              data-ocid="master-inventory.issue_button"
            >
              <ArrowRight className="w-4 h-4 mr-1" /> Stock Issue
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => navigate({ to: "/inventory/reconciliation" })}
              data-ocid="master-inventory.reconcile_button"
            >
              <Boxes className="w-4 h-4 mr-1" /> Reconciliation
            </Button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-3">
          <div className="card-elevated rounded-lg p-4 flex items-center gap-3">
            <div className="p-2 bg-primary/10 rounded-md">
              <Package className="w-5 h-5 text-primary" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Total SKUs</p>
              {isLoading ? (
                <Skeleton className="h-6 w-12 mt-1" />
              ) : (
                <p className="text-xl font-bold font-display text-foreground">
                  {totalSKUs}
                </p>
              )}
            </div>
          </div>
          <div className="card-elevated rounded-lg p-4 flex items-center gap-3">
            <div className="p-2 bg-primary/10 rounded-md">
              <Boxes className="w-5 h-5 text-primary" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Total Units</p>
              {isLoading ? (
                <Skeleton className="h-6 w-16 mt-1" />
              ) : (
                <p className="text-xl font-bold font-display text-foreground">
                  {totalUnits.toLocaleString()}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Actions Bar */}
        <div className="card-elevated rounded-lg p-4 flex flex-wrap gap-2 items-center justify-between">
          <Button
            size="sm"
            onClick={openAddModal}
            data-ocid="master-inventory.add_product_button"
          >
            <Plus className="w-4 h-4 mr-1" /> Add Product
          </Button>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={handleExportCSV}
              data-ocid="master-inventory.export_button"
            >
              <Download className="w-4 h-4 mr-1" /> Export CSV
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => fileInputRef.current?.click()}
              data-ocid="master-inventory.import_button"
            >
              <Upload className="w-4 h-4 mr-1" /> Import CSV
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => refetch()}
              data-ocid="master-inventory.refresh_button"
            >
              <RefreshCw className="w-4 h-4" />
            </Button>
          </div>
          <input
            ref={fileInputRef}
            type="file"
            accept=".csv"
            className="hidden"
            onChange={handleImportCSV}
          />
        </div>

        {/* Table */}
        <div className="card-elevated rounded-lg overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm table-alt">
              <thead>
                <tr className="bg-muted/60">
                  <th className="text-left px-4 py-3 font-semibold text-muted-foreground">
                    SKU
                  </th>
                  <th className="text-left px-4 py-3 font-semibold text-muted-foreground">
                    Product Name
                  </th>
                  <th className="text-left px-4 py-3 font-semibold text-muted-foreground hidden sm:table-cell">
                    Category
                  </th>
                  <th className="text-right px-4 py-3 font-semibold text-muted-foreground">
                    Qty
                  </th>
                  <th className="text-right px-4 py-3 font-semibold text-muted-foreground hidden sm:table-cell">
                    Avg Cost
                  </th>
                  <th className="text-right px-4 py-3 font-semibold text-muted-foreground">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {isLoading ? (
                  Array.from({ length: 5 }).map((_, i) => (
                    // biome-ignore lint/suspicious/noArrayIndexKey: skeleton loading rows
                    <tr key={i} className="border-t border-border">
                      <td className="px-4 py-3">
                        <Skeleton className="h-4 w-20" />
                      </td>
                      <td className="px-4 py-3">
                        <Skeleton className="h-4 w-32" />
                      </td>
                      <td className="px-4 py-3 hidden sm:table-cell">
                        <Skeleton className="h-4 w-24" />
                      </td>
                      <td className="px-4 py-3 text-right">
                        <Skeleton className="h-4 w-12 ml-auto" />
                      </td>
                      <td className="px-4 py-3 text-right hidden sm:table-cell">
                        <Skeleton className="h-4 w-16 ml-auto" />
                      </td>
                      <td className="px-4 py-3 text-right">
                        <Skeleton className="h-7 w-16 ml-auto" />
                      </td>
                    </tr>
                  ))
                ) : inventory.length === 0 ? (
                  <tr>
                    <td
                      colSpan={6}
                      className="px-4 py-12 text-center"
                      data-ocid="master-inventory.empty_state"
                    >
                      <Package className="w-10 h-10 mx-auto text-muted-foreground/40 mb-3" />
                      <p className="text-muted-foreground font-medium">
                        No inventory yet
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">
                        Add products or receive a PO to get started.
                      </p>
                    </td>
                  </tr>
                ) : (
                  inventory.map((item, idx) => {
                    const product = productMap.get(item.productId);
                    return (
                      <tr
                        key={item.productId}
                        data-ocid={`master-inventory.item.${idx + 1}`}
                      >
                        <td className="px-4 py-3 font-mono text-xs text-muted-foreground">
                          {product?.sku ?? "—"}
                        </td>
                        <td className="px-4 py-3 font-medium text-foreground">
                          {product?.name ?? item.productId}
                        </td>
                        <td className="px-4 py-3 hidden sm:table-cell">
                          {product?.category ? (
                            <Badge variant="secondary">
                              {product.category}
                            </Badge>
                          ) : (
                            "—"
                          )}
                        </td>
                        <td className="px-4 py-3 text-right font-semibold tabular-nums">
                          {Number(item.totalQty).toLocaleString()}
                        </td>
                        <td className="px-4 py-3 text-right text-muted-foreground hidden sm:table-cell tabular-nums">
                          ${item.avgUnitCost.toFixed(2)}
                        </td>
                        <td className="px-4 py-3 text-right">
                          {product && (
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => openEditModal(product)}
                              data-ocid={`master-inventory.edit_button.${idx + 1}`}
                            >
                              <Pencil className="w-3.5 h-3.5" />
                            </Button>
                          )}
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

      {/* Add/Edit Product Modal */}
      <Dialog open={productModal} onOpenChange={setProductModal}>
        <DialogContent data-ocid="master-inventory.dialog">
          <DialogHeader>
            <DialogTitle>
              {editingProduct ? "Edit Product" : "Add Product"}
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-2">
            <div className="space-y-1.5">
              <Label htmlFor="prod-sku">SKU *</Label>
              <Input
                id="prod-sku"
                placeholder="e.g. PROD-001"
                value={form.sku}
                onChange={(e) => setForm({ ...form, sku: e.target.value })}
                data-ocid="master-inventory.sku_input"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="prod-name">Product Name *</Label>
              <Input
                id="prod-name"
                placeholder="e.g. Whey Protein 1kg"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                data-ocid="master-inventory.name_input"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="prod-cat">Category</Label>
              <Input
                id="prod-cat"
                placeholder="e.g. Supplements"
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
                data-ocid="master-inventory.category_input"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="prod-cost">Unit Cost *</Label>
              <Input
                id="prod-cost"
                type="number"
                step="0.01"
                min="0"
                placeholder="0.00"
                value={form.unitCost}
                onChange={(e) => setForm({ ...form, unitCost: e.target.value })}
                data-ocid="master-inventory.unit_cost_input"
              />
            </div>
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setProductModal(false)}
              data-ocid="master-inventory.cancel_button"
            >
              Cancel
            </Button>
            <Button
              onClick={handleProductSubmit}
              disabled={isSubmitting}
              data-ocid="master-inventory.submit_button"
            >
              {isSubmitting
                ? "Saving…"
                : editingProduct
                  ? "Update Product"
                  : "Add Product"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </AppLayout>
  );
}
