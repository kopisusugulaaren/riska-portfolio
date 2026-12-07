import { useEffect, useMemo, useReducer, useState } from "react";
import { APPROVER, DISTRICTS, OWNER, PASSCODE, ROLES, SAMPLE_RECORDS, STAGES } from "./workflow";

const KEY = "relay-demo-v1";
const fresh = () => ({ records: SAMPLE_RECORDS, role: "inspector" });
const roleOf = (id) => ROLES.find((r) => r.id === id);
const stageLabel = (s) => (s >= 6 ? "Closed" : STAGES[s] + (s === 0 ? "" : ""));
const statusLabel = (s) => (s >= 6 ? "Closed" : `Waiting: ${roleOf(OWNER[s]).name}`);

function entry(role, text) {
  const r = roleOf(role);
  return { at: new Date().toISOString(), by: r.person, role: r.name, text };
}

function reducer(state, a) {
  const update = (id, fn) => ({ ...state, records: state.records.map((r) => (r.id === id ? fn(r) : r)) });
  switch (a.type) {
    case "role": return { ...state, role: a.role };
    case "advance":
      return update(a.id, (r) => ({
        ...r, stage: r.stage + 1, contractor: a.contractor ?? r.contractor,
        log: [entry(state.role, `${roleOf(state.role).action}${a.note ? ` — “${a.note}”` : ""}`), ...r.log]
      }));
    case "requestChange":
      return update(a.id, (r) => ({
        ...r,
        changes: [{ id: Date.now(), field: "cost", from: r.cost, to: a.to, reason: a.reason, by: roleOf(state.role).person, status: "Pending" }, ...r.changes],
        log: [entry(state.role, `Requested cost change $${r.cost.toLocaleString()} → $${a.to.toLocaleString()}`), ...r.log]
      }));
    case "decide":
      return update(a.id, (r) => {
        const c = r.changes.find((x) => x.id === a.changeId);
        return {
          ...r,
          cost: a.approve ? c.to : r.cost,
          changes: r.changes.map((x) => (x.id === a.changeId ? { ...x, status: a.approve ? "Approved" : "Rejected" } : x)),
          log: [entry(state.role, `${a.approve ? "Approved" : "Rejected"} cost change to $${c.to.toLocaleString()}`), ...r.log]
        };
      });
    case "reset": return fresh();
    default: return state;
  }
}

export default function App() {
  const [unlocked, setUnlocked] = useState(() => { try { return sessionStorage.getItem("relay-unlocked") === "1"; } catch { return false; } });
  const [state, dispatch] = useReducer(reducer, null, () => { try { return JSON.parse(localStorage.getItem(KEY)) || fresh(); } catch { return fresh(); } });
  const [view, setView] = useState({ name: "list" });

  useEffect(() => { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { /* ignore */ } }, [state]);

  if (!unlocked) return <Gate onUnlock={() => { setUnlocked(true); try { sessionStorage.setItem("relay-unlocked", "1"); } catch { /* ignore */ } }} />;

  const role = roleOf(state.role);
  const record = view.name === "record" ? state.records.find((r) => r.id === view.id) : null;

  return (
    <div className="min-h-screen pb-28">
      <header className="bg-gov-900 text-white">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center gap-3 px-4 py-3">
          <button type="button" onClick={() => setView({ name: "list" })} className="flex items-center gap-2 font-semibold"><span className="grid h-8 w-8 place-items-center rounded-lg bg-white/15" aria-hidden="true">⇄</span>Relay</button>
          <nav aria-label="Main" className="ml-auto flex gap-1 text-sm">
            <button type="button" aria-current={view.name !== "report" ? "page" : undefined} onClick={() => setView({ name: "list" })} className={`rounded-lg px-3 py-2 ${view.name !== "report" ? "bg-white/15" : "text-white/75"}`}>Records</button>
            <button type="button" aria-current={view.name === "report" ? "page" : undefined} onClick={() => setView({ name: "report" })} className={`rounded-lg px-3 py-2 ${view.name === "report" ? "bg-white/15" : "text-white/75"}`}>Report</button>
          </nav>
        </div>
        <div className="mx-auto max-w-5xl px-4 pb-3 text-sm text-white/80">Signed in as <b className="text-white">{role.person}</b> · {role.name}, {role.agency}</div>
      </header>

      <main className="mx-auto max-w-5xl px-4 py-5">
        {view.name === "list" && <Records state={state} open={(id) => setView({ name: "record", id })} />}
        {view.name === "record" && record && <RecordPage record={record} state={state} dispatch={dispatch} back={() => setView({ name: "list" })} />}
        {view.name === "report" && <Report state={state} open={(id) => setView({ name: "record", id })} />}
      </main>

      <DemoBar state={state} dispatch={dispatch} onReset={() => { dispatch({ type: "reset" }); setView({ name: "list" }); }} />
    </div>
  );
}

