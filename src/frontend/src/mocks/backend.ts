import type { backendInterface, Customer, Distributor, User, Product, Sale, Vendor, HealthRecord, StockTransfer, PurchaseOrder, AuditLog, MasterInventoryItem, StaffInventory } from "../backend";
import { PaymentStatus, PaymentType, UserRole } from "../backend";

const now = BigInt(Date.now()) * BigInt(1_000_000);

const dist1: Distributor = {
  id: "dist-001",
  name: "Distribuidora Alpha Ltda",
  taxId: "12.345.678/0001-99",
  address: "Rua das Flores, 123, São Paulo, SP",
  phone: "+55 11 9999-0001",
  isActive: true,
  createdAt: now,
  createdBy: "user-001",
};

const dist2: Distributor = {
  id: "dist-002",
  name: "Distribuidora Beta S.A.",
  taxId: "98.765.432/0001-11",
  address: "Av. Paulista, 456, São Paulo, SP",
  phone: "+55 11 9999-0002",
  isActive: true,
  createdAt: now,
  createdBy: "user-001",
};

const users: User[] = [
  {
    id: "user-001",
    name: "Carlos Silva",
    email: "carlos@negociolivre.com",
    role: UserRole.SuperAdmin,
    distributorId: "dist-001",
    permissions: ["all"],
    isActive: true,
    principalId: "principal-001",
    createdAt: now,
    createdBy: "user-001",
    updatedAt: now,
    updatedBy: "user-001",
  },
  {
    id: "user-002",
    name: "Ana Rodrigues",
    email: "ana@distribuidora-alpha.com",
    role: UserRole.ProfileManager,
    distributorId: "dist-001",
    permissions: ["inventory", "sales", "customers"],
    isActive: true,
    principalId: "principal-002",
    createdAt: now,
    createdBy: "user-001",
    updatedAt: now,
    updatedBy: "user-001",
  },
  {
    id: "user-003",
    name: "João Ferreira",
    email: "joao@distribuidora-alpha.com",
    role: UserRole.Staff,
    distributorId: "dist-001",
    permissions: ["sales", "customers"],
    isActive: true,
    principalId: "principal-003",
    createdAt: now,
    createdBy: "user-001",
    updatedAt: now,
    updatedBy: "user-001",
  },
];

const products: Product[] = [
  {
    id: "prod-001",
    sku: "SUP-001",
    name: "Proteína Whey 1kg",
    category: "Suplementos",
    unitCost: 85.0,
    distributorId: "dist-001",
    isActive: true,
    createdAt: now,
    createdBy: "user-001",
  },
  {
    id: "prod-002",
    sku: "SUP-002",
    name: "Creatina 300g",
    category: "Suplementos",
    unitCost: 45.0,
    distributorId: "dist-001",
    isActive: true,
    createdAt: now,
    createdBy: "user-001",
  },
  {
    id: "prod-003",
    sku: "VIT-001",
    name: "Vitamina D3 60 caps",
    category: "Vitaminas",
    unitCost: 32.0,
    distributorId: "dist-001",
    isActive: true,
    createdAt: now,
    createdBy: "user-001",
  },
];

const customers: Customer[] = [
  {
    id: "cust-001",
    name: "Maria Santos",
    email: "maria@email.com",
    phone: "+55 11 98765-4321",
    distributorId: "dist-001",
    isActive: true,
    createdAt: now,
    createdBy: "user-003",
    updatedAt: now,
    updatedBy: "user-003",
  },
  {
    id: "cust-002",
    name: "Pedro Alves",
    email: "pedro@email.com",
    phone: "+55 11 91234-5678",
    distributorId: "dist-001",
    isActive: true,
    createdAt: now,
    createdBy: "user-003",
    updatedAt: now,
    updatedBy: "user-003",
  },
];

const sales: Sale[] = [
  {
    id: "sale-001",
    customerId: "cust-001",
    staffUserId: "user-003",
    distributorId: "dist-001",
    lineItems: [
      { productId: "prod-001", quantity: BigInt(2), unitPrice: 95.0, discount: 0, lineTotal: 190.0 },
    ],
    subtotal: 190.0,
    discount: 0,
    total: 190.0,
    paymentType: PaymentType.Cash,
    paymentStatus: PaymentStatus.Paid,
    createdAt: now,
    createdBy: "user-003",
    updatedAt: now,
    updatedBy: "user-003",
  },
  {
    id: "sale-002",
    customerId: "cust-002",
    staffUserId: "user-003",
    distributorId: "dist-001",
    lineItems: [
      { productId: "prod-002", quantity: BigInt(1), unitPrice: 52.0, discount: 5, lineTotal: 47.0 },
      { productId: "prod-003", quantity: BigInt(2), unitPrice: 38.0, discount: 0, lineTotal: 76.0 },
    ],
    subtotal: 123.0,
    discount: 5,
    total: 118.0,
    paymentType: PaymentType.Credit,
    paymentStatus: PaymentStatus.Pending,
    createdAt: now,
    createdBy: "user-003",
    updatedAt: now,
    updatedBy: "user-003",
  },
];

const vendors: Vendor[] = [
  {
    id: "vend-001",
    name: "NutriMax Indústria",
    email: "vendas@nutrimax.com",
    phone: "+55 11 3333-0001",
    taxId: "11.222.333/0001-44",
    contact: "Roberto Lima",
    distributorId: "dist-001",
    isActive: true,
    createdAt: now,
    createdBy: "user-001",
    updatedAt: now,
    updatedBy: "user-001",
  },
];

