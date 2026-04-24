import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import { Link, useNavigate, useRouter } from "@tanstack/react-router";
import {
  Activity,
  ArrowLeftRight,
  BarChart3,
  Building2,
  ChevronDown,
  ClipboardList,
  Home,
  Key,
  LogOut,
  Menu,
  Package,
  PackagePlus,
  ShoppingCart,
  Truck,
  Users,
  Warehouse,
  X,
} from "lucide-react";
import { useState } from "react";
import { useDistributors } from "../../hooks/useQueries";
import { useAppStore } from "../../store/app-store";
import { UserRole } from "../../types";

interface NavGroup {
  heading: string;
  items: {
    label: string;
    path: string;
    icon: React.ComponentType<{ className?: string }>;
    roles?: UserRole[];
  }[];
}

const NAV_GROUPS: NavGroup[] = [
  {
    heading: "Overview",
    items: [{ label: "Dashboard", path: "/dashboard", icon: Home }],
  },
  {
    heading: "Inventory",
    items: [
      { label: "Master Stock", path: "/inventory", icon: Warehouse },
      {
        label: "Receive PO",
        path: "/inventory/receive",
        icon: PackagePlus,
        roles: [UserRole.SuperAdmin, UserRole.ProfileManager],
      },
      {
        label: "Stock Issue",
        path: "/inventory/issue",
        icon: ArrowLeftRight,
        roles: [UserRole.SuperAdmin, UserRole.ProfileManager],
      },
      {
        label: "Reconciliation",
        path: "/inventory/reconciliation",
        icon: BarChart3,
        roles: [UserRole.SuperAdmin, UserRole.ProfileManager],
      },
    ],
  },
  {
    heading: "Sales",
    items: [
      { label: "Sales Terminal", path: "/sales/new", icon: ShoppingCart },
      { label: "Sales History", path: "/sales", icon: ClipboardList },
    ],
  },
  {
    heading: "Customers",
    items: [{ label: "Customer List", path: "/customers", icon: Users }],
  },
  {
    heading: "Vendors",
    items: [{ label: "Vendor Management", path: "/vendors", icon: Truck }],
  },
  {
    heading: "Admin",
    items: [
      {
        label: "Distributors",
        path: "/admin/distributors",
        icon: Building2,
        roles: [UserRole.SuperAdmin],
      },
      {
        label: "Users",
        path: "/admin/users",
        icon: Users,
        roles: [UserRole.SuperAdmin, UserRole.ProfileManager],
      },
      {
        label: "Access Allocation",
        path: "/admin/access",
        icon: Key,
        roles: [UserRole.SuperAdmin, UserRole.ProfileManager],
      },
      {
        label: "Audit Log",
        path: "/admin/audit",
        icon: Activity,
        roles: [UserRole.SuperAdmin, UserRole.ProfileManager],
      },
    ],
  },
];

function roleBadgeVariant(role: UserRole) {
  if (role === UserRole.SuperAdmin) return "default";
  if (role === UserRole.ProfileManager) return "secondary";
  return "outline";
}

interface AppLayoutProps {
  children: React.ReactNode;
}

