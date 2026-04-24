import { d as createLucideIcon, c as useNavigate, ag as useParams, ah as useCustomer, ai as useHealthRecords, r as reactExports, j as jsxRuntimeExports, p as AppLayout, B as Button, A as Activity, k as Badge, b as useAppStore, ae as useUpdateCustomer, af as useCheckFuzzyDuplicate, aj as useAddHealthRecord } from "./index-CQMQz8iM.js";
import { D as Dialog, a as DialogContent, b as DialogHeader, c as DialogTitle, d as DialogFooter } from "./dialog-CcaFEb9i.js";
import { I as Input } from "./input-zoFFgr0h.js";
import { L as Label } from "./label-Dok3hDam.js";
import { S as Skeleton } from "./skeleton-BcdtOJ2v.js";
import { u as ue } from "./index-Blq14MFr.js";
import { A as ArrowLeft } from "./arrow-left-FjoYK2-v.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$4 = [
  ["path", { d: "M8 2v4", key: "1cmpym" }],
  ["path", { d: "M16 2v4", key: "4m81vk" }],
  ["rect", { width: "18", height: "18", x: "3", y: "4", rx: "2", key: "1hopcy" }],
  ["path", { d: "M3 10h18", key: "8toen8" }],
  ["path", { d: "M8 14h.01", key: "6423bh" }],
  ["path", { d: "M12 14h.01", key: "1etili" }],
  ["path", { d: "M16 14h.01", key: "1gbofw" }],
  ["path", { d: "M8 18h.01", key: "lrp35t" }],
  ["path", { d: "M12 18h.01", key: "mhygvu" }],
  ["path", { d: "M16 18h.01", key: "kzsmim" }]
];
const CalendarDays = createLucideIcon("calendar-days", __iconNode$4);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$3 = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "M8 12h8", key: "1wcyev" }],
  ["path", { d: "M12 8v8", key: "napkw2" }]
];
const CirclePlus = createLucideIcon("circle-plus", __iconNode$3);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["path", { d: "m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7", key: "132q7q" }],
  ["rect", { x: "2", y: "4", width: "20", height: "16", rx: "2", key: "izxlao" }]
];
const Mail = createLucideIcon("mail", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  [
    "path",
    {
      d: "M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384",
      key: "9njp5v"
    }
  ]
];
const Phone = createLucideIcon("phone", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2", key: "975kel" }],
  ["circle", { cx: "12", cy: "7", r: "4", key: "17ys0d" }]
];
const User = createLucideIcon("user", __iconNode);
function calcBmi(weight, height) {
  if (!height || !weight) return 0;
  return weight / (height * height);
}
function getBmiCategory(bmi) {
  if (bmi <= 0)
    return { label: "—", color: "text-muted-foreground", bg: "bg-muted" };
  if (bmi < 18.5)
    return {
      label: "Underweight",
      color: "text-blue-700 dark:text-blue-400",
      bg: "bg-blue-100 dark:bg-blue-900/30"
    };
  if (bmi < 25)
    return {
      label: "Normal",
      color: "text-green-700 dark:text-green-400",
      bg: "bg-green-100 dark:bg-green-900/30"
    };
  if (bmi < 30)
    return {
      label: "Overweight",
      color: "text-yellow-700 dark:text-yellow-400",
      bg: "bg-yellow-100 dark:bg-yellow-900/30"
    };
  return {
    label: "Obese",
    color: "text-red-700 dark:text-red-400",
    bg: "bg-red-100 dark:bg-red-900/30"
  };
}
function BmiBadge({ bmi }) {
  const { label, color, bg } = getBmiCategory(bmi);
  if (bmi <= 0) return /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "—" });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "span",
    {
      className: `inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-semibold ${bg} ${color}`,
      children: [
        bmi.toFixed(1),
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-normal opacity-75", children: [
          "(",
          label,
          ")"
        ] })
      ]
    }
  );
}
function EditCustomerModal({
  open,
  onClose,
  customer
}) {
  const { currentUser } = useAppStore();
  const updateCustomer = useUpdateCustomer();
  const checkFuzzy = useCheckFuzzyDuplicate();
  const [name, setName] = reactExports.useState(customer.name);
  const [phone, setPhone] = reactExports.useState(customer.phone);
  const [email, setEmail] = reactExports.useState(customer.email);
  const [errors, setErrors] = reactExports.useState({});
  const [dupWarning, setDupWarning] = reactExports.useState(false);
  const handleBlur = async () => {
    if (!name.trim() || !phone.trim()) return;
    try {
      const results = await checkFuzzy.mutateAsync({
        name: name.trim(),
        phone: phone.trim(),
        distributorId: customer.distributorId
      });
      const top = results.map(([c, s]) => ({ customer: c, score: s })).filter((m) => m.score > 0.65 && m.customer.id !== customer.id);
      setDupWarning(top.length > 0);
    } catch {
    }
  };
  const validate = () => {
    const e = {};
    if (!name.trim()) e.name = "Name is required";
    if (!phone.trim()) e.phone = "Phone is required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };
  const handleSubmit = async () => {
    if (!validate()) return;
    const now = BigInt(Date.now()) * BigInt(1e6);
    try {
      await updateCustomer.mutateAsync({
        ...customer,
        name: name.trim(),
        phone: phone.trim(),
        email: email.trim(),
        updatedAt: now,
        updatedBy: (currentUser == null ? void 0 : currentUser.id) ?? ""
      });
      ue.success("Customer updated");
      onClose();
    } catch (err) {
      ue.error(err instanceof Error ? err.message : "Update failed");
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Dialog,
    {
      open,
      onOpenChange: (v) => {
        if (!v) onClose();
      },
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogContent, { className: "sm:max-w-md", "data-ocid": "customer_edit.dialog", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { children: "Edit Customer" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4 py-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Name *" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                value: name,
                onChange: (e) => setName(e.target.value),
                onBlur: handleBlur,
                "data-ocid": "customer_edit.name_input"
              }
            ),
            errors.name && /* @__PURE__ */ jsxRuntimeExports.jsx(
              "p",
              {
                className: "text-xs text-destructive",
                "data-ocid": "customer_edit.name_field_error",
                children: errors.name
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Phone *" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                value: phone,
                onChange: (e) => setPhone(e.target.value),
                onBlur: handleBlur,
                "data-ocid": "customer_edit.phone_input"
              }
            ),
            errors.phone && /* @__PURE__ */ jsxRuntimeExports.jsx(
              "p",
              {
                className: "text-xs text-destructive",
                "data-ocid": "customer_edit.phone_field_error",
                children: errors.phone
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Email" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                type: "email",
                value: email,
                onChange: (e) => setEmail(e.target.value),
                "data-ocid": "customer_edit.email_input"
              }
            )
          ] }),
          dupWarning && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rounded-md border border-yellow-500/40 bg-yellow-50 p-2.5 text-xs text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-300", children: "⚠️ Another customer with a similar name or phone number exists." })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogFooter, { className: "gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              variant: "outline",
              onClick: onClose,
              "data-ocid": "customer_edit.cancel_button",
              children: "Cancel"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              onClick: handleSubmit,
              disabled: updateCustomer.isPending,
              "data-ocid": "customer_edit.submit_button",
              children: updateCustomer.isPending ? "Saving…" : "Save Changes"
            }
          )
        ] })
      ] })
    }
  );
}
function HealthRecordModal({
  open,
  onClose,
  customer
}) {
  const { currentUser } = useAppStore();
  const addRecord = useAddHealthRecord();
  const [weight, setWeight] = reactExports.useState("");
  const [height, setHeight] = reactExports.useState("");
  const [bodyFat, setBodyFat] = reactExports.useState("");
  const [visceralFat, setVisceralFat] = reactExports.useState("");
  const [bmr, setBmr] = reactExports.useState("");
  const [bodyAge, setBodyAge] = reactExports.useState("");
  const [trunkFat, setTrunkFat] = reactExports.useState("");
  const [muscleMass, setMuscleMass] = reactExports.useState("");
  const [errors, setErrors] = reactExports.useState({});
  const bmi = calcBmi(Number.parseFloat(weight), Number.parseFloat(height));
  const bmiInfo = getBmiCategory(bmi);
  const resetForm = () => {
    setWeight("");
    setHeight("");
    setBodyFat("");
    setVisceralFat("");
    setBmr("");
    setBodyAge("");
    setTrunkFat("");
    setMuscleMass("");
    setErrors({});
  };
  const validate = () => {
    const e = {};
    if (!weight || Number.isNaN(Number.parseFloat(weight)) || Number.parseFloat(weight) <= 0)
      e.weight = "Valid weight required";
    if (!height || Number.isNaN(Number.parseFloat(height)) || Number.parseFloat(height) <= 0)
      e.height = "Valid height required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };
  const handleSubmit = async () => {
    if (!validate()) return;
    const now = BigInt(Date.now()) * BigInt(1e6);
    const record = {
      id: crypto.randomUUID(),
      customerId: customer.id,
      distributorId: customer.distributorId,
      recordedAt: now,
      createdBy: (currentUser == null ? void 0 : currentUser.id) ?? "",
      weight: Number.parseFloat(weight),
      height: Number.parseFloat(height),
      bmi,
      bodyFatPct: Number.parseFloat(bodyFat) || 0,
      visceralFat: Number.parseFloat(visceralFat) || 0,
      bmr: Number.parseFloat(bmr) || 0,
      bodyAge: Number.parseFloat(bodyAge) || 0,
      trunkFat: Number.parseFloat(trunkFat) || 0,
      muscleMass: Number.parseFloat(muscleMass) || 0
    };
    try {
      await addRecord.mutateAsync(record);
      ue.success("Health record saved");
      resetForm();
      onClose();
    } catch (err) {
      ue.error(err instanceof Error ? err.message : "Failed to save record");
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Dialog,
    {
      open,
      onOpenChange: (v) => {
        if (!v) {
          resetForm();
          onClose();
        }
      },
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogContent, { className: "sm:max-w-lg", "data-ocid": "health_record.dialog", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { children: "Add Health Record" }) }),
        bmi > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: `-mt-1 rounded-md px-3 py-2 text-sm font-medium ${bmiInfo.bg} ${bmiInfo.color} flex items-center justify-between`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "BMI Preview" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-base font-bold", children: [
                bmi.toFixed(2),
                " — ",
                bmiInfo.label
              ] })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-4 py-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Weight (kg) *" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                type: "number",
                value: weight,
                onChange: (e) => setWeight(e.target.value),
                placeholder: "70",
                "data-ocid": "health_record.weight_input"
              }
            ),
            errors.weight && /* @__PURE__ */ jsxRuntimeExports.jsx(
              "p",
              {
                className: "text-xs text-destructive",
                "data-ocid": "health_record.weight_field_error",
                children: errors.weight
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Height (m) *" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                type: "number",
                value: height,
                onChange: (e) => setHeight(e.target.value),
                placeholder: "1.75",
                step: "0.01",
                "data-ocid": "health_record.height_input"
              }
            ),
            errors.height && /* @__PURE__ */ jsxRuntimeExports.jsx(
              "p",
              {
                className: "text-xs text-destructive",
                "data-ocid": "health_record.height_field_error",
                children: errors.height
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Body Fat (%)" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                type: "number",
                value: bodyFat,
                onChange: (e) => setBodyFat(e.target.value),
                placeholder: "20",
                "data-ocid": "health_record.body_fat_input"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Visceral Fat (%)" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                type: "number",
                value: visceralFat,
                onChange: (e) => setVisceralFat(e.target.value),
                placeholder: "8",
                "data-ocid": "health_record.visceral_fat_input"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "BMR" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                type: "number",
                value: bmr,
                onChange: (e) => setBmr(e.target.value),
                placeholder: "1800",
                "data-ocid": "health_record.bmr_input"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Body Age" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                type: "number",
                value: bodyAge,
                onChange: (e) => setBodyAge(e.target.value),
                placeholder: "35",
                "data-ocid": "health_record.body_age_input"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Trunk Fat (%)" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                type: "number",
                value: trunkFat,
                onChange: (e) => setTrunkFat(e.target.value),
                placeholder: "18",
                "data-ocid": "health_record.trunk_fat_input"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Muscle Mass (%)" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                type: "number",
                value: muscleMass,
                onChange: (e) => setMuscleMass(e.target.value),
                placeholder: "45",
                "data-ocid": "health_record.muscle_mass_input"
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogFooter, { className: "gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              variant: "outline",
              onClick: () => {
                resetForm();
                onClose();
              },
              "data-ocid": "health_record.cancel_button",
              children: "Cancel"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              onClick: handleSubmit,
              disabled: addRecord.isPending,
              "data-ocid": "health_record.save_button",
              children: addRecord.isPending ? "Saving…" : "Save Record"
            }
          )
        ] })
      ] })
    }
  );
}
function CustomerInfoCard({
  customer,
  onEdit
}) {
  const formatDate = (ts) => new Date(Number(ts) / 1e6).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric"
  });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card-elevated rounded-xl p-5 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-primary/15 text-xl font-bold text-primary", children: customer.name.charAt(0).toUpperCase() }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 flex-wrap", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-lg font-bold text-foreground truncate", children: customer.name }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Badge,
            {
              variant: customer.isActive ? "default" : "secondary",
              className: "text-xs shrink-0",
              children: customer.isActive ? "Active" : "Inactive"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-2 flex flex-col gap-1 text-sm text-muted-foreground", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Phone, { className: "h-3.5 w-3.5 shrink-0" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: customer.phone })
          ] }),
          customer.email && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Mail, { className: "h-3.5 w-3.5 shrink-0" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "truncate", children: customer.email })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(CalendarDays, { className: "h-3.5 w-3.5 shrink-0" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
              "Member since ",
              formatDate(customer.createdAt)
            ] })
          ] })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      Button,
      {
        size: "sm",
        variant: "outline",
        onClick: onEdit,
        className: "shrink-0",
        "data-ocid": "customer_detail.edit_button",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(User, { className: "mr-1.5 h-3.5 w-3.5" }),
          " Edit Customer"
        ]
      }
    )
  ] });
}
function HealthRecordsTable({ records }) {
  const sorted = [...records].sort(
    (a, b) => Number(b.recordedAt) - Number(a.recordedAt)
  );
  const formatDate = (ts) => new Date(Number(ts) / 1e6).toLocaleDateString();
  const fmtNum = (n, dp = 1) => n ? n.toFixed(dp) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground/50", children: "—" });
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", "data-ocid": "health_records.table", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm table-alt min-w-[700px]", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "bg-muted/60 text-left text-xs font-semibold uppercase tracking-wide text-muted-foreground", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3", children: "Date" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 text-right", children: "Weight (kg)" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 text-right", children: "Height (m)" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3", children: "BMI" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 text-right", children: "Body Fat %" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 text-right", children: "Visceral Fat" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 text-right", children: "BMR" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 text-right", children: "Body Age" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 text-right", children: "Trunk Fat %" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 text-right", children: "Muscle %" })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { className: "divide-y divide-border", children: sorted.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "td",
      {
        colSpan: 10,
        className: "px-4 py-10 text-center text-muted-foreground",
        "data-ocid": "health_records.empty_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Activity, { className: "mx-auto mb-2 h-7 w-7 opacity-30" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium", children: "No health records yet" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs mt-0.5", children: "Add the first measurement above" })
        ]
      }
    ) }) : sorted.map((r, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "tr",
      {
        className: "transition-smooth hover:bg-muted/20",
        "data-ocid": `health_records.row.${idx + 1}`,
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-muted-foreground", children: formatDate(r.recordedAt) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-right font-mono tabular-nums", children: fmtNum(r.weight) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-right font-mono tabular-nums", children: fmtNum(r.height, 2) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(BmiBadge, { bmi: r.bmi }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-right font-mono tabular-nums", children: fmtNum(r.bodyFatPct) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-right font-mono tabular-nums", children: fmtNum(r.visceralFat) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-right font-mono tabular-nums", children: fmtNum(r.bmr, 0) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-right font-mono tabular-nums", children: fmtNum(r.bodyAge, 0) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-right font-mono tabular-nums", children: fmtNum(r.trunkFat) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-right font-mono tabular-nums", children: fmtNum(r.muscleMass) })
        ]
      },
      r.id
    )) })
  ] }) });
}
function CustomerDetailPage() {
  const navigate = useNavigate();
  const { id } = useParams({ from: "/customers/$id" });
  const { data: customer, isLoading: loadingCustomer } = useCustomer(id);
  const { data: records = [], isLoading: loadingRecords } = useHealthRecords(id);
  const [editOpen, setEditOpen] = reactExports.useState(false);
  const [healthOpen, setHealthOpen] = reactExports.useState(false);
  if (loadingCustomer) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(AppLayout, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-5 p-4 md:p-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-8 w-36" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-28 w-full rounded-xl" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-64 w-full rounded-lg" })
    ] }) });
  }
  if (!customer) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(AppLayout, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex flex-col items-center justify-center gap-4 p-8 text-center",
        "data-ocid": "customer_detail.error_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(User, { className: "h-12 w-12 text-muted-foreground opacity-40" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-foreground", children: "Customer not found" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              variant: "outline",
              size: "sm",
              onClick: () => navigate({ to: "/customers" }),
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "mr-1.5 h-3.5 w-3.5" }),
                " Back to Customers"
              ]
            }
          )
        ]
      }
    ) });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(AppLayout, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex flex-col gap-6 p-4 md:p-6",
        "data-ocid": "customer_detail.page",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              className: "flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors w-fit",
              onClick: () => navigate({ to: "/customers" }),
              "data-ocid": "customer_detail.back_link",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "h-4 w-4" }),
                " Back to Customers"
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            CustomerInfoCard,
            {
              customer,
              onEdit: () => setEditOpen(true)
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card-elevated rounded-xl overflow-hidden", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between border-b border-border bg-muted/40 px-5 py-3.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Activity, { className: "h-4 w-4 text-primary" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-foreground", children: "Health Records" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "secondary", className: "text-xs tabular-nums", children: records.length })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  size: "sm",
                  onClick: () => setHealthOpen(true),
                  "data-ocid": "health_records.add_button",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(CirclePlus, { className: "mr-1.5 h-3.5 w-3.5" }),
                    " Add Record"
                  ]
                }
              )
            ] }),
            loadingRecords ? /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "p-5 space-y-2",
                "data-ocid": "health_records.loading_state",
                children: Array.from({ length: 3 }).map((_, i) => (
                  // biome-ignore lint/suspicious/noArrayIndexKey: skeleton loading rows
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-10 w-full" }, i)
                ))
              }
            ) : /* @__PURE__ */ jsxRuntimeExports.jsx(HealthRecordsTable, { records })
          ] })
        ]
      }
    ),
    customer && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        EditCustomerModal,
        {
          open: editOpen,
          onClose: () => setEditOpen(false),
          customer
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        HealthRecordModal,
        {
          open: healthOpen,
          onClose: () => setHealthOpen(false),
          customer
        }
      )
    ] })
  ] });
}
export {
  CustomerDetailPage as default
};
