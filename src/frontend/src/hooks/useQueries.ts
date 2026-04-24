import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useBackendActor } from "../lib/backend";
import type {
  Customer,
  Distributor,
  HealthRecord,
  Product,
  PurchaseOrder,
  Sale,
  StaffInventory,
  StockTransfer,
  User,
  Vendor,
} from "../types";
import type { PaymentStatus } from "../types";

// ---------------------------------------------------------------------------
// Distributors
// ---------------------------------------------------------------------------
export function useDistributors() {
  const { actor, isFetching } = useBackendActor();
  return useQuery<Distributor[]>({
    queryKey: ["distributors"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getDistributors();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useCreateDistributor() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (d: Distributor) => {
      if (!actor) throw new Error("Not connected");
      const r = await actor.createDistributor(d);
      if (r.__kind__ === "err") throw new Error(r.err);
      return r.ok;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["distributors"] }),
  });
}

export function useUpdateDistributor() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (d: Distributor) => {
      if (!actor) throw new Error("Not connected");
      const r = await actor.updateDistributor(d);
      if (r.__kind__ === "err") throw new Error(r.err);
      return r.ok;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["distributors"] }),
  });
}

// ---------------------------------------------------------------------------
// Users
// ---------------------------------------------------------------------------
export function useUsers(distributorId: string | null) {
  const { actor, isFetching } = useBackendActor();
  return useQuery<User[]>({
    queryKey: ["users", distributorId],
    queryFn: async () => {
      if (!actor || !distributorId) return [];
      return actor.getUsers(distributorId);
    },
    enabled: !!actor && !isFetching && !!distributorId,
  });
}

export function useUserByPrincipal(principalId: string | null) {
  const { actor, isFetching } = useBackendActor();
  return useQuery<User | null>({
    queryKey: ["user-by-principal", principalId],
    queryFn: async () => {
      if (!actor || !principalId) return null;
      return actor.getUserByPrincipal(principalId);
    },
    enabled: !!actor && !isFetching && !!principalId,
  });
}

export function useCreateUser() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (u: User) => {
      if (!actor) throw new Error("Not connected");
      const r = await actor.createUser(u);
      if (r.__kind__ === "err") throw new Error(r.err);
      return r.ok;
    },
    onSuccess: (_data, vars) =>
      qc.invalidateQueries({ queryKey: ["users", vars.distributorId] }),
  });
}

export function useUpdateUser() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (u: User) => {
      if (!actor) throw new Error("Not connected");
      const r = await actor.updateUser(u);
      if (r.__kind__ === "err") throw new Error(r.err);
      return r.ok;
    },
    onSuccess: (_data, vars) =>
      qc.invalidateQueries({ queryKey: ["users", vars.distributorId] }),
  });
}

// ---------------------------------------------------------------------------
// Vendors
// ---------------------------------------------------------------------------
export function useVendors(distributorId: string | null) {
  const { actor, isFetching } = useBackendActor();
  return useQuery<Vendor[]>({
    queryKey: ["vendors", distributorId],
    queryFn: async () => {
      if (!actor || !distributorId) return [];
      return actor.getVendors(distributorId);
    },
    enabled: !!actor && !isFetching && !!distributorId,
  });
}

export function useCreateVendor() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (v: Vendor) => {
      if (!actor) throw new Error("Not connected");
      const r = await actor.createVendor(v);
      if (r.__kind__ === "err") throw new Error(r.err);
      return r.ok;
    },
    onSuccess: (_data, vars) =>
      qc.invalidateQueries({ queryKey: ["vendors", vars.distributorId] }),
  });
}

export function useUpdateVendor() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (v: Vendor) => {
      if (!actor) throw new Error("Not connected");
      const r = await actor.updateVendor(v);
      if (r.__kind__ === "err") throw new Error(r.err);
      return r.ok;
    },
    onSuccess: (_data, vars) =>
      qc.invalidateQueries({ queryKey: ["vendors", vars.distributorId] }),
  });
}

export function useDeleteVendor() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({
      id,
      distributorId,
    }: {
      id: string;
      distributorId: string;
    }) => {
      if (!actor) throw new Error("Not connected");
      const r = await actor.deleteVendor(id, distributorId);
      if (r.__kind__ === "err") throw new Error(r.err);
      return r.ok;
    },
    onSuccess: (_data, vars) =>
      qc.invalidateQueries({ queryKey: ["vendors", vars.distributorId] }),
  });
}

