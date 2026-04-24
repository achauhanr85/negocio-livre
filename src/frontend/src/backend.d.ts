import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export type Timestamp = bigint;
export type Result_2 = {
    __kind__: "ok";
    ok: Product;
} | {
    __kind__: "err";
    err: string;
};
export interface POLineItem {
    productId: string;
    quantity: bigint;
    unitCost: number;
}
export interface AuditLog {
    id: string;
    action: string;
    userId: UserId;
    distributorId: DistributorId;
    entityId: string;
    timestamp: Timestamp;
    details: string;
    entityType: string;
}
export interface SaleLineItem {
    lineTotal: number;
    productId: string;
    discount: number;
    quantity: bigint;
    unitPrice: number;
}
export type Result_5 = {
    __kind__: "ok";
    ok: Customer;
} | {
    __kind__: "err";
    err: string;
};
export type Result_1 = {
    __kind__: "ok";
    ok: User;
} | {
    __kind__: "err";
    err: string;
};
export type Result_4 = {
    __kind__: "ok";
    ok: Distributor;
} | {
    __kind__: "err";
    err: string;
};
export type Result_7 = {
    __kind__: "ok";
    ok: StockTransfer;
} | {
    __kind__: "err";
    err: string;
};
export interface PurchaseOrder {
    id: string;
    lineItems: Array<POLineItem>;
    createdBy: UserId;
    totalCost: number;
    distributorId: DistributorId;
    receivedAt: Timestamp;
    vendorId: string;
}
export interface Vendor {
    id: string;
    taxId: string;
    contact: string;
    name: string;
    createdAt: Timestamp;
    createdBy: UserId;
    distributorId: DistributorId;
    isActive: boolean;
    email: string;
    updatedAt: Timestamp;
    updatedBy: UserId;
    phone: string;
}
export interface MasterInventoryItem {
    avgUnitCost: number;
    productId: string;
    distributorId: DistributorId;
    totalQty: bigint;
}
export interface SplitPayment {
    creditAmount: number;
    bankAmount: number;
    cashAmount: number;
}
export type Result_6 = {
    __kind__: "ok";
    ok: PurchaseOrder;
} | {
    __kind__: "err";
    err: string;
};
export interface User {
    id: UserId;
    permissions: Array<string>;
    name: string;
    createdAt: Timestamp;
    createdBy: UserId;
    role: UserRole;
    distributorId: DistributorId;
    isActive: boolean;
    email: string;
    updatedAt: Timestamp;
    updatedBy: UserId;
    principalId: string;
}
export interface StaffInventory {
    id: string;
    productId: string;
    distributorId: DistributorId;
    updatedAt: Timestamp;
    quantity: bigint;
    staffUserId: UserId;
}
export interface Distributor {
    id: DistributorId;
    taxId: string;
    name: string;
    createdAt: Timestamp;
    createdBy: UserId;
    isActive: boolean;
    address: string;
    phone: string;
}
export interface HealthRecord {
    id: string;
    bmi: number;
    bmr: number;
    weight: number;
    height: number;
    bodyAge: number;
    bodyFatPct: number;
    visceralFat: number;
    createdBy: UserId;
    distributorId: DistributorId;
    recordedAt: Timestamp;
    muscleMass: number;
    customerId: string;
    trunkFat: number;
}
export interface StockTransfer {
    id: string;
    lineItems: Array<TransferLineItem>;
    fromWarehouse: string;
    note: string;
    createdAt: Timestamp;
    createdBy: UserId;
    distributorId: DistributorId;
    toStaffUserId: UserId;
}
export interface Sale {
    id: string;
    lineItems: Array<SaleLineItem>;
    total: number;
    paymentStatus: PaymentStatus;
    createdAt: Timestamp;
    createdBy: UserId;
    distributorId: DistributorId;
    updatedAt: Timestamp;
    updatedBy: UserId;
    discount: number;
    paymentType: PaymentType;
    customerId: string;
    staffUserId: UserId;
    splitDetails?: SplitPayment;
    subtotal: number;
}
export type Result_9 = {
    __kind__: "ok";
    ok: boolean;
} | {
    __kind__: "err";
    err: string;
};
export interface Customer {
    id: string;
    name: string;
    createdAt: Timestamp;
    createdBy: UserId;
    distributorId: DistributorId;
    isActive: boolean;
    email: string;
    updatedAt: Timestamp;
    updatedBy: UserId;
    phone: string;
}
export type UserId = string;
export type Result = {
    __kind__: "ok";
    ok: Vendor;
} | {
    __kind__: "err";
    err: string;
};
export type Result_3 = {
    __kind__: "ok";
    ok: Sale;
} | {
    __kind__: "err";
    err: string;
};
export interface TransferLineItem {
    productId: string;
    quantity: bigint;
}
export type Result_10 = {
    __kind__: "ok";
    ok: HealthRecord;
} | {
    __kind__: "err";
    err: string;
};
export type Result_8 = {
    __kind__: "ok";
    ok: bigint;
} | {
    __kind__: "err";
    err: string;
};
export type DistributorId = string;
export interface Product {
    id: string;
    sku: string;
    name: string;
    createdAt: Timestamp;
    createdBy: UserId;
    distributorId: DistributorId;
    isActive: boolean;
    category: string;
    unitCost: number;
}
export enum PaymentStatus {
    PartiallyPaid = "PartiallyPaid",
    Paid = "Paid",
    Pending = "Pending"
}
export enum PaymentType {
    Split = "Split",
    Bank = "Bank",
    Cash = "Cash",
    Credit = "Credit"
}
export enum UserRole {
    ProfileManager = "ProfileManager",
    Staff = "Staff",
    SuperAdmin = "SuperAdmin"
}
export interface backendInterface {
    addHealthRecord(r: HealthRecord): Promise<Result_10>;
    appendAuditLog(log: AuditLog): Promise<void>;
    checkFuzzyDuplicate(name: string, phone: string, distributorId: string): Promise<Array<[Customer, number]>>;
    createCustomer(c: Customer): Promise<Result_5>;
    createDistributor(d: Distributor): Promise<Result_4>;
    createProduct(p: Product): Promise<Result_2>;
    createSale(sale: Sale): Promise<Result_3>;
    createUser(u: User): Promise<Result_1>;
    createVendor(v: Vendor): Promise<Result>;
    deleteDistributor(id: string): Promise<Result_9>;
    deleteVendor(id: string, distributorId: string): Promise<Result_9>;
    exportCustomersCSV(distributorId: string): Promise<string>;
    exportInventoryCSV(distributorId: string): Promise<string>;
    exportSalesCSV(distributorId: string): Promise<string>;
    exportVendorsCSV(distributorId: string): Promise<string>;
    getAllStaffInventories(distributorId: string): Promise<Array<[string, Array<StaffInventory>]>>;
    getAuditLogs(distributorId: string): Promise<Array<AuditLog>>;
    getCustomer(id: string): Promise<Customer | null>;
    getCustomers(distributorId: string): Promise<Array<Customer>>;
    getDistributor(id: string): Promise<Distributor | null>;
    getDistributors(): Promise<Array<Distributor>>;
    getHealthRecords(customerId: string): Promise<Array<HealthRecord>>;
    getMasterInventory(distributorId: string): Promise<Array<MasterInventoryItem>>;
    getProducts(distributorId: string): Promise<Array<Product>>;
    getSale(id: string): Promise<Sale | null>;
    getSales(distributorId: string): Promise<Array<Sale>>;
    getStaffInventory(staffUserId: string): Promise<Array<StaffInventory>>;
    getStockTransfers(distributorId: string): Promise<Array<StockTransfer>>;
    getUser(id: string): Promise<User | null>;
    getUserByPrincipal(principalId: string): Promise<User | null>;
    getUsers(distributorId: string): Promise<Array<User>>;
    getVendors(distributorId: string): Promise<Array<Vendor>>;
    importCustomersCSV(data: string, distributorId: string, createdBy: string): Promise<Result_8>;
    importInventoryCSV(data: string, distributorId: string, createdBy: string): Promise<Result_8>;
    importSalesCSV(data: string, distributorId: string, createdBy: string): Promise<Result_8>;
    importVendorsCSV(data: string, distributorId: string, createdBy: string): Promise<Result_8>;
    issueStock(transfer: StockTransfer): Promise<Result_7>;
    receivePurchaseOrder(po: PurchaseOrder): Promise<Result_6>;
    updateCustomer(c: Customer): Promise<Result_5>;
    updateDistributor(d: Distributor): Promise<Result_4>;
    updatePaymentStatus(saleId: string, status: PaymentStatus, updatedBy: string): Promise<Result_3>;
    updateProduct(p: Product): Promise<Result_2>;
    updateUser(u: User): Promise<Result_1>;
    updateVendor(v: Vendor): Promise<Result>;
}