const masterInventory: MasterInventoryItem[] = [
  { productId: "prod-001", distributorId: "dist-001", totalQty: BigInt(150), avgUnitCost: 85.0 },
  { productId: "prod-002", distributorId: "dist-001", totalQty: BigInt(80), avgUnitCost: 45.0 },
  { productId: "prod-003", distributorId: "dist-001", totalQty: BigInt(200), avgUnitCost: 32.0 },
];

const staffInventoryItems: StaffInventory[] = [
  { id: "si-001", staffUserId: "user-003", productId: "prod-001", distributorId: "dist-001", quantity: BigInt(20), updatedAt: now },
  { id: "si-002", staffUserId: "user-003", productId: "prod-002", distributorId: "dist-001", quantity: BigInt(10), updatedAt: now },
];

const healthRecords: HealthRecord[] = [
  {
    id: "hr-001",
    customerId: "cust-001",
    distributorId: "dist-001",
    weight: 68.5,
    height: 1.65,
    bmi: 25.2,
    bmr: 1520,
    bodyFatPct: 22.5,
    visceralFat: 8,
    bodyAge: 35,
    trunkFat: 19.0,
    muscleMass: 43.2,
    recordedAt: now,
    createdBy: "user-003",
  },
];

const stockTransfers: StockTransfer[] = [
  {
    id: "st-001",
    fromWarehouse: "main",
    toStaffUserId: "user-003",
    distributorId: "dist-001",
    note: "Estoque semanal para João",
    lineItems: [
      { productId: "prod-001", quantity: BigInt(20) },
      { productId: "prod-002", quantity: BigInt(10) },
    ],
    createdAt: now,
    createdBy: "user-002",
  },
];

const auditLogs: AuditLog[] = [
  {
    id: "al-001",
    action: "CREATE_SALE",
    userId: "user-003",
    distributorId: "dist-001",
    entityId: "sale-001",
    entityType: "Sale",
    details: "Nova venda criada - R$ 190,00",
    timestamp: now,
  },
];

export const mockBackend: backendInterface = {
  addHealthRecord: async (r) => ({ __kind__: "ok", ok: r }),
  appendAuditLog: async () => undefined,
  checkFuzzyDuplicate: async () => [],
  createCustomer: async (c) => ({ __kind__: "ok", ok: c }),
  createDistributor: async (d) => ({ __kind__: "ok", ok: d }),
  createProduct: async (p) => ({ __kind__: "ok", ok: p }),
  createSale: async (s) => ({ __kind__: "ok", ok: s }),
  createUser: async (u) => ({ __kind__: "ok", ok: u }),
  createVendor: async (v) => ({ __kind__: "ok", ok: v }),
  deleteDistributor: async () => ({ __kind__: "ok", ok: true }),
  deleteVendor: async () => ({ __kind__: "ok", ok: true }),
  exportCustomersCSV: async () => "id,name,email,phone\ncust-001,Maria Santos,maria@email.com,+55 11 98765-4321",
  exportInventoryCSV: async () => "productId,qty\nprod-001,150",
  exportSalesCSV: async () => "id,total\nsale-001,190.00",
  exportVendorsCSV: async () => "id,name\nvend-001,NutriMax",
  getAllStaffInventories: async () => [["user-003", staffInventoryItems]],
  getAuditLogs: async () => auditLogs,
  getCustomer: async (id) => customers.find((c) => c.id === id) ?? null,
  getCustomers: async () => customers,
  getDistributor: async (id) => [dist1, dist2].find((d) => d.id === id) ?? null,
  getDistributors: async () => [dist1, dist2],
  getHealthRecords: async () => healthRecords,
  getMasterInventory: async () => masterInventory,
  getProducts: async () => products,
  getSale: async (id) => sales.find((s) => s.id === id) ?? null,
  getSales: async () => sales,
  getStaffInventory: async () => staffInventoryItems,
  getStockTransfers: async () => stockTransfers,
  getUser: async (id) => users.find((u) => u.id === id) ?? null,
  getUserByPrincipal: async () => users[0],
  getUsers: async () => users,
  getVendors: async () => vendors,
  importCustomersCSV: async () => ({ __kind__: "ok", ok: BigInt(2) }),
  importInventoryCSV: async () => ({ __kind__: "ok", ok: BigInt(3) }),
  importSalesCSV: async () => ({ __kind__: "ok", ok: BigInt(2) }),
  importVendorsCSV: async () => ({ __kind__: "ok", ok: BigInt(1) }),
  issueStock: async (t) => ({ __kind__: "ok", ok: t }),
  receivePurchaseOrder: async (po) => ({ __kind__: "ok", ok: po }),
  updateCustomer: async (c) => ({ __kind__: "ok", ok: c }),
  updateDistributor: async (d) => ({ __kind__: "ok", ok: d }),
  updatePaymentStatus: async (id, status) => ({ __kind__: "ok", ok: { ...sales[0], id, paymentStatus: status } }),
  updateProduct: async (p) => ({ __kind__: "ok", ok: p }),
  updateUser: async (u) => ({ __kind__: "ok", ok: u }),
  updateVendor: async (v) => ({ __kind__: "ok", ok: v }),
};
