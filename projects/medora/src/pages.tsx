import { useMemo, useState } from "react";
import type { FormEvent } from "react";
import type { Appointment, AppointmentStatus, Invoice, Patient, Role } from "./data";
import { DEPARTMENTS, VISITS, WARDS } from "./data";
import { Badge, Card, Modal, Stat, buttonClass, inputClass } from "./components/ui";

const money = (n: number) => "$" + n.toLocaleString("en-US");

/* ---------------- Dashboard ---------------- */
export function Dashboard({ role, user, patients, appointments, invoices }: {
  role: Role; user: string; patients: Patient[]; appointments: Appointment[]; invoices: Invoice[];
}) {
  const mine = role === "doctor" ? appointments.filter((a) => a.doctor === user) : appointments;
  const admitted = patients.filter((p) => p.status === "Admitted").length;
  const outstanding = invoices.filter((i) => i.status !== "Paid").reduce((s, i) => s + i.amount, 0);
  const waiting = mine.filter((a) => a.status === "Checked in").length;
  const maxVisits = Math.max(...VISITS.map((v) => v.count));

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Stat label={role === "doctor" ? "My appointments today" : "Appointments today"} value={String(mine.length)} note={`${mine.filter((a) => a.status === "Completed").length} completed`} />
        <Stat label="Waiting room" value={String(waiting)} note="checked in, not yet seen" tone="amber" />
        <Stat label="Admitted patients" value={String(admitted)} note={`${patients.length} total records`} tone="green" />
        {role === "doctor"
          ? <Stat label="Average consult" value="18 min" note="last 7 days" tone="green" />
          : <Stat label="Outstanding billing" value={money(outstanding)} note={`${invoices.filter((i) => i.status === "Overdue").length} overdue`} tone="rose" />}
      </div>

      <div className="grid gap-6 xl:grid-cols-3">
        <Card title="Patient visits · last 7 days" className="xl:col-span-2">
          <div className="flex h-56 items-end gap-3" role="img" aria-label={`Visits per day: ${VISITS.map((v) => `${v.day} ${v.count}`).join(", ")}`}>
            {VISITS.map((v) => (
              <div key={v.day} className="flex flex-1 flex-col items-center gap-2">
                <span className="text-xs font-medium text-slate-500">{v.count}</span>
                <div className="w-full rounded-t-lg bg-brand-500/85" style={{ height: `${(v.count / maxVisits) * 170}px` }} />
                <span className="text-xs text-slate-500">{v.day}</span>
              </div>
            ))}
          </div>
        </Card>
        <Card title="Bed occupancy">
          <ul className="space-y-4">
            {WARDS.map((w) => {
              const pct = Math.round((w.used / w.total) * 100);
              return (
                <li key={w.name}>
                  <div className="mb-1 flex justify-between text-sm"><span>{w.name}</span><span className="text-slate-500">{w.used}/{w.total} · {pct}%</span></div>
                  <div className="h-2 rounded-full bg-slate-100">
                    <div className={`h-2 rounded-full ${pct >= 85 ? "bg-rose-500" : "bg-brand-500"}`} style={{ width: `${pct}%` }} />
                  </div>
                </li>
              );
            })}
          </ul>
        </Card>
      </div>

      <Card title={role === "doctor" ? "My schedule today" : "Today's schedule"}>
        <ul className="divide-y divide-slate-100">
          {mine.map((a) => (
            <li key={a.id} className="flex flex-wrap items-center gap-x-4 gap-y-1 py-3">
              <span className="w-14 font-mono text-sm text-slate-500">{a.time}</span>
              <span className="min-w-40 flex-1 font-medium">{a.patient}</span>
              <span className="text-sm text-slate-500">{a.department}</span>
              <Badge>{a.status}</Badge>
            </li>
          ))}
        </ul>
      </Card>
    </div>
  );
}

