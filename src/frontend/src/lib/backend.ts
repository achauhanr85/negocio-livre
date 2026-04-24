/**
 * Typed wrapper around the generated backend.ts.
 * Provides Result<T> unwrapping helpers and re-exports all types.
 */
import { useActor } from "@caffeineai/core-infrastructure";
import { createActor } from "../backend";
import type { backendInterface } from "../backend.d.ts";

export { PaymentStatus, PaymentType, UserRole } from "../backend";
export type {
  AuditLog,
  Customer,
  Distributor,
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
  TransferLineItem,
  User,
  Vendor,
} from "../backend";

// ---------------------------------------------------------------------------
// Actor hook — uses the generated createActor factory
// ---------------------------------------------------------------------------
export function useBackendActor() {
  return useActor<backendInterface>(createActor);
}

// ---------------------------------------------------------------------------
// Result helpers
// ---------------------------------------------------------------------------
export function unwrapOk<T>(
  result: { __kind__: "ok"; ok: T } | { __kind__: "err"; err: string },
): T {
  if (result.__kind__ === "ok") return result.ok;
  throw new Error(result.err);
}

export function isOk<T>(
  result: { __kind__: "ok"; ok: T } | { __kind__: "err"; err: string },
): result is { __kind__: "ok"; ok: T } {
  return result.__kind__ === "ok";
}

export function isErr<T>(
  result: { __kind__: "ok"; ok: T } | { __kind__: "err"; err: string },
): result is { __kind__: "err"; err: string } {
  return result.__kind__ === "err";
}
