// Re-export backend types directly — backend.ts is the source of truth
export type {
  AuditLog,
  Customer,
  Distributor,
  DistributorId,
  HealthRecord,
  MasterInventoryItem,
  POLineItem,
  Product,
  PurchaseOrder,
  Sale,
  SaleLineItem,
  SplitPayment,
  StaffInventory,
  StockTransfer,
  Timestamp,
  TransferLineItem,
  User,
  UserId,
  Vendor,
} from "../backend";

export { PaymentStatus, PaymentType, UserRole } from "../backend";

// Convenience type aliases
export type RoleName = "SuperAdmin" | "ProfileManager" | "Staff";

export interface NavItem {
  label: string;
  path: string;
  icon: string;
  roles?: RoleName[];
}

export interface StatCard {
  label: string;
  value: string | number;
  icon: string;
  trend?: string;
}
