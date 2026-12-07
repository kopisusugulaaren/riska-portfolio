import { useState } from "react";
import { formatDate } from "./Booking";
import { priceAt } from "./store";

const card = "rounded-2xl border border-stone-200 bg-white p-5 shadow-sm";
const field = "min-h-11 rounded-xl border border-stone-300 bg-white px-3 text-sm";

/** One admin dashboard for every location */
export default function Admin({ state, dispatch }) {
  const [tab, setTab] = useState("bookings");
  return (
    <div>
      <div role="tablist" aria-label="Admin sections" className="mb-6 flex gap-1 overflow-x-auto rounded-xl border border-stone-200 bg-white p-1">
        {[["bookings", "Bookings"], ["locations", "Locations & services"], ["staff", "Staff assignments"]].map(([id, label]) => (
          <button key={id} role="tab" type="button" aria-selected={tab === id} onClick={() => setTab(id)}
            className={`whitespace-nowrap rounded-lg px-4 py-2 text-sm font-medium ${tab === id ? "bg-stone-900 text-white" : "text-stone-600 hover:bg-stone-100"}`}>{label}</button>
        ))}
      </div>
      {tab === "bookings" && <Bookings state={state} dispatch={dispatch} />}
      {tab === "locations" && <Locations state={state} dispatch={dispatch} />}
      {tab === "staff" && <Staff state={state} dispatch={dispatch} />}
    </div>
  );
}

function Bookings({ state, dispatch }) {
  const [loc, setLoc] = useState("all");
  const list = state.bookings.filter((b) => loc === "all" || b.location === loc).sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time));
  const name = (arr, id) => arr.find((x) => x.id === id)?.name ?? "—";
  const revenue = list.reduce((s, b) => s + priceAt(state, b.location, b.service), 0);

  return (
    <div className="space-y-5">
      <div className="grid gap-4 sm:grid-cols-3">
        <div className={card}><p className="text-sm text-stone-500">Upcoming bookings</p><p className="mt-1 text-3xl font-semibold">{list.length}</p></div>
        <div className={card}><p className="text-sm text-stone-500">Booked revenue</p><p className="mt-1 text-3xl font-semibold">${revenue}</p></div>
        <div className={card}><p className="text-sm text-stone-500">Active locations</p><p className="mt-1 text-3xl font-semibold">{state.locations.length}</p></div>
      </div>
      <div className={card}>
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-semibold">All bookings</h2>
          <label className="flex items-center gap-2 text-sm">Location
            <select value={loc} onChange={(e) => setLoc(e.target.value)} className={field}>
              <option value="all">All locations</option>{state.locations.map((l) => <option key={l.id} value={l.id}>{l.name}</option>)}
            </select>
          </label>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead className="border-b border-stone-200 text-xs uppercase tracking-wide text-stone-500">
              <tr><th className="py-2 pr-3 font-medium">When</th><th className="py-2 pr-3 font-medium">Client</th><th className="py-2 pr-3 font-medium">Service</th><th className="py-2 pr-3 font-medium">Tutor</th><th className="py-2 pr-3 font-medium">Location</th><th className="py-2" /></tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {list.map((b) => (
                <tr key={b.id}>
                  <td className="py-3 pr-3">{formatDate(b.date, true)} · {b.time}</td>
                  <td className="py-3 pr-3"><div className="font-medium">{b.client}</div><div className="text-xs text-stone-500">{b.id}</div></td>
                  <td className="py-3 pr-3">{name(state.services, b.service)}</td>
                  <td className="py-3 pr-3">{name(state.staff, b.staff)}</td>
                  <td className="py-3 pr-3">{name(state.locations, b.location)}</td>
                  <td className="py-3 text-right"><button type="button" onClick={() => dispatch({ type: "cancel", id: b.id })} className="rounded-lg px-3 py-2 text-sm font-semibold text-rose-600 hover:bg-rose-50">Cancel</button></td>
                </tr>
              ))}
            </tbody>
          </table>
          {list.length === 0 && <p className="py-6 text-center text-sm text-stone-500">No bookings for this location.</p>}
        </div>
      </div>
    </div>
  );
}