// ---------------------------------------------------------------------------
// Products
// ---------------------------------------------------------------------------
export function useProducts(distributorId: string | null) {
  const { actor, isFetching } = useBackendActor();
  return useQuery<Product[]>({
    queryKey: ["products", distributorId],
    queryFn: async () => {
      if (!actor || !distributorId) return [];
      return actor.getProducts(distributorId);
    },
    enabled: !!actor && !isFetching && !!distributorId,
  });
}

export function useCreateProduct() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (p: Product) => {
      if (!actor) throw new Error("Not connected");
      const r = await actor.createProduct(p);
      if (r.__kind__ === "err") throw new Error(r.err);
      return r.ok;
    },
    onSuccess: (_data, vars) =>
      qc.invalidateQueries({ queryKey: ["products", vars.distributorId] }),
  });
}

export function useUpdateProduct() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (p: Product) => {
      if (!actor) throw new Error("Not connected");
      const r = await actor.updateProduct(p);
      if (r.__kind__ === "err") throw new Error(r.err);
      return r.ok;
    },
    onSuccess: (_data, vars) =>
      qc.invalidateQueries({ queryKey: ["products", vars.distributorId] }),
  });
}

// ---------------------------------------------------------------------------
// Inventory
// ---------------------------------------------------------------------------
export function useMasterInventory(distributorId: string | null) {
  const { actor, isFetching } = useBackendActor();
  return useQuery({
    queryKey: ["master-inventory", distributorId],
    queryFn: async () => {
      if (!actor || !distributorId) return [];
      return actor.getMasterInventory(distributorId);
    },
    enabled: !!actor && !isFetching && !!distributorId,
  });
}

export function useReceivePO() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (po: PurchaseOrder) => {
      if (!actor) throw new Error("Not connected");
      const r = await actor.receivePurchaseOrder(po);
      if (r.__kind__ === "err") throw new Error(r.err);
      return r.ok;
    },
    onSuccess: (_data, vars) => {
      qc.invalidateQueries({
        queryKey: ["master-inventory", vars.distributorId],
      });
      qc.invalidateQueries({
        queryKey: ["stock-transfers", vars.distributorId],
      });
    },
  });
}

export function useIssueStock() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (transfer: StockTransfer) => {
      if (!actor) throw new Error("Not connected");
      const r = await actor.issueStock(transfer);
      if (r.__kind__ === "err") throw new Error(r.err);
      return r.ok;
    },
    onSuccess: (_data, vars) => {
      qc.invalidateQueries({
        queryKey: ["master-inventory", vars.distributorId],
      });
      qc.invalidateQueries({
        queryKey: ["stock-transfers", vars.distributorId],
      });
      qc.invalidateQueries({ queryKey: ["staff-inventory"] });
    },
  });
}

export function useStockTransfers(distributorId: string | null) {
  const { actor, isFetching } = useBackendActor();
  return useQuery<StockTransfer[]>({
    queryKey: ["stock-transfers", distributorId],
    queryFn: async () => {
      if (!actor || !distributorId) return [];
      return actor.getStockTransfers(distributorId);
    },
    enabled: !!actor && !isFetching && !!distributorId,
  });
}

export function useAllStaffInventories(distributorId: string | null) {
  const { actor, isFetching } = useBackendActor();
  return useQuery<Array<[string, StaffInventory[]]>>({
    queryKey: ["all-staff-inventories", distributorId],
    queryFn: async () => {
      if (!actor || !distributorId) return [];
      return actor.getAllStaffInventories(distributorId);
    },
    enabled: !!actor && !isFetching && !!distributorId,
  });
}

// ---------------------------------------------------------------------------
// Sales
// ---------------------------------------------------------------------------
export function useSales(distributorId: string | null) {
  const { actor, isFetching } = useBackendActor();
  return useQuery<Sale[]>({
    queryKey: ["sales", distributorId],
    queryFn: async () => {
      if (!actor || !distributorId) return [];
      return actor.getSales(distributorId);
    },
    enabled: !!actor && !isFetching && !!distributorId,
  });
}