/* ---------------- Patients ---------------- */
export function Patients({ role, user, patients, onAdd }: { role: Role; user: string; patients: Patient[]; onAdd: (p: Patient) => void }) {
  const [query, setQuery] = useState("");
  const [dept, setDept] = useState("All");
  const [status, setStatus] = useState("All");
  const [open, setOpen] = useState(false);

  const list = useMemo(() => patients
    .filter((p) => role !== "doctor" || p.doctor === user)
    .filter((p) => dept === "All" || p.department === dept)
    .filter((p) => status === "All" || p.status === status)
    .filter((p) => `${p.name} ${p.id} ${p.phone}`.toLowerCase().includes(query.trim().toLowerCase())),
  [patients, role, user, dept, status, query]);

  return (
    <Card
      title={role === "doctor" ? "My patients" : "All patients"}
      action={role !== "doctor" && <button type="button" className={buttonClass} onClick={() => setOpen(true)}>+ New patient</button>}
    >
      <div className="mb-4 grid gap-3 sm:grid-cols-[1fr_auto_auto]">
        <label className="sr-only" htmlFor="search">Search patients</label>
        <input id="search" className={inputClass} placeholder="Search by name, ID or phone" value={query} onChange={(e) => setQuery(e.target.value)} />
        <label className="sr-only" htmlFor="dept">Department</label>
        <select id="dept" className={inputClass} value={dept} onChange={(e) => setDept(e.target.value)}>
          <option>All</option>{DEPARTMENTS.map((d) => <option key={d}>{d}</option>)}
        </select>
        <label className="sr-only" htmlFor="status">Status</label>
        <select id="status" className={inputClass} value={status} onChange={(e) => setStatus(e.target.value)}>
          <option>All</option><option>Outpatient</option><option>Admitted</option><option>Discharged</option>
        </select>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[720px] text-left text-sm">
          <thead className="border-b border-slate-200 text-xs uppercase tracking-wide text-slate-500">
            <tr><th className="py-3 pr-4 font-medium">Patient</th><th className="py-3 pr-4 font-medium">Age</th><th className="py-3 pr-4 font-medium">Department</th><th className="py-3 pr-4 font-medium">Doctor</th><th className="py-3 pr-4 font-medium">Last visit</th><th className="py-3 font-medium">Status</th></tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {list.map((p) => (
              <tr key={p.id} className="hover:bg-slate-50">
                <td className="py-3 pr-4"><div className="font-medium">{p.name}</div><div className="text-xs text-slate-500">{p.id} · {p.phone}</div></td>
                <td className="py-3 pr-4">{p.age} · {p.gender}</td>
                <td className="py-3 pr-4">{p.department}</td>
                <td className="py-3 pr-4">{p.doctor}</td>
                <td className="py-3 pr-4">{p.lastVisit}</td>
                <td className="py-3"><Badge>{p.status}</Badge></td>
              </tr>
            ))}
          </tbody>
        </table>
        {list.length === 0 && <p className="py-8 text-center text-sm text-slate-500">No patients match these filters.</p>}
      </div>
      <p className="mt-3 text-xs text-slate-500">{list.length} of {patients.length} records</p>

      {open && <NewPatientModal nextId={`P-${1042 + patients.length}`} onClose={() => setOpen(false)} onSave={(p) => { onAdd(p); setOpen(false); }} />}
    </Card>
  );
}

function NewPatientModal({ nextId, onClose, onSave }: { nextId: string; onClose: () => void; onSave: (p: Patient) => void }) {
  const [form, setForm] = useState({ name: "", age: "", gender: "F", phone: "", department: DEPARTMENTS[0] });
  const [error, setError] = useState("");
  const set = (key: string, value: string) => setForm((f) => ({ ...f, [key]: value }));

  function submit(e: FormEvent) {
    e.preventDefault();
    const age = Number(form.age);
    if (!form.name.trim()) return setError("Please enter the patient's full name.");
    if (!age || age < 0 || age > 120) return setError("Please enter an age between 0 and 120.");
    if (form.phone.replace(/\D/g, "").length < 7) return setError("Please enter a valid phone number.");
    onSave({
      id: nextId, name: form.name.trim(), age, gender: form.gender as "F" | "M", phone: form.phone,
      department: form.department, doctor: "Unassigned", status: "Outpatient", lastVisit: new Date().toISOString().slice(0, 10)
    });
  }

  return (
    <Modal title="Register new patient" onClose={onClose}>
      <form onSubmit={submit} className="grid gap-4 sm:grid-cols-2" noValidate>
        <label className="text-sm font-medium sm:col-span-2">Full name<input className={`${inputClass} mt-1`} value={form.name} onChange={(e) => set("name", e.target.value)} autoFocus /></label>
        <label className="text-sm font-medium">Age<input className={`${inputClass} mt-1`} type="number" inputMode="numeric" value={form.age} onChange={(e) => set("age", e.target.value)} /></label>
        <label className="text-sm font-medium">Gender<select className={`${inputClass} mt-1`} value={form.gender} onChange={(e) => set("gender", e.target.value)}><option value="F">Female</option><option value="M">Male</option></select></label>
        <label className="text-sm font-medium">Phone<input className={`${inputClass} mt-1`} type="tel" value={form.phone} onChange={(e) => set("phone", e.target.value)} /></label>
        <label className="text-sm font-medium">Department<select className={`${inputClass} mt-1`} value={form.department} onChange={(e) => set("department", e.target.value)}>{DEPARTMENTS.map((d) => <option key={d}>{d}</option>)}</select></label>
        {error && <p role="alert" className="text-sm text-rose-600 sm:col-span-2">{error}</p>}
        <div className="flex justify-end gap-2 sm:col-span-2">
          <button type="button" onClick={onClose} className="min-h-10 rounded-lg px-4 text-sm font-semibold text-slate-700 hover:bg-slate-100">Cancel</button>
          <button type="submit" className={buttonClass}>Save patient</button>
        </div>
      </form>
    </Modal>
  );
}

