import { j as jsxRuntimeExports, D as cn, c as useNavigate, b as useAppStore, h as useUsers, e as useProducts, J as useMasterInventory, N as useIssueStock, t as UserRole, r as reactExports, p as AppLayout, B as Button } from "./index-CQMQz8iM.js";
import { I as Input } from "./input-zoFFgr0h.js";
import { L as Label } from "./label-Dok3hDam.js";
import { S as Skeleton } from "./skeleton-BcdtOJ2v.js";
import { u as ue } from "./index-Blq14MFr.js";
import { A as ArrowLeft } from "./arrow-left-FjoYK2-v.js";
import { T as Trash2 } from "./trash-2-B9L2tO1v.js";
import { P as Plus } from "./plus-AGvCtS9q.js";
import { P as Printer } from "./printer-BQiusCAQ.js";
function Textarea({ className, ...props }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "textarea",
    {
      "data-slot": "textarea",
      className: cn(
        "border-input placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive dark:bg-input/30 flex field-sizing-content min-h-16 w-full rounded-md border bg-transparent px-3 py-2 text-base shadow-xs transition-[color,box-shadow] outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
        className
      ),
      ...props
    }
  );
}
function newLine() {
  return { productId: "", quantity: "" };
}
function TransferNotePanel({
  transfer,
  staffName,
  products,
  onClose
}) {
  const productMap = new Map(products.map((p) => [p.id, p]));
  const printRef = reactExports.useRef(null);
  function handlePrint() {
    if (!printRef.current) return;
    const html = printRef.current.innerHTML;
    const win = window.open("", "_blank");
    if (!win) return;
    win.document.write(`
      <html><head><title>Internal Transfer Note</title>
      <style>
        body { font-family: sans-serif; padding: 32px; }
        table { width: 100%; border-collapse: collapse; margin-top: 16px; }
        th, td { text-align: left; padding: 8px 12px; border: 1px solid #ddd; }
        th { background: #f5f5f5; }
        .footer { margin-top: 40px; font-size: 12px; color: #666; }
      </style></head>
      <body>${html}</body></html>
    `);
    win.document.close();
    win.print();
  }
  const date = new Date(
    Number(transfer.createdAt) / 1e6
  ).toLocaleString();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "card-elevated rounded-lg p-6 space-y-4 border-2 border-primary/20",
      "data-ocid": "stock-issue.transfer_note",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-lg font-display font-bold text-foreground", children: "Internal Transfer Note" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground mt-0.5", children: [
              "Reference: ",
              transfer.id.slice(0, 8).toUpperCase()
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              size: "sm",
              variant: "outline",
              onClick: handlePrint,
              "data-ocid": "stock-issue.print_button",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Printer, { className: "w-4 h-4 mr-1" }),
                " Print"
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { ref: printRef, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-x-4 gap-y-1 text-sm", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Date:" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium", children: date }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "From:" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium", children: "Main Warehouse" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "To:" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium", children: staffName }),
            transfer.note && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Note:" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium", children: transfer.note })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm mt-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-b border-border bg-muted/40", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-3 py-2 font-semibold text-muted-foreground", children: "Product" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-3 py-2 font-semibold text-muted-foreground", children: "SKU" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-right px-3 py-2 font-semibold text-muted-foreground", children: "Qty Transferred" })
            ] }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { className: "divide-y divide-border", children: transfer.lineItems.map((item, i) => {
              const product = productMap.get(item.productId);
              return (
                // biome-ignore lint/suspicious/noArrayIndexKey: read-only display rows
                /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2 font-medium", children: (product == null ? void 0 : product.name) ?? item.productId }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2 font-mono text-xs text-muted-foreground", children: (product == null ? void 0 : product.sku) ?? "—" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2 text-right font-semibold tabular-nums", children: Number(item.quantity) })
                ] }, i)
              );
            }) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-6", children: "Generated by Negocio Livre" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            variant: "outline",
            onClick: onClose,
            className: "w-full sm:w-auto",
            "data-ocid": "stock-issue.close_note_button",
            children: "Close & Issue Another"
          }
        )
      ]
    }
  );
}
function StockIssuePage() {
  const navigate = useNavigate();
  const { currentDistributorId, currentUser } = useAppStore();
  const { data: allUsers = [], isLoading: usersLoading } = useUsers(currentDistributorId);
  const { data: products = [], isLoading: productsLoading } = useProducts(currentDistributorId);
  const { data: masterInventory = [], isLoading: invLoading } = useMasterInventory(currentDistributorId);
  const issueStock = useIssueStock();
  const staffUsers = allUsers.filter(
    (u) => u.role === UserRole.Staff && u.isActive
  );
  const invMap = new Map(
    masterInventory.map((m) => [m.productId, Number(m.totalQty)])
  );
  const [staffUserId, setStaffUserId] = reactExports.useState("");
  const [lines, setLines] = reactExports.useState([newLine()]);
  const [note, setNote] = reactExports.useState("");
  const [completedTransfer, setCompletedTransfer] = reactExports.useState(null);
  const isLoading = usersLoading || productsLoading || invLoading;
  function updateLine(idx, field, value) {
    setLines(
      (prev) => prev.map((l, i) => i === idx ? { ...l, [field]: value } : l)
    );
  }
  function addLine() {
    setLines((prev) => [...prev, newLine()]);
  }
  function removeLine(idx) {
    setLines((prev) => prev.filter((_, i) => i !== idx));
  }
  async function handleSubmit(e) {
    e.preventDefault();
    if (!currentDistributorId || !currentUser) return;
    if (!staffUserId) {
      ue.error("Please select a staff member.");
      return;
    }
    const validLines = lines.filter((l) => l.productId && l.quantity);
    if (validLines.length === 0) {
      ue.error("Add at least one line item.");
      return;
    }
    for (const l of validLines) {
      const available = invMap.get(l.productId) ?? 0;
      const requested = Number.parseInt(l.quantity, 10) || 0;
      if (requested > available) {
        const product = products.find((p) => p.id === l.productId);
        ue.error(
          `Insufficient stock for ${(product == null ? void 0 : product.name) ?? l.productId}. Available: ${available}`
        );
        return;
      }
    }
    const now = BigInt(Date.now()) * BigInt(1e6);
    const transfer = {
      id: crypto.randomUUID(),
      fromWarehouse: "MASTER",
      toStaffUserId: staffUserId,
      distributorId: currentDistributorId,
      createdBy: currentUser.id,
      createdAt: now,
      note,
      lineItems: validLines.map((l) => ({
        productId: l.productId,
        quantity: BigInt(Math.round(Number.parseFloat(l.quantity)))
      }))
    };
    try {
      const result = await issueStock.mutateAsync(transfer);
      ue.success("Stock issued successfully!");
      setCompletedTransfer(result ?? transfer);
    } catch (err) {
      ue.error(
        err instanceof Error ? err.message : "Failed to issue stock."
      );
    }
  }
  function resetForm() {
    setCompletedTransfer(null);
    setStaffUserId("");
    setLines([newLine()]);
    setNote("");
  }
  const selectedStaff = staffUsers.find((u) => u.id === staffUserId);
  if (completedTransfer) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(AppLayout, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 sm:p-6 max-w-3xl mx-auto space-y-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          variant: "ghost",
          size: "sm",
          onClick: () => navigate({ to: "/inventory" }),
          "data-ocid": "stock-issue.back_button",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "w-4 h-4 mr-1" }),
            " Back to Inventory"
          ]
        }
      ) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        TransferNotePanel,
        {
          transfer: completedTransfer,
          staffName: (selectedStaff == null ? void 0 : selectedStaff.name) ?? staffUserId,
          products,
          onClose: resetForm
        }
      )
    ] }) });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(AppLayout, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 sm:p-6 max-w-3xl mx-auto space-y-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          variant: "ghost",
          size: "sm",
          onClick: () => navigate({ to: "/inventory" }),
          "data-ocid": "stock-issue.back_button",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "w-4 h-4 mr-1" }),
            " Back"
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "h1",
          {
            className: "text-2xl font-display font-bold text-foreground",
            "data-ocid": "stock-issue.page",
            children: "Stock Issue"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Transfer from Main Warehouse to Staff Sub-Inventory" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, className: "space-y-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card-elevated rounded-lg p-4 space-y-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-semibold text-foreground", children: "Staff Member" }),
        isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-9 w-full" }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "staff-select", children: "Select Staff *" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "select",
            {
              id: "staff-select",
              className: "w-full h-9 rounded-md border border-input bg-background px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring",
              value: staffUserId,
              onChange: (e) => setStaffUserId(e.target.value),
              "data-ocid": "stock-issue.staff_select",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "", children: "— Select staff member —" }),
                staffUsers.map((u) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: u.id, children: u.name }, u.id))
              ]
            }
          ),
          staffUsers.length === 0 && !isLoading && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "No staff users found for this distributor." })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card-elevated rounded-lg p-4 space-y-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-semibold text-foreground", children: "Items to Transfer" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-b border-border", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left pb-2 font-medium text-muted-foreground", children: "Product" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-right pb-2 font-medium text-muted-foreground w-24", children: "Available" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-right pb-2 font-medium text-muted-foreground w-28", children: "Qty to Send" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "w-10" })
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { className: "divide-y divide-border", children: lines.map((line, idx) => {
            const available = line.productId ? invMap.get(line.productId) ?? 0 : null;
            const requested = Number.parseInt(line.quantity, 10) || 0;
            const isOver = available !== null && requested > available;
            return (
              // biome-ignore lint/suspicious/noArrayIndexKey: user-managed ephemeral rows
              /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { "data-ocid": `stock-issue.item.${idx + 1}`, children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-2 pr-2", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "select",
                  {
                    className: "w-full h-8 rounded-md border border-input bg-background px-2 text-sm focus:outline-none focus:ring-1 focus:ring-ring",
                    value: line.productId,
                    onChange: (e) => updateLine(idx, "productId", e.target.value),
                    "data-ocid": `stock-issue.product_select.${idx + 1}`,
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "", children: "— Product —" }),
                      products.map((p) => /* @__PURE__ */ jsxRuntimeExports.jsxs("option", { value: p.id, children: [
                        p.name,
                        " (",
                        p.sku,
                        ")"
                      ] }, p.id))
                    ]
                  }
                ) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-2 px-1 text-right tabular-nums text-muted-foreground text-xs", children: available !== null ? available.toLocaleString() : "—" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "py-2 px-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      type: "number",
                      min: "1",
                      step: "1",
                      className: `h-8 text-right ${isOver ? "border-destructive focus:ring-destructive" : ""}`,
                      placeholder: "0",
                      value: line.quantity,
                      onChange: (e) => updateLine(idx, "quantity", e.target.value),
                      "data-ocid": `stock-issue.qty_input.${idx + 1}`
                    }
                  ),
                  isOver && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-destructive mt-0.5", children: "Exceeds stock" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-2 pl-2 text-right", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    type: "button",
                    variant: "ghost",
                    size: "sm",
                    className: "h-8 w-8 p-0 text-destructive hover:text-destructive",
                    onClick: () => removeLine(idx),
                    disabled: lines.length === 1,
                    "data-ocid": `stock-issue.delete_button.${idx + 1}`,
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "w-3.5 h-3.5" })
                  }
                ) })
              ] }, idx)
            );
          }) })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            type: "button",
            variant: "outline",
            size: "sm",
            onClick: addLine,
            "data-ocid": "stock-issue.add_line_button",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-4 h-4 mr-1" }),
              " Add Item"
            ]
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card-elevated rounded-lg p-4 space-y-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-semibold text-foreground", children: "Transfer Note" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "transfer-note", children: "Internal Note (optional)" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Textarea,
            {
              id: "transfer-note",
              placeholder: "e.g. Weekly van stock replenishment for route A",
              rows: 2,
              value: note,
              onChange: (e) => setNote(e.target.value),
              "data-ocid": "stock-issue.note_textarea"
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-end gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            type: "button",
            variant: "outline",
            onClick: () => navigate({ to: "/inventory" }),
            "data-ocid": "stock-issue.cancel_button",
            children: "Cancel"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            type: "submit",
            disabled: issueStock.isPending,
            "data-ocid": "stock-issue.submit_button",
            children: issueStock.isPending ? "Issuing…" : "Issue Stock & Generate Transfer Note"
          }
        )
      ] })
    ] })
  ] }) });
}
export {
  StockIssuePage as default
};