export function useCreateSale() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (sale: Sale) => {
      if (!actor) throw new Error("Not connected");
      const r = await actor.createSale(sale);
      if (r.__kind__ === "err") throw new Error(r.err);
      return r.ok;
    },
    onSuccess: (_data, vars) =>
      qc.invalidateQueries({ queryKey: ["sales", vars.distributorId] }),
  });
}

export function useUpdatePaymentStatus() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (vars: {
      saleId: string;
      status: PaymentStatus;
      updatedBy: string;
      distributorId: string;
    }) => {
      if (!actor) throw new Error("Not connected");
      const r = await actor.updatePaymentStatus(
        vars.saleId,
        vars.status,
        vars.updatedBy,
      );
      if (r.__kind__ === "err") throw new Error(r.err);
      return r.ok;
    },
    onSuccess: (_data, vars) =>
      qc.invalidateQueries({ queryKey: ["sales", vars.distributorId] }),
  });
}

// ---------------------------------------------------------------------------
// Customers
// ---------------------------------------------------------------------------
export function useCustomers(distributorId: string | null) {
  const { actor, isFetching } = useBackendActor();
  return useQuery<Customer[]>({
    queryKey: ["customers", distributorId],
    queryFn: async () => {
      if (!actor || !distributorId) return [];
      return actor.getCustomers(distributorId);
    },
    enabled: !!actor && !isFetching && !!distributorId,
  });
}

export function useCustomer(id: string | null) {
  const { actor, isFetching } = useBackendActor();
  return useQuery<Customer | null>({
    queryKey: ["customer", id],
    queryFn: async () => {
      if (!actor || !id) return null;
      return actor.getCustomer(id);
    },
    enabled: !!actor && !isFetching && !!id,
  });
}

export function useCreateCustomer() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (c: Customer) => {
      if (!actor) throw new Error("Not connected");
      const r = await actor.createCustomer(c);
      if (r.__kind__ === "err") throw new Error(r.err);
      return r.ok;
    },
    onSuccess: (_data, vars) =>
      qc.invalidateQueries({ queryKey: ["customers", vars.distributorId] }),
  });
}

export function useUpdateCustomer() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (c: Customer) => {
      if (!actor) throw new Error("Not connected");
      const r = await actor.updateCustomer(c);
      if (r.__kind__ === "err") throw new Error(r.err);
      return r.ok;
    },
    onSuccess: (_data, vars) =>
      qc.invalidateQueries({ queryKey: ["customers", vars.distributorId] }),
  });
}

export function useCheckFuzzyDuplicate() {
  const { actor } = useBackendActor();
  return useMutation({
    mutationFn: async ({
      name,
      phone,
      distributorId,
    }: {
      name: string;
      phone: string;
      distributorId: string;
    }) => {
      if (!actor) throw new Error("Not connected");
      return actor.checkFuzzyDuplicate(name, phone, distributorId);
    },
  });
}

// ---------------------------------------------------------------------------
// Health Records
// ---------------------------------------------------------------------------
export function useHealthRecords(customerId: string | null) {
  const { actor, isFetching } = useBackendActor();
  return useQuery<HealthRecord[]>({
    queryKey: ["health-records", customerId],
    queryFn: async () => {
      if (!actor || !customerId) return [];
      return actor.getHealthRecords(customerId);
    },
    enabled: !!actor && !isFetching && !!customerId,
  });
}

export function useAddHealthRecord() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (r: HealthRecord) => {
      if (!actor) throw new Error("Not connected");
      const res = await actor.addHealthRecord(r);
      if (res.__kind__ === "err") throw new Error(res.err);
      return res.ok;
    },
    onSuccess: (_data, vars) =>
      qc.invalidateQueries({ queryKey: ["health-records", vars.customerId] }),
  });
}

// ---------------------------------------------------------------------------
// Audit Logs
// ---------------------------------------------------------------------------
export function useAuditLogs(distributorId: string | null) {
  const { actor, isFetching } = useBackendActor();
  return useQuery({
    queryKey: ["audit-logs", distributorId],
    queryFn: async () => {
      if (!actor || !distributorId) return [];
      return actor.getAuditLogs(distributorId);
    },
    enabled: !!actor && !isFetching && !!distributorId,
  });
}
