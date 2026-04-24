import { u as useInternetIdentity, a as useBackendActor, b as useAppStore, c as useNavigate, r as reactExports, j as jsxRuntimeExports, P as Package, B as Button } from "./index-CQMQz8iM.js";
import { S as ShieldCheck } from "./shield-check-B0G-zOLE.js";
function LoginPage() {
  const { login, isAuthenticated, isLoggingIn, isInitializing, identity } = useInternetIdentity();
  const { actor } = useBackendActor();
  const { setCurrentUser } = useAppStore();
  const navigate = useNavigate();
  const [notFound, setNotFound] = reactExports.useState(false);
  const [checking, setChecking] = reactExports.useState(false);
  reactExports.useEffect(() => {
    if (!isAuthenticated || !actor || !identity) return;
    const principal = identity.getPrincipal().toText();
    setChecking(true);
    setNotFound(false);
    actor.getUserByPrincipal(principal).then((user) => {
      if (user) {
        setCurrentUser(user);
        navigate({ to: "/dashboard" });
      } else {
        setNotFound(true);
      }
    }).catch(() => setNotFound(true)).finally(() => setChecking(false));
  }, [isAuthenticated, actor, identity, setCurrentUser, navigate]);
  const loading = isInitializing || isLoggingIn || checking;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex min-h-screen items-center justify-center bg-[oklch(var(--sidebar))] p-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "pointer-events-none fixed inset-0 opacity-5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "h-full w-full",
        style: {
          backgroundImage: "linear-gradient(oklch(0.6 0.22 264) 1px, transparent 1px), linear-gradient(90deg, oklch(0.6 0.22 264) 1px, transparent 1px)",
          backgroundSize: "40px 40px"
        }
      }
    ) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative w-full max-w-sm", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl border border-[oklch(var(--sidebar-border))] bg-card p-8 shadow-2xl", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-6 flex flex-col items-center gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-14 w-14 items-center justify-center rounded-2xl bg-primary shadow-lg shadow-primary/30", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Package, { className: "h-7 w-7 text-primary-foreground" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-2xl font-bold text-foreground", children: "Negocio Livre" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 text-sm text-muted-foreground", children: "Distribution Management ERP" })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-6 border-t border-border" }),
        notFound ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "rounded-lg border border-destructive/30 bg-destructive/10 p-4 text-center",
            "data-ocid": "login.error_state",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-destructive", children: "Account not found" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 text-xs text-muted-foreground", children: "Your Internet Identity is not linked to any account. Contact your administrator." }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  variant: "ghost",
                  size: "sm",
                  className: "mt-3",
                  onClick: () => setNotFound(false),
                  "data-ocid": "login.try_again.button",
                  children: "Try again"
                }
              )
            ]
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-center text-sm text-muted-foreground", children: "Sign in securely using Internet Identity to access your distribution dashboard." }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              className: "w-full gap-2",
              size: "lg",
              onClick: login,
              disabled: loading || isAuthenticated,
              "data-ocid": "login.submit_button",
              children: [
                loading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-4 w-4 animate-spin rounded-full border-2 border-primary-foreground border-t-transparent" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldCheck, { className: "h-4 w-4" }),
                loading ? "Connecting…" : "Sign in with Internet Identity"
              ]
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "mt-4 text-center text-xs text-[oklch(var(--sidebar-foreground)/0.3)]", children: [
        "© ",
        (/* @__PURE__ */ new Date()).getFullYear(),
        ".",
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "a",
          {
            href: `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`,
            target: "_blank",
            rel: "noopener noreferrer",
            className: "hover:text-[oklch(var(--sidebar-foreground)/0.6)]",
            children: "Built with love using caffeine.ai"
          }
        )
      ] })
    ] })
  ] });
}
export {
  LoginPage as default
};
