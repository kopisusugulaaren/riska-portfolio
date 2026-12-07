import { useMemo, useState } from "react";
import { offsetDate } from "./data";
import { freeSlots, priceAt } from "./store";

const STEPS = ["Location", "Service", "Tutor & time", "Your details"];
const btn = "inline-flex min-h-11 items-center justify-center rounded-xl px-5 text-sm font-semibold";

/** Client booking portal: location → service → staff & time → details */
export default function Booking({ state, dispatch }) {
  const [step, setStep] = useState(0);
  const [pick, setPick] = useState({ location: "", service: "", staff: "", date: offsetDate(1), time: "" });
  const [details, setDetails] = useState({ name: "", email: "" });
  const [error, setError] = useState("");
  const [done, setDone] = useState(null);

  const location = state.locations.find((l) => l.id === pick.location);
  const services = location ? state.services.filter((s) => location.services.includes(s.id)) : [];
  const staff = state.staff.filter((s) => s.locations.includes(pick.location) && s.services.includes(pick.service));
  const slots = useMemo(() => (pick.staff ? freeSlots(state, pick) : []), [state, pick]);
  const dates = Array.from({ length: 7 }, (_, i) => offsetDate(i + 1));

  const set = (patch) => setPick((p) => ({ ...p, ...patch }));

  function confirm(e) {
    e.preventDefault();
    if (!details.name.trim()) return setError("Please enter your name.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(details.email)) return setError("Please enter a valid email address.");
    const booking = { id: "B-" + (1000 + state.bookings.length + 1), ...pick, client: details.name.trim(), email: details.email.trim() };
    dispatch({ type: "book", booking });
    setDone(booking);
  }

  if (done) {
    const svc = state.services.find((s) => s.id === done.service);
    const tutor = state.staff.find((s) => s.id === done.staff);
    return (
      <div className="mx-auto max-w-lg rounded-3xl border border-stone-200 bg-white p-8 text-center shadow-sm">
        <div className="mx-auto mb-4 grid h-14 w-14 place-items-center rounded-full bg-brand-100 text-2xl text-brand-700" aria-hidden="true">✓</div>
        <h2 className="text-2xl font-semibold">You're booked!</h2>
        <p className="mt-2 text-stone-600">{svc?.name} with {tutor?.name} at {location?.name} on {formatDate(done.date)} at {done.time}.</p>
        <p className="mt-1 text-sm text-stone-500">Booking {done.id} · confirmation sent to {done.email}</p>
        <button type="button" className={`${btn} mt-6 bg-brand-600 text-white hover:bg-brand-700`} onClick={() => { setDone(null); setStep(0); setPick({ location: "", service: "", staff: "", date: offsetDate(1), time: "" }); setDetails({ name: "", email: "" }); }}>Book another session</button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl">
      <ol className="mb-8 grid grid-cols-4 gap-2" aria-label="Booking progress">
        {STEPS.map((label, i) => (
          <li key={label} aria-current={i === step ? "step" : undefined} className={`text-xs font-semibold sm:text-sm ${i <= step ? "text-stone-900" : "text-stone-400"}`}>
            <span className={`mb-2 block h-1.5 rounded-full ${i <= step ? "bg-brand-500" : "bg-stone-200"}`} />{label}
          </li>
        ))}
      </ol>

      <section className="rounded-3xl border border-stone-200 bg-white p-5 shadow-sm sm:p-8">
        {step === 0 && (
          <>
            <h2 className="text-xl font-semibold">Choose an office</h2>
            <label htmlFor="loc" className="mt-4 mb-2 block text-sm font-medium">Location</label>
            <select id="loc" value={pick.location} onChange={(e) => set({ location: e.target.value, service: "", staff: "", time: "" })} className="min-h-12 w-full rounded-xl border border-stone-300 bg-white px-3">
              <option value="">Select one of our {state.locations.length} offices…</option>
              {state.locations.map((l) => <option key={l.id} value={l.id}>{l.name} — {l.address}</option>)}
            </select>
            {location && <p className="mt-3 text-sm text-stone-500">Open {location.open}:00–{location.close}:00 · {location.services.length} services offered here</p>}
          </>
        )}

        {step === 1 && (
          <>
            <h2 className="text-xl font-semibold">Services at {location.name}</h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2" role="radiogroup" aria-label="Service">
              {services.map((s) => (
                <button key={s.id} type="button" role="radio" aria-checked={pick.service === s.id} onClick={() => set({ service: s.id, staff: "", time: "" })}
                  className={`rounded-2xl border p-4 text-left ${pick.service === s.id ? "border-brand-500 bg-brand-50 ring-1 ring-brand-500" : "border-stone-200 hover:border-stone-400"}`}>
                  <span className="block font-semibold">{s.name}</span>
                  <span className="text-sm text-stone-500">{s.minutes} min · ${priceAt(state, pick.location, s.id)}</span>
                </button>
              ))}
            </div>
          </>
        )}

        {step === 2 && (
          <>
            <h2 className="text-xl font-semibold">Pick a tutor and time</h2>
            <p className="mt-1 text-sm text-stone-500">Only tutors who teach this service at {location.name} are shown.</p>
            <div className="mt-4 flex flex-wrap gap-2" role="radiogroup" aria-label="Tutor">
              {staff.map((s) => (
                <button key={s.id} type="button" role="radio" aria-checked={pick.staff === s.id} onClick={() => set({ staff: s.id, time: "" })}
                  className={`flex min-h-11 items-center gap-2 rounded-full border px-4 text-sm font-medium ${pick.staff === s.id ? "border-brand-500 bg-brand-50" : "border-stone-200"}`}>
                  <span className="grid h-7 w-7 place-items-center rounded-full bg-stone-100 text-xs">{s.name.split(" ").map((w) => w[0]).join("")}</span>{s.name}
                </button>
              ))}
              {staff.length === 0 && <p className="text-sm text-rose-600">No tutors are assigned to this service here yet.</p>}
            </div>
            {pick.staff && (
              <>
                <p className="mt-6 mb-2 text-sm font-medium" id="date-label">Date</p>
                <div className="flex gap-2 overflow-x-auto pb-1" role="radiogroup" aria-labelledby="date-label">
                  {dates.map((d) => (
                    <button key={d} type="button" role="radio" aria-checked={pick.date === d} onClick={() => set({ date: d, time: "" })}
                      className={`min-w-20 rounded-xl border px-3 py-2 text-center text-sm ${pick.date === d ? "border-brand-500 bg-brand-50 font-semibold" : "border-stone-200"}`}>
                      {formatDate(d, true)}
                    </button>
                  ))}
                </div>
                <p className="mt-6 mb-2 text-sm font-medium" id="time-label">Available times</p>
                <div className="grid grid-cols-3 gap-2 sm:grid-cols-5" role="radiogroup" aria-labelledby="time-label">
                  {slots.map((t) => (
                    <button key={t} type="button" role="radio" aria-checked={pick.time === t} onClick={() => set({ time: t })}
                      className={`min-h-11 rounded-xl border text-sm font-medium ${pick.time === t ? "border-brand-600 bg-brand-600 text-white" : "border-stone-200 hover:border-stone-400"}`}>{t}</button>
                  ))}
                </div>
                {slots.length === 0 && <p className="text-sm text-stone-500">Fully booked — try another date.</p>}
              </>
            )}
          </>
        )}

        {step === 3 && (
          <form id="details" onSubmit={confirm} noValidate>
            <h2 className="text-xl font-semibold">Your details</h2>
            <div className="mt-4 rounded-2xl bg-stone-50 p-4 text-sm">
              <b>{state.services.find((s) => s.id === pick.service)?.name}</b> with {state.staff.find((s) => s.id === pick.staff)?.name}<br />
              {location.name} · {formatDate(pick.date)} at {pick.time} · <b>${priceAt(state, pick.location, pick.service)}</b>
            </div>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <label className="text-sm font-medium">Full name<input value={details.name} onChange={(e) => setDetails({ ...details, name: e.target.value })} autoComplete="name" className="mt-1 min-h-12 w-full rounded-xl border border-stone-300 px-3" /></label>
              <label className="text-sm font-medium">Email<input type="email" value={details.email} onChange={(e) => setDetails({ ...details, email: e.target.value })} autoComplete="email" className="mt-1 min-h-12 w-full rounded-xl border border-stone-300 px-3" /></label>
            </div>
            {error && <p role="alert" className="mt-3 text-sm text-rose-600">{error}</p>}
          </form>
        )}

        <div className="mt-8 flex justify-between gap-3">
          <button type="button" onClick={() => { setError(""); setStep((s) => s - 1); }} className={`${btn} border border-stone-300 ${step === 0 ? "invisible" : ""}`}>Back</button>
          {step < 3
            ? <button type="button" disabled={[!pick.location, !pick.service, !pick.time][step]} onClick={() => setStep((s) => s + 1)} className={`${btn} bg-brand-600 text-white hover:bg-brand-700 disabled:opacity-40`}>Continue</button>
            : <button type="submit" form="details" className={`${btn} bg-brand-600 text-white hover:bg-brand-700`}>Confirm booking</button>}
        </div>
      </section>
    </div>
  );
}

export function formatDate(iso, short = false) {
  const d = new Date(iso + "T00:00");
  return d.toLocaleDateString("en-US", short ? { weekday: "short", day: "numeric" } : { weekday: "long", month: "short", day: "numeric" });
}