/* ---------------- Appointments ---------------- */
const NEXT: Partial<Record<AppointmentStatus, AppointmentStatus>> = { Scheduled: "Checked in", "Checked in": "In consultation", "In consultation": "Completed" };
const ACTION: Partial<Record<AppointmentStatus, string>> = { Scheduled: "Check in", "Checked in": "Start consult", "In consultation": "Complete" };

export function Appointments({ role, user, appointments, onUpdate }: { role: Role; user: string; appointments: Appointment[]; onUpdate: (id: string, s: AppointmentStatus) => void }) {
  const list = role === "doctor" ? appointments.filter((a) => a.doctor === user) : appointments;
  // Front desk checks patients in; doctors start and complete consults
  const canAct = (s: AppointmentStatus) => role === "admin" || (role === "frontdesk" && s === "Scheduled") || (role === "doctor" && s !== "Scheduled");

  return (
    <Card title="Appointments · Tue 10 Nov">
      <ul className="divide-y divide-slate-100">
        {list.map((a) => {
          const next = NEXT[a.status];
          return (
            <li key={a.id} className="flex flex-wrap items-center gap-3 py-3">
              <span className="w-14 font-mono text-sm text-slate-500">{a.time}</span>
              <div className="min-w-48 flex-1"><div className="font-medium">{a.patient}</div><div className="text-xs text-slate-500">{a.doctor} · {a.department}</div></div>
              <Badge>{a.status}</Badge>
              {next && canAct(a.status) && (
                <button type="button" className="min-h-10 rounded-lg border border-slate-300 px-3 text-sm font-semibold hover:bg-slate-50" onClick={() => onUpdate(a.id, next)}>{ACTION[a.status]}</button>
              )}
            </li>
          );
        })}
      </ul>
    </Card>
  );
}

/* ---------------- Billing ---------------- */
export function Billing({ invoices, onPay }: { invoices: Invoice[]; onPay: (id: string) => void }) {
  const total = (s?: string) => invoices.filter((i) => !s || i.status === s).reduce((n, i) => n + i.amount, 0);
  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-3">
        <Stat label="Collected" value={money(total("Paid"))} note="this period" tone="green" />
        <Stat label="Pending" value={money(total("Pending"))} note="awaiting payment" tone="amber" />
        <Stat label="Overdue" value={money(total("Overdue"))} note="needs follow-up" tone="rose" />
      </div>
      <Card title="Invoices">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[560px] text-left text-sm">
            <thead className="border-b border-slate-200 text-xs uppercase tracking-wide text-slate-500">
              <tr><th className="py-3 pr-4 font-medium">Invoice</th><th className="py-3 pr-4 font-medium">Patient</th><th className="py-3 pr-4 font-medium">Date</th><th className="py-3 pr-4 text-right font-medium">Amount</th><th className="py-3 pr-4 font-medium">Status</th><th className="py-3" /></tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {invoices.map((i) => (
                <tr key={i.id}>
                  <td className="py-3 pr-4 font-mono text-xs">{i.id}</td>
                  <td className="py-3 pr-4 font-medium">{i.patient}</td>
                  <td className="py-3 pr-4">{i.date}</td>
                  <td className="py-3 pr-4 text-right tabular-nums">{money(i.amount)}</td>
                  <td className="py-3 pr-4"><Badge>{i.status}</Badge></td>
                  <td className="py-3 text-right">{i.status !== "Paid" && <button type="button" onClick={() => onPay(i.id)} className="min-h-9 rounded-lg px-3 text-sm font-semibold text-brand-700 hover:bg-brand-50">Mark paid</button>}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