export function AppLayout({ children }: AppLayoutProps) {
  const { currentUser, currentDistributorId, setCurrentDistributor, logout } =
    useAppStore();
  const { clear } = useInternetIdentity();
  const navigate = useNavigate();
  const router = useRouter();
  const pathname = router.state.location.pathname;
  const [mobileOpen, setMobileOpen] = useState(false);

  const { data: distributors = [] } = useDistributors();

  const currentDistributor = distributors.find(
    (d) => d.id === currentDistributorId,
  );

  const userRole = currentUser?.role ?? UserRole.Staff;

  function canSeeItem(roles?: UserRole[]) {
    if (!roles || roles.length === 0) return true;
    return roles.includes(userRole);
  }

  function handleLogout() {
    clear();
    logout();
    navigate({ to: "/login" });
  }

  const sidebarContent = (
    <div className="flex h-full flex-col">
      {/* Logo */}
      <div className="flex h-14 items-center gap-2.5 border-b border-[oklch(var(--sidebar-border))] px-4">
        <div className="flex h-7 w-7 items-center justify-center rounded-md bg-primary">
          <Package className="h-4 w-4 text-primary-foreground" />
        </div>
        <span className="font-display text-base font-bold text-[oklch(var(--sidebar-foreground))]">
          Negocio Livre
        </span>
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto py-3">
        {NAV_GROUPS.map((group) => {
          const visibleItems = group.items.filter((item) =>
            canSeeItem(item.roles),
          );
          if (visibleItems.length === 0) return null;
          return (
            <div key={group.heading} className="mb-3">
              <p className="px-4 pb-1 text-[10px] font-semibold uppercase tracking-widest text-[oklch(var(--sidebar-foreground)/0.4)]">
                {group.heading}
              </p>
              {visibleItems.map((item) => {
                const Icon = item.icon;
                const isActive =
                  item.path === "/dashboard"
                    ? pathname === "/dashboard" || pathname === "/"
                    : pathname.startsWith(item.path);
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={() => setMobileOpen(false)}
                    className={[
                      "flex items-center gap-3 px-4 py-2 text-sm transition-smooth",
                      isActive
                        ? "bg-[oklch(var(--sidebar-accent))] font-medium text-primary"
                        : "text-[oklch(var(--sidebar-foreground)/0.7)] hover:bg-[oklch(var(--sidebar-accent)/0.5)] hover:text-[oklch(var(--sidebar-foreground))]",
                    ].join(" ")}
                    data-ocid={`nav.${item.label.toLowerCase().replace(/\s+/g, "-")}.link`}
                  >
                    <Icon className="h-4 w-4 shrink-0" />
                    <span className="truncate">{item.label}</span>
                    {isActive && (
                      <div className="ml-auto h-1.5 w-1.5 rounded-full bg-primary" />
                    )}
                  </Link>
                );
              })}
            </div>
          );
        })}
      </nav>

      {/* User footer */}
      <div className="border-t border-[oklch(var(--sidebar-border))] p-3">
        <div className="flex items-center gap-2.5 rounded-md px-2 py-1.5">
          <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary/20 text-xs font-bold text-primary">
            {currentUser?.name?.charAt(0).toUpperCase() ?? "?"}
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-xs font-medium text-[oklch(var(--sidebar-foreground))]">
              {currentUser?.name ?? "Unknown"}
            </p>
            <Badge
              variant={roleBadgeVariant(userRole)}
              className="mt-0.5 h-4 px-1.5 text-[9px]"
            >
              {userRole}
            </Badge>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      {/* Desktop Sidebar */}
      <aside className="hidden w-56 shrink-0 flex-col border-r border-[oklch(var(--sidebar-border))] bg-[oklch(var(--sidebar))] lg:flex">
        {sidebarContent}
      </aside>

      {/* Mobile Sidebar Overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/60 lg:hidden"
          onClick={() => setMobileOpen(false)}
          onKeyDown={(e) => e.key === "Escape" && setMobileOpen(false)}
          role="button"
          tabIndex={-1}
          aria-label="Close sidebar overlay"
        />
      )}
      <aside
        className={[
          "fixed inset-y-0 left-0 z-50 w-56 flex-col border-r border-[oklch(var(--sidebar-border))] bg-[oklch(var(--sidebar))] transition-transform duration-300 lg:hidden",
          mobileOpen ? "flex translate-x-0" : "flex -translate-x-full",
        ].join(" ")}
      >
        <button
          type="button"
          className="absolute right-3 top-3 rounded-md p-1 text-[oklch(var(--sidebar-foreground)/0.6)] hover:text-[oklch(var(--sidebar-foreground))]"
          onClick={() => setMobileOpen(false)}
          aria-label="Close sidebar"
        >
          <X className="h-4 w-4" />
        </button>
        {sidebarContent}
      </aside>

      {/* Main Column */}
      <div className="flex min-w-0 flex-1 flex-col overflow-hidden">
        {/* Top Navbar */}
        <header className="flex h-14 shrink-0 items-center gap-3 border-b border-border bg-card px-4 shadow-sm">
          <button
            type="button"
            className="rounded-md p-1.5 text-muted-foreground hover:bg-muted hover:text-foreground lg:hidden"
            onClick={() => setMobileOpen(true)}
            aria-label="Open sidebar"
            data-ocid="nav.sidebar_toggle.button"
          >
            <Menu className="h-5 w-5" />
          </button>

          {/* Distributor Switcher — only SuperAdmin sees dropdown */}
          {userRole === UserRole.SuperAdmin ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="outline"
                  size="sm"
                  className="gap-1.5 font-medium"
                  data-ocid="nav.distributor_switcher.select"
                >
                  <Building2 className="h-3.5 w-3.5 text-primary" />
                  <span className="max-w-[140px] truncate">
                    {currentDistributor?.name ?? "Select Distributor"}
                  </span>
                  <ChevronDown className="h-3.5 w-3.5 text-muted-foreground" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" className="w-52">
                <DropdownMenuLabel>Switch Distributor</DropdownMenuLabel>
                <DropdownMenuSeparator />
                {distributors.map((d) => (
                  <DropdownMenuItem
                    key={d.id}
                    onClick={() => setCurrentDistributor(d.id)}
                    className={
                      d.id === currentDistributorId
                        ? "bg-muted font-medium"
                        : ""
                    }
                    data-ocid="nav.distributor.item"
                  >
                    <Building2 className="mr-2 h-3.5 w-3.5" />
                    {d.name}
                  </DropdownMenuItem>
                ))}
                {distributors.length === 0 && (
                  <DropdownMenuItem disabled>No distributors</DropdownMenuItem>
                )}
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <div className="flex items-center gap-1.5 text-sm font-medium text-foreground">
              <Building2 className="h-3.5 w-3.5 text-primary" />
              <span className="max-w-[160px] truncate">
                {currentDistributor?.name ?? "—"}
              </span>
            </div>
          )}

          <div className="flex-1" />

          {/* User + Logout */}
          <div className="flex items-center gap-2">
            <span className="hidden text-sm font-medium text-foreground sm:block">
              {currentUser?.name ?? "—"}
            </span>
            <Button
              variant="ghost"
              size="sm"
              onClick={handleLogout}
              className="gap-1.5 text-muted-foreground hover:text-destructive"
              data-ocid="nav.logout.button"
            >
              <LogOut className="h-4 w-4" />
              <span className="hidden sm:block">Logout</span>
            </Button>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto bg-background p-4 md:p-6">
          {children}
        </main>
      </div>
    </div>
  );
}