/* ---------------- Passcode gate ---------------- */
function Gate({ onUnlock }) {
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  return (
    <main className="grid min-h-screen place-items-center bg-gov-900 p-4">
      <form onSubmit={(e) => { e.preventDefault(); if (code.trim() === PASSCODE) onUnlock(); else setError("That passcode is not correct."); }}
        className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-xl">
        <h1 className="text-xl font-semibold">Relay · demo access</h1>
        <p className="mt-1 text-sm text-slate-600">Enter the passcode to view the clickable demo.</p>
        <label htmlFor="code" className="mt-5 block text-sm font-medium">Passcode</label>
        <input id="code" type="password" value={code} onChange={(e) => setCode(e.target.value)} autoFocus aria-describedby="code-help"
          className="mt-1 min-h-12 w-full rounded-xl border border-slate-300 px-3" />
        <p id="code-help" className="mt-2 text-xs text-slate-500">Demo passcode: <code className="rounded bg-slate-100 px-1">{PASSCODE}</code></p>
        {error && <p role="alert" className="mt-2 text-sm text-rose-600">{error}</p>}
        <button type="submit" className="mt-5 min-h-12 w-full rounded-xl bg-gov-600 font-semibold text-white hover:bg-gov-700">Enter demo</button>
      </form>
    </main>
  );
}

/* ---------------- Records list ---------------- */
function Records({ state, open }) {
  const [q, setQ] = useState("");
  const [stage, setStage] = useState("all");
  const [mine, setMine] = useState(false);
  const list = state.records.filter((r) =>
    (stage === "all" || String(Math.min(r.stage, 6)) === stage) &&
    (!mine || OWNER[r.stage] === state.role) &&
    `${r.id} ${r.title} ${r.district}`.toLowerCase().includes(q.trim().toLowerCase()));
  const waiting = state.records.filter((r) => OWNER[r.stage] === state.role).length;

  return (
    <>
      <div className="mb-4 flex flex-wrap items-end justify-between gap-2">
        <h1 className="text-2xl font-semibold">Records</h1>
        <p className="text-sm text-slate-600"><b>{waiting}</b> waiting for you</p>
      </div>
      <div className="mb-4 grid gap-2 sm:grid-cols-[1fr_auto_auto]">
        <label className="sr-only" htmlFor="q">Search records</label>
        <input id="q" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search by ID, title or district" className="min-h-12 rounded-xl border border-slate-300 bg-white px-3" />
        <label className="sr-only" htmlFor="stage">Stage</label>
        <select id="stage" value={stage} onChange={(e) => setStage(e.target.value)} className="min-h-12 rounded-xl border border-slate-300 bg-white px-3">
          <option value="all">All stages</option>{STAGES.map((s, i) => <option key={s} value={i}>{s}</option>)}<option value="6">Closed</option>
        </select>
        <label className="flex min-h-12 items-center gap-2 rounded-xl border border-slate-300 bg-white px-3 text-sm">
          <input type="checkbox" checked={mine} onChange={(e) => setMine(e.target.checked)} className="h-4 w-4" /> My queue
        </label>
      </div>
      <ul className="space-y-2">
        {list.map((r) => (
          <li key={r.id}>
            <button type="button" onClick={() => open(r.id)} className="flex w-full flex-wrap items-center gap-x-3 gap-y-1 rounded-xl border border-slate-200 bg-white p-4 text-left hover:border-gov-600">
              <span className="font-mono text-xs text-slate-500">{r.id}</span>
              {r.demo && <span className="rounded-full bg-amber-100 px-2 py-0.5 text-xs font-semibold text-amber-800">Demo record</span>}
              <span className="w-full font-medium sm:w-auto sm:flex-1">{r.title}</span>
              <StagePill stage={r.stage} />
              {OWNER[r.stage] === state.role && <span className="rounded-full bg-gov-600 px-2 py-0.5 text-xs font-semibold text-white">Your turn</span>}
            </button>
          </li>
        ))}
      </ul>
      {list.length === 0 && <p className="py-8 text-center text-slate-500">No records match.</p>}
    </>
  );
}

