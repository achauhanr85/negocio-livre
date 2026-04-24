import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import {
  Navigate,
  RouterProvider,
  createMemoryHistory,
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router";
import { Suspense, lazy } from "react";
import { AppLayout } from "./components/layout/AppLayout";
import { useAppStore } from "./store/app-store";
import { UserRole } from "./types";

// Lazy pages
const LoginPage = lazy(() => import("./pages/LoginPage"));
const DashboardPage = lazy(() => import("./pages/DashboardPage"));
const DistributorsPage = lazy(() => import("./pages/admin/DistributorsPage"));
const UsersPage = lazy(() => import("./pages/admin/UsersPage"));
const AccessAllocationPage = lazy(
  () => import("./pages/admin/AccessAllocationPage"),
);
const AuditLogPage = lazy(() => import("./pages/admin/AuditLogPage"));
const VendorPage = lazy(() => import("./pages/vendors/VendorPage"));
const MasterInventoryPage = lazy(
  () => import("./pages/inventory/MasterInventoryPage"),
);
const ReceivePOPage = lazy(() => import("./pages/inventory/ReceivePOPage"));
const StockIssuePage = lazy(() => import("./pages/inventory/StockIssuePage"));
const ReconciliationPage = lazy(
  () => import("./pages/inventory/ReconciliationPage"),
);
const SalesHistoryPage = lazy(() => import("./pages/sales/SalesHistoryPage"));
const SalesTerminalPage = lazy(() => import("./pages/sales/SalesTerminalPage"));
const CustomerListPage = lazy(
  () => import("./pages/customers/CustomerListPage"),
);
const CustomerDetailPage = lazy(
  () => import("./pages/customers/CustomerDetailPage"),
);

function PageLoading() {
  return (
    <div className="flex h-full min-h-[60vh] items-center justify-center">
      <div className="h-7 w-7 animate-spin rounded-full border-[3px] border-primary border-t-transparent" />
    </div>
  );
}

// Protected wrapper
function Protected({
  children,
  allowedRoles,
}: { children: React.ReactNode; allowedRoles?: UserRole[] }) {
  const { isAuthenticated, isInitializing } = useInternetIdentity();
  const { currentUser } = useAppStore();

  if (isInitializing) return <PageLoading />;
  if (!isAuthenticated || !currentUser) return <Navigate to="/login" />;

  if (
    allowedRoles &&
    currentUser.role &&
    !allowedRoles.includes(currentUser.role)
  ) {
    return <Navigate to="/dashboard" />;
  }

  return <>{children}</>;
}

// Root route
const rootRoute = createRootRoute({
  component: () => (
    <Suspense fallback={<PageLoading />}>
      <RouterOutlet />
    </Suspense>
  ),
});

function RouterOutlet() {
  // rendered by child routes
  return null;
}

// ---------------------------------------------------------------------------
// Route definitions
// ---------------------------------------------------------------------------
const loginRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/login",
  component: () => (
    <Suspense fallback={<PageLoading />}>
      <LoginPage />
    </Suspense>
  ),
});

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: () => <Navigate to="/dashboard" />,
});

const dashboardRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/dashboard",
  component: () => (
    <Protected>
      <AppLayout>
        <Suspense fallback={<PageLoading />}>
          <DashboardPage />
        </Suspense>
      </AppLayout>
    </Protected>
  ),
});

// Inventory routes
const inventoryRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/inventory",
  component: () => (
    <Protected>
      <Suspense fallback={<PageLoading />}>
        <MasterInventoryPage />
      </Suspense>
    </Protected>
  ),
});

const inventoryReceiveRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/inventory/receive",
  component: () => (
    <Protected allowedRoles={[UserRole.SuperAdmin, UserRole.ProfileManager]}>
      <Suspense fallback={<PageLoading />}>
        <ReceivePOPage />
      </Suspense>
    </Protected>
  ),
});

const inventoryIssueRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/inventory/issue",
  component: () => (
    <Protected allowedRoles={[UserRole.SuperAdmin, UserRole.ProfileManager]}>
      <Suspense fallback={<PageLoading />}>
        <StockIssuePage />
      </Suspense>
    </Protected>
  ),
});

const inventoryReconciliationRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/inventory/reconciliation",
  component: () => (
    <Protected allowedRoles={[UserRole.SuperAdmin, UserRole.ProfileManager]}>
      <Suspense fallback={<PageLoading />}>
        <ReconciliationPage />
      </Suspense>
    </Protected>
  ),
});

// Sales routes
const salesRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/sales",
  component: () => (
    <Protected>
      <Suspense fallback={<PageLoading />}>
        <SalesHistoryPage />
      </Suspense>
    </Protected>
  ),
});

const salesNewRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/sales/new",
  component: () => (
    <Protected>
      <Suspense fallback={<PageLoading />}>
        <SalesTerminalPage />
      </Suspense>
    </Protected>
  ),
});

// Customers
const customersRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/customers",
  component: () => (
    <Protected>
      <Suspense fallback={<PageLoading />}>
        <CustomerListPage />
      </Suspense>
    </Protected>
  ),
});

const customerDetailRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/customers/$id",
  component: () => (
    <Protected>
      <Suspense fallback={<PageLoading />}>
        <CustomerDetailPage />
      </Suspense>
    </Protected>
  ),
});

// Vendors
const vendorsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/vendors",
  component: () => (
    <Protected allowedRoles={[UserRole.SuperAdmin, UserRole.ProfileManager]}>
      <Suspense fallback={<PageLoading />}>
        <VendorPage />
      </Suspense>
    </Protected>
  ),
});

// Admin routes
const adminDistributorsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/admin/distributors",
  component: () => (
    <Protected allowedRoles={[UserRole.SuperAdmin]}>
      <Suspense fallback={<PageLoading />}>
        <DistributorsPage />
      </Suspense>
    </Protected>
  ),
});

const adminUsersRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/admin/users",
  component: () => (
    <Protected allowedRoles={[UserRole.SuperAdmin, UserRole.ProfileManager]}>
      <Suspense fallback={<PageLoading />}>
        <UsersPage />
      </Suspense>
    </Protected>
  ),
});

const adminAccessRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/admin/access",
  component: () => (
    <Protected allowedRoles={[UserRole.SuperAdmin, UserRole.ProfileManager]}>
      <Suspense fallback={<PageLoading />}>
        <AccessAllocationPage />
      </Suspense>
    </Protected>
  ),
});

const adminAuditRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/admin/audit",
  component: () => (
    <Protected allowedRoles={[UserRole.SuperAdmin, UserRole.ProfileManager]}>
      <Suspense fallback={<PageLoading />}>
        <AuditLogPage />
      </Suspense>
    </Protected>
  ),
});

// ---------------------------------------------------------------------------
// Router
// ---------------------------------------------------------------------------
const routeTree = rootRoute.addChildren([
  loginRoute,
  indexRoute,
  dashboardRoute,
  inventoryRoute,
  inventoryReceiveRoute,
  inventoryIssueRoute,
  inventoryReconciliationRoute,
  salesRoute,
  salesNewRoute,
  customersRoute,
  customerDetailRoute,
  vendorsRoute,
  adminDistributorsRoute,
  adminUsersRoute,
  adminAccessRoute,
  adminAuditRoute,
]);

const router = createRouter({
  routeTree,
  history: createMemoryHistory({ initialEntries: [window.location.pathname] }),
});

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return <RouterProvider router={router} />;
}