function Locations({ state, dispatch }) {
  const [selected, setSelected] = useState(state.locations[0].id);
  const [newLoc, setNewLoc] = useState({ name: "", address: "" });
  const loc = state.locations.find((l) => l.id === selected) ?? state.locations[0];

  function addLocation(e) {
    e.preventDefault();
    if (!newLoc.name.trim()) return;
    const id = newLoc.name.toLowerCase().replace(/[^a-z0-9]+/g, "-") + "-" + state.locations.length;
    dispatch({ type: "addLocation", location: { id, name: newLoc.name.trim(), address: newLoc.address.trim() || "Address TBC", open: 9, close: 17, services: [], prices: {} } });
    setSelected(id);
    setNewLoc({ name: "", address: "" });
  }

  return (
    <div className="grid gap-5 lg:grid-cols-[280px_1fr]">
      <div className={card}>
        <h2 className="mb-3 font-semibold">Locations</h2>
        <ul className="space-y-1">
          {state.locations.map((l) => (
            <li key={l.id}><button type="button" aria-pressed={l.id === loc.id} onClick={() => setSelected(l.id)}
              className={`w-full rounded-lg px-3 py-2 text-left text-sm ${l.id === loc.id ? "bg-brand-50 font-semibold text-brand-700" : "hover:bg-stone-100"}`}>{l.name}<span className="block text-xs font-normal text-stone-500">{l.services.length} services</span></button></li>
          ))}
        </ul>
        <form onSubmit={addLocation} className="mt-4 space-y-2 border-t border-stone-200 pt-4">
          <p className="text-sm font-semibold">Add a location</p>
          <label className="sr-only" htmlFor="nl-name">Location name</label>
          <input id="nl-name" placeholder="Name" value={newLoc.name} onChange={(e) => setNewLoc({ ...newLoc, name: e.target.value })} className={`${field} w-full`} />
          <label className="sr-only" htmlFor="nl-addr">Address</label>
          <input id="nl-addr" placeholder="Address" value={newLoc.address} onChange={(e) => setNewLoc({ ...newLoc, address: e.target.value })} className={`${field} w-full`} />
          <button type="submit" className="min-h-11 w-full rounded-xl bg-stone-900 text-sm font-semibold text-white">Add location</button>
        </form>
      </div>

      <div className={card}>
        <h2 className="text-lg font-semibold">{loc.name}</h2>
        <p className="text-sm text-stone-500">{loc.address}</p>
        <div className="mt-4 flex flex-wrap items-end gap-3">
          <label className="text-sm font-medium">Opens<select value={loc.open} onChange={(e) => dispatch({ type: "setHours", location: loc.id, open: Number(e.target.value), close: loc.close })} className={`${field} mt-1 block`}>{Array.from({ length: 12 }, (_, i) => i + 6).map((h) => <option key={h} value={h}>{h}:00</option>)}</select></label>
          <label className="text-sm font-medium">Closes<select value={loc.close} onChange={(e) => dispatch({ type: "setHours", location: loc.id, open: loc.open, close: Number(e.target.value) })} className={`${field} mt-1 block`}>{Array.from({ length: 12 }, (_, i) => i + 12).map((h) => <option key={h} value={h}>{h}:00</option>)}</select></label>
        </div>
        <h3 className="mt-6 mb-2 font-semibold">Services and local pricing</h3>
        <p className="mb-3 text-sm text-stone-500">Turn services on for this location. Leave the price empty to use the default.</p>
        <ul className="divide-y divide-stone-100">
          {state.services.map((s) => {
            const on = loc.services.includes(s.id);
            return (
              <li key={s.id} className="flex flex-wrap items-center gap-3 py-3">
                <label className="flex min-w-48 flex-1 items-center gap-3 text-sm font-medium">
                  <input type="checkbox" checked={on} onChange={() => dispatch({ type: "toggleService", location: loc.id, service: s.id })} className="h-4 w-4 accent-brand-600" />{s.name}
                </label>
                <label className="flex items-center gap-2 text-sm text-stone-500">$
                  <input type="number" min="0" disabled={!on} placeholder={String(s.price)} value={loc.prices[s.id] ?? ""} aria-label={`${s.name} price at ${loc.name}`}
                    onChange={(e) => dispatch({ type: "setPrice", location: loc.id, service: s.id, price: e.target.value })} className={`${field} w-24 disabled:bg-stone-100`} />
                </label>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}

function Staff({ state, dispatch }) {
  return (
    <div className={`${card} overflow-x-auto`}>
      <h2 className="mb-1 font-semibold">Who works where</h2>
      <p className="mb-4 text-sm text-stone-500">Tick a box to assign a tutor to a location. Clients only see tutors assigned to the office they choose.</p>
      <table className="w-full min-w-[860px] text-sm">
        <thead><tr><th className="py-2 pr-3 text-left font-medium">Tutor</th>{state.locations.map((l) => <th key={l.id} className="px-1 py-2 text-center text-xs font-medium text-stone-500">{l.name}</th>)}</tr></thead>
        <tbody className="divide-y divide-stone-100">
          {state.staff.map((s) => (
            <tr key={s.id}>
              <td className="py-3 pr-3"><div className="font-medium">{s.name}</div><div className="text-xs text-stone-500">{s.services.map((id) => state.services.find((x) => x.id === id)?.name).join(", ")}</div></td>
              {state.locations.map((l) => (
                <td key={l.id} className="text-center">
                  <input type="checkbox" checked={s.locations.includes(l.id)} aria-label={`${s.name} at ${l.name}`} onChange={() => dispatch({ type: "toggleStaffLocation", staff: s.id, location: l.id })} className="h-4 w-4 accent-brand-600" />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
