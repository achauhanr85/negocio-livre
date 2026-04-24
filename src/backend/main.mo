import List "mo:core/List";
import TenantTypes "types/tenant";
import InventoryTypes "types/inventory";
import SalesTypes "types/sales";
import CustomerTypes "types/customers";
import AuditTypes "types/audit";
import TenantApi "mixins/tenant-api";
import InventoryApi "mixins/inventory-api";
import SalesApi "mixins/sales-api";
import CustomersApi "mixins/customers-api";
import AuditApi "mixins/audit-api";

actor {
  // --- Tenant state ---
  let distributors = List.empty<TenantTypes.Distributor>();
  let users = List.empty<TenantTypes.User>();

  // --- Inventory state ---
  let vendors = List.empty<InventoryTypes.Vendor>();
  let products = List.empty<InventoryTypes.Product>();
  let inventoryBatches = List.empty<InventoryTypes.InventoryBatch>();
  let purchaseOrders = List.empty<InventoryTypes.PurchaseOrder>();
  let staffInventories = List.empty<InventoryTypes.StaffInventory>();
  let stockTransfers = List.empty<InventoryTypes.StockTransfer>();

  // --- Sales state ---
  let sales = List.empty<SalesTypes.Sale>();

  // --- Customer / Health state ---
  let customers = List.empty<CustomerTypes.Customer>();
  let healthRecords = List.empty<CustomerTypes.HealthRecord>();

  // --- Audit state ---
  let auditLogs = List.empty<AuditTypes.AuditLog>();

  // --- Mixins ---
  include TenantApi(distributors, users);
  include InventoryApi(vendors, products, inventoryBatches, purchaseOrders, staffInventories, stockTransfers, auditLogs);
  include SalesApi(sales, staffInventories);
  include CustomersApi(customers, healthRecords);
  include AuditApi(auditLogs);
};
