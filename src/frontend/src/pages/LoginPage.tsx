import { Button } from "@/components/ui/button";
import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import { useNavigate } from "@tanstack/react-router";
import { Package, ShieldCheck } from "lucide-react";
import { useEffect, useState } from "react";
import { useBackendActor } from "../lib/backend";
import { useAppStore } from "../store/app-store";

export default function LoginPage() {
  const { login, isAuthenticated, isLoggingIn, isInitializing, identity } =
    useInternetIdentity();
  const { actor } = useBackendActor();
  const { setCurrentUser } = useAppStore();
  const navigate = useNavigate();
  const [notFound, setNotFound] = useState(false);
  const [checking, setChecking] = useState(false);

  // Once authenticated + actor ready, look up the user
  useEffect(() => {
    if (!isAuthenticated || !actor || !identity) return;
    const principal = identity.getPrincipal().toText();
    setChecking(true);
    setNotFound(false);
    actor
      .getUserByPrincipal(principal)
      .then((user) => {
        if (user) {
          setCurrentUser(user);
          navigate({ to: "/dashboard" });
        } else {
          setNotFound(true);
        }
      })
      .catch(() => setNotFound(true))
      .finally(() => setChecking(false));
  }, [isAuthenticated, actor, identity, setCurrentUser, navigate]);

  const loading = isInitializing || isLoggingIn || checking;

  return (
    <div className="flex min-h-screen items-center justify-center bg-[oklch(var(--sidebar))] p-4">
      {/* Background grid pattern */}
      <div className="pointer-events-none fixed inset-0 opacity-5">
        <div
          className="h-full w-full"
          style={{
            backgroundImage:
              "linear-gradient(oklch(0.6 0.22 264) 1px, transparent 1px), linear-gradient(90deg, oklch(0.6 0.22 264) 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />
      </div>

      <div className="relative w-full max-w-sm">
        {/* Card */}
        <div className="rounded-xl border border-[oklch(var(--sidebar-border))] bg-card p-8 shadow-2xl">
          {/* Logo */}
          <div className="mb-6 flex flex-col items-center gap-3">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary shadow-lg shadow-primary/30">
              <Package className="h-7 w-7 text-primary-foreground" />
            </div>
            <div className="text-center">
              <h1 className="font-display text-2xl font-bold text-foreground">
                Negocio Livre
              </h1>
              <p className="mt-1 text-sm text-muted-foreground">
                Distribution Management ERP
              </p>
            </div>
          </div>

          {/* Divider */}
          <div className="mb-6 border-t border-border" />

          {/* Content */}
          {notFound ? (
            <div
              className="rounded-lg border border-destructive/30 bg-destructive/10 p-4 text-center"
              data-ocid="login.error_state"
            >
              <p className="text-sm font-medium text-destructive">
                Account not found
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                Your Internet Identity is not linked to any account. Contact
                your administrator.
              </p>
              <Button
                variant="ghost"
                size="sm"
                className="mt-3"
                onClick={() => setNotFound(false)}
                data-ocid="login.try_again.button"
              >
                Try again
              </Button>
            </div>
          ) : (
            <div className="space-y-4">
              <p className="text-center text-sm text-muted-foreground">
                Sign in securely using Internet Identity to access your
                distribution dashboard.
              </p>

              <Button
                className="w-full gap-2"
                size="lg"
                onClick={login}
                disabled={loading || isAuthenticated}
                data-ocid="login.submit_button"
              >
                {loading ? (
                  <div className="h-4 w-4 animate-spin rounded-full border-2 border-primary-foreground border-t-transparent" />
                ) : (
                  <ShieldCheck className="h-4 w-4" />
                )}
                {loading ? "Connecting…" : "Sign in with Internet Identity"}
              </Button>
            </div>
          )}
        </div>

        {/* Footer */}
        <p className="mt-4 text-center text-xs text-[oklch(var(--sidebar-foreground)/0.3)]">
          © {new Date().getFullYear()}.{" "}
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[oklch(var(--sidebar-foreground)/0.6)]"
          >
            Built with love using caffeine.ai
          </a>
        </p>
      </div>
    </div>
  );
}
