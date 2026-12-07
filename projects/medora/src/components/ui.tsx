import type { ReactNode } from "react";

/* Small reusable UI pieces */

const BADGE: Record<string, string> = {
  Paid: "bg-emerald-50 text-emerald-700 ring-emerald-600/20",
  Completed: "bg-emerald-50 text-emerald-700 ring-emerald-600/20",
  Discharged: "bg-slate-100 text-slate-700 ring-slate-500/20",
  Pending: "bg-amber-50 text-amber-800 ring-amber-600/20",
  Scheduled: "bg-slate-100 text-slate-700 ring-slate-500/20",
  "Checked in": "bg-sky-50 text-sky-700 ring-sky-600/20",
  "In consultation": "bg-violet-50 text-violet-700 ring-violet-600/20",
  Admitted: "bg-sky-50 text-sky-700 ring-sky-600/20",
  Outpatient: "bg-violet-50 text-violet-700 ring-violet-600/20",
  Overdue: "bg-rose-50 text-rose-700 ring-rose-600/20",
  Cancelled: "bg-rose-50 text-rose-700 ring-rose-600/20"
};

export function Badge({ children }: { children: string }) {
  return (
    <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset ${BADGE[children] ?? BADGE.Scheduled}`}>
      {children}
    </span>
  );
}

export function Card({ title, action, children, className = "" }: { title?: string; action?: ReactNode; children: ReactNode; className?: string }) {
  return (
    <section className={`rounded-2xl border border-slate-200 bg-white p-5 shadow-sm ${className}`}>
      {(title || action) && (
        <div className="mb-4 flex items-center justify-between gap-3">
          {title && <h2 className="text-base font-semibold text-slate-900">{title}</h2>}
          {action}
        </div>
      )}
      {children}
    </section>
  );
}

export function Stat({ label, value, note, tone = "brand" }: { label: string; value: string; note: string; tone?: "brand" | "green" | "amber" | "rose" }) {
  const tones = { brand: "bg-brand-50 text-brand-700", green: "bg-emerald-50 text-emerald-700", amber: "bg-amber-50 text-amber-800", rose: "bg-rose-50 text-rose-700" };
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <p className="text-sm text-slate-500">{label}</p>
      <p className="mt-2 text-3xl font-semibold tracking-tight">{value}</p>
      <p className={`mt-3 inline-block rounded-md px-2 py-0.5 text-xs font-medium ${tones[tone]}`}>{note}</p>
    </div>
  );
}

export function Modal({ title, onClose, children }: { title: string; onClose: () => void; children: ReactNode }) {
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-slate-900/40 p-4 sm:items-center" onClick={onClose}>
      <div role="dialog" aria-modal="true" aria-label={title} className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl" onClick={(e) => e.stopPropagation()}>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold">{title}</h2>
          <button type="button" onClick={onClose} className="grid h-10 w-10 place-items-center rounded-lg text-slate-500 hover:bg-slate-100" aria-label="Close">✕</button>
        </div>
        {children}
      </div>
    </div>
  );
}

export const inputClass = "w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm shadow-sm focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-100";
export const buttonClass = "inline-flex min-h-10 items-center justify-center gap-2 rounded-lg bg-brand-600 px-4 text-sm font-semibold text-white shadow-sm hover:bg-brand-700";
