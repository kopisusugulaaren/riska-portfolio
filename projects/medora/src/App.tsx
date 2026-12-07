import { useState } from "react";
import type { AppointmentStatus, Role } from "./data";
import { APPOINTMENTS, INVOICES, PATIENTS, ROLES } from "./data";
import { Appointments, Billing, Dashboard, Patients } from "./pages";

type Page = "dashboard" | "patients" | "appointments" | "billing";

// Which pages each role can open
const ACCESS: Record<Role, Page[]> = {
  admin: ["dashboard", "patients", "appointments", "billing"],
  doctor: ["dashboard", "patients", "appointments"],
  frontdesk: ["dashboard", "patients", "appointments", "billing"]
};

const LABELS: Record<Page, string> = { dashboard: "Dashboard", patients: "Patients", appointments: "Appointments", billing: "Billing" };
const ICONS: Record<Page, string> = {
  dashboard: "M3 13h8V3H3zm10 8h8V11h-8zM3 21h8v-6H3zm10-18v6h8V3z",
  patients: "M16 11a4 4 0 1 0-8 0 4 4 0 0 0 8 0zM4 21a8 8 0 0 1 16 0",
  appointments: "M8 2v4M16 2v4M3 9h18M5 5h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z",
  billing: "M3 7h18v12H3zM3 11h18M7 15h4"
};

export default function App() {
  const [role, setRole] = useState<Role>("admin");
  const [page, setPage] = useState<Page>("dashboard");
  const [menuOpen, setMenuOpen] = useState(false);
  const [patients, setPatients] = useState(PATIENTS);
  const [appointments, setAppointments] = useState(APPOINTMENTS);
  const [invoices, setInvoices] = useState(INVOICES);
  const [toast, setToast] = useState("");

  const current = ROLES.find((r) => r.id === role)!;
  const pages = ACCESS[role];

  function notify(text: string) {
    setToast(text);
    window.setTimeout(() => setToast(""), 2500);
  }

  function switchRole(next: Role) {
    setRole(next);
    if (!ACCESS[next].includes(page)) setPage("dashboard");
    notify(`Signed in as ${ROLES.find((r) => r.id === next)!.label}`);
  }

  return (
    <div className="min-h-screen lg:grid lg:grid-cols-[248px_1fr]">
      {/* Sidebar */}
      <aside className={`${menuOpen ? "block" : "hidden"} border-b border-slate-200 bg-white lg:block lg:min-h-screen lg:border-r lg:border-b-0`}>
        <div className="hidden items-center gap-2 px-6 py-5 lg:flex">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand-600 font-bold text-white">M</span>
          <span className="text-lg font-semibold">Medora</span>
        </div>
        <nav aria-label="Main" className="space-y-1 px-3 py-3">
          {pages.map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => { setPage(p); setMenuOpen(false); }}
              aria-current={page === p ? "page" : undefined}
              className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium ${page === p ? "bg-brand-50 text-brand-700" : "text-slate-600 hover:bg-slate-50"}`}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={ICONS[p]} /></svg>
              {LABELS[p]}
            </button>
          ))}
        </nav>
        <div className="m-3 rounded-xl bg-slate-50 p-4 text-xs text-slate-500">
          Demo with sample data. Switch roles at the top to see what each user can do.
        </div>
      </aside>

      <div className="min-w-0">
        {/* Top bar */}
        <header className="flex flex-wrap items-center gap-3 border-b border-slate-200 bg-white px-4 py-3 sm:px-8">
          <button type="button" className="grid h-10 w-10 place-items-center rounded-lg border border-slate-200 lg:hidden" aria-label="Toggle menu" aria-expanded={menuOpen} onClick={() => setMenuOpen((o) => !o)}>☰</button>
          <span className="font-semibold lg:hidden">Medora</span>
          <div className="ml-auto flex items-center gap-3">
            <label htmlFor="role" className="hidden text-sm text-slate-500 sm:block">View as</label>
            <select id="role" value={role} onChange={(e) => switchRole(e.target.value as Role)} className="min-h-10 rounded-lg border border-slate-300 bg-white px-3 text-sm font-medium">
              {ROLES.map((r) => <option key={r.id} value={r.id}>{r.label}</option>)}
            </select>
            <span className="hidden h-10 items-center gap-2 rounded-lg bg-slate-50 px-3 text-sm sm:flex">
              <span className="grid h-7 w-7 place-items-center rounded-full bg-brand-100 text-xs font-semibold text-brand-700">{current.user.replace("Dr. ", "").split(" ").map((w) => w[0]).join("")}</span>
              {current.user}
            </span>
          </div>
        </header>

        <main className="px-4 py-6 sm:px-8">
          <h1 className="mb-6 text-2xl font-semibold tracking-tight">{LABELS[page]}</h1>
          {page === "dashboard" && <Dashboard role={role} user={current.user} patients={patients} appointments={appointments} invoices={invoices} />}
          {page === "patients" && <Patients role={role} user={current.user} patients={patients} onAdd={(p) => { setPatients((list) => [p, ...list]); notify(`${p.name} registered`); }} />}
          {page === "appointments" && (
            <Appointments role={role} user={current.user} appointments={appointments}
              onUpdate={(id: string, status: AppointmentStatus) => { setAppointments((list) => list.map((a) => (a.id === id ? { ...a, status } : a))); notify(`Status updated: ${status}`); }} />
          )}
          {page === "billing" && <Billing invoices={invoices} onPay={(id) => { setInvoices((list) => list.map((i) => (i.id === id ? { ...i, status: "Paid" } : i))); notify(`${id} marked as paid`); }} />}
        </main>
      </div>

      <div role="status" aria-live="polite" className={`fixed bottom-4 left-1/2 -translate-x-1/2 rounded-lg bg-slate-900 px-4 py-2.5 text-sm text-white shadow-lg transition ${toast ? "opacity-100" : "pointer-events-none opacity-0"}`}>{toast}</div>
    </div>
  );
}