function StagePill({ stage }) {
  const closed = stage >= 6;
  return <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${closed ? "bg-emerald-100 text-emerald-800" : "bg-gov-50 text-gov-700"}`}>{stageLabel(stage)}</span>;
}

/* ---------------- Record page ---------------- */
function RecordPage({ record: r, state, dispatch, back }) {
  const [note, setNote] = useState("");
  const [contractor, setContractor] = useState("BlueLine Works");
  const [changeTo, setChangeTo] = useState("");
  const [reason, setReason] = useState("");
  const [flash, setFlash] = useState("");
  const myTurn = OWNER[r.stage] === state.role;
  const pending = r.changes.filter((c) => c.status === "Pending");
  const district = DISTRICTS.find((d) => d.id === r.district);

  function act() {
    const next = r.stage + 1 < 6 ? roleOf(OWNER[r.stage + 1]) : null;
    dispatch({ type: "advance", id: r.id, note: note.trim(), contractor: state.role === "procurement" ? contractor : undefined });
    setNote("");
    setFlash(next ? `Sent to ${next.name} (${next.agency}). Switch role in the demo bar to continue.` : "Record closed.");
  }

  function requestChange(e) {
    e.preventDefault();
    const to = Number(changeTo);
    if (!to || to <= 0 || !reason.trim()) return setFlash("Enter a new cost and a reason for the change.");
    dispatch({ type: "requestChange", id: r.id, to, reason: reason.trim() });
    setChangeTo(""); setReason("");
    setFlash(`Change request sent to ${roleOf(APPROVER).name} for approval.`);
  }

  return (
    <div className="space-y-4">
      <button type="button" onClick={back} className="text-sm font-medium text-gov-700">← All records</button>
      <section className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6">
        <p className="font-mono text-xs text-slate-500">{r.id}</p>
        <h1 className="mt-1 text-xl font-semibold sm:text-2xl">{r.title}</h1>
        <dl className="mt-4 grid grid-cols-2 gap-3 text-sm sm:grid-cols-4">
          <div><dt className="text-slate-500">District</dt><dd className="font-medium">{district?.name}</dd></div>
          <div><dt className="text-slate-500">Estimated cost</dt><dd className="font-medium">${r.cost.toLocaleString()}</dd></div>
          <div><dt className="text-slate-500">Contractor</dt><dd className="font-medium">{r.contractor || "—"}</dd></div>
          <div><dt className="text-slate-500">Status</dt><dd className="font-medium">{statusLabel(r.stage)}</dd></div>
        </dl>
        <ol className="mt-5 grid grid-cols-6 gap-1" aria-label="Progress">
          {STAGES.map((s, i) => (
            <li key={s} className="text-center text-[10px] font-medium text-slate-500 sm:text-xs">
              <span className={`mb-1 block h-2 rounded-full ${i < r.stage ? "bg-emerald-500" : i === r.stage ? "bg-gov-600" : "bg-slate-200"}`} />
              <span className="hidden sm:inline">{s}</span>
            </li>
          ))}
        </ol>
      </section>

      {flash && <p role="status" className="rounded-xl bg-gov-50 p-3 text-sm text-gov-900">{flash}</p>}

      {r.stage < 6 && (
        <section className={`rounded-2xl border p-4 sm:p-6 ${myTurn ? "border-gov-600 bg-white" : "border-slate-200 bg-slate-50"}`}>
          <h2 className="font-semibold">{myTurn ? "Your action" : `Waiting for ${roleOf(OWNER[r.stage]).name}, ${roleOf(OWNER[r.stage]).agency}`}</h2>
          {myTurn ? (
            <div className="mt-3 space-y-3">
              {state.role === "procurement" && (
                <label className="block text-sm font-medium">Contractor
                  <select value={contractor} onChange={(e) => setContractor(e.target.value)} className="mt-1 min-h-12 w-full rounded-xl border border-slate-300 bg-white px-3">
                    <option>BlueLine Works</option><option>Northgate Civil</option><option>Hydra Repairs Co.</option>
                  </select>
                </label>
              )}
              <label className="block text-sm font-medium">Note (optional)
                <textarea value={note} onChange={(e) => setNote(e.target.value)} rows={2} className="mt-1 w-full rounded-xl border border-slate-300 p-3" />
              </label>
              <button type="button" onClick={act} className="min-h-12 w-full rounded-xl bg-gov-600 font-semibold text-white hover:bg-gov-700 sm:w-auto sm:px-6">{roleOf(state.role).action}</button>
            </div>
          ) : <p className="mt-1 text-sm text-slate-600">Use the demo bar below to switch to that role.</p>}
        </section>
      )}

      <section className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6">
        <h2 className="font-semibold">Change requests</h2>
        {pending.length > 0 && state.role === APPROVER && (
          <ul className="mt-3 space-y-2">
            {pending.map((c) => (
              <li key={c.id} className="rounded-xl border border-amber-300 bg-amber-50 p-3 text-sm">
                <p><b>{c.by}</b> wants to change the cost from ${c.from.toLocaleString()} to <b>${c.to.toLocaleString()}</b>: “{c.reason}”</p>
                <div className="mt-2 flex gap-2">
                  <button type="button" onClick={() => { dispatch({ type: "decide", id: r.id, changeId: c.id, approve: true }); setFlash("Change approved and applied."); }} className="min-h-11 rounded-lg bg-emerald-600 px-4 font-semibold text-white">Approve</button>
                  <button type="button" onClick={() => { dispatch({ type: "decide", id: r.id, changeId: c.id, approve: false }); setFlash("Change rejected."); }} className="min-h-11 rounded-lg border border-slate-300 bg-white px-4 font-semibold">Reject</button>
                </div>
              </li>
            ))}
          </ul>
        )}
        {pending.length > 0 && state.role !== APPROVER && <p className="mt-2 text-sm text-amber-800">{pending.length} change waiting for approval by the {roleOf(APPROVER).name}.</p>}
        {r.changes.filter((c) => c.status !== "Pending").map((c) => (
          <p key={c.id} className="mt-2 text-sm text-slate-600">Cost → ${c.to.toLocaleString()} · <b>{c.status}</b></p>
        ))}
        {r.stage < 6 && state.role !== APPROVER && (
          <form onSubmit={requestChange} className="mt-3 grid gap-2 sm:grid-cols-[160px_1fr_auto]" noValidate>
            <label className="sr-only" htmlFor="newcost">New cost</label>
            <input id="newcost" type="number" inputMode="numeric" placeholder="New cost ($)" value={changeTo} onChange={(e) => setChangeTo(e.target.value)} className="min-h-12 rounded-xl border border-slate-300 px-3" />
            <label className="sr-only" htmlFor="reason">Reason</label>
            <input id="reason" placeholder="Reason for change" value={reason} onChange={(e) => setReason(e.target.value)} className="min-h-12 rounded-xl border border-slate-300 px-3" />
            <button type="submit" className="min-h-12 rounded-xl border border-gov-600 px-4 font-semibold text-gov-700">Request change</button>
          </form>
        )}
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6">
        <h2 className="font-semibold">Activity log</h2>
        <ol className="mt-3 space-y-3">
          {r.log.map((l, i) => (
            <li key={i} className="border-l-2 border-gov-100 pl-3 text-sm">
              <p className="font-medium">{l.text}</p>
              <p className="text-slate-500">{l.by} · {l.role} · {new Date(l.at).toLocaleString("en-US", { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" })}</p>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}

/* ---------------- Summary report with map ---------------- */
function Report({ state, open }) {
  const counts = useMemo(() => [...STAGES, "Closed"].map((s, i) => ({ s, n: state.records.filter((r) => Math.min(r.stage, 6) === i).length })), [state.records]);
  const max = Math.max(...counts.map((c) => c.n), 1);
  const color = (stage) => (stage >= 6 ? "#059669" : stage >= 3 ? "#D97706" : "#DC2626");

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">Summary report</h1>
      <section className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6">
        <h2 className="mb-3 font-semibold">Records by stage</h2>
        <ul className="space-y-2">
          {counts.map((c) => (
            <li key={c.s} className="grid grid-cols-[90px_1fr_24px] items-center gap-3 text-sm">
              <span>{c.s}</span>
              <span className="h-3 rounded-full bg-slate-100"><span className="block h-3 rounded-full bg-gov-600" style={{ width: `${(c.n / max) * 100}%` }} /></span>
              <span className="text-right font-medium">{c.n}</span>
            </li>
          ))}
        </ul>
      </section>
      <section className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6">
        <h2 className="font-semibold">District map</h2>
        <p className="mb-3 text-sm text-slate-600">Markers update as records move. Red: early stages · amber: funded / in progress · green: closed.</p>
        <svg viewBox="0 0 440 320" className="h-auto w-full rounded-xl bg-slate-50" role="img" aria-label="Map of districts with record markers">
          <path d="M20 160 C 120 120, 220 200, 420 140" stroke="#93C5FD" strokeWidth="14" fill="none" strokeLinecap="round" />
          {DISTRICTS.map((d) => (
            <g key={d.id}>
              <circle cx={d.x} cy={d.y} r="48" fill="#E2E8F0" opacity=".6" />
              <text x={d.x} y={d.y - 52} textAnchor="middle" fontSize="12" fill="#475569" fontWeight="600">{d.name}</text>
            </g>
          ))}
          {state.records.map((r, i) => {
            const d = DISTRICTS.find((x) => x.id === r.district);
            const angle = (i * 137.5 * Math.PI) / 180;
            const cx = d.x + Math.cos(angle) * 22, cy = d.y + Math.sin(angle) * 22;
            return (
              <g key={r.id} onClick={() => open(r.id)} style={{ cursor: "pointer" }}>
                <title>{`${r.id}: ${r.title} — ${stageLabel(r.stage)}`}</title>
                <circle cx={cx} cy={cy} r={r.demo ? 11 : 8} fill={color(r.stage)} stroke="#fff" strokeWidth="3" />
                {r.demo && <circle cx={cx} cy={cy} r="16" fill="none" stroke={color(r.stage)} strokeWidth="2" opacity=".6" />}
              </g>
            );
          })}
        </svg>
      </section>
    </div>
  );
}

/* ---------------- Demo bar ---------------- */
function DemoBar({ state, dispatch, onReset }) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-20 border-t border-slate-300 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center gap-2 px-4 py-3">
        <span className="rounded-md bg-amber-100 px-2 py-1 text-xs font-bold text-amber-900">DEMO</span>
        <label htmlFor="role" className="text-sm font-medium">Role</label>
        <select id="role" value={state.role} onChange={(e) => dispatch({ type: "role", role: e.target.value })} className="min-h-11 min-w-0 flex-1 rounded-lg border border-slate-300 bg-white px-2 text-sm sm:flex-none">
          {ROLES.map((r, i) => <option key={r.id} value={r.id}>{i + 1}. {r.name} — {r.agency}</option>)}
        </select>
        <button type="button" onClick={onReset} className="min-h-11 rounded-lg border border-slate-300 px-3 text-sm font-semibold">Reset demo</button>
      </div>
    </div>
  );
}
