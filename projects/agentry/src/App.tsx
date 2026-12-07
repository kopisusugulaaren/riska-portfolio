import { useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";
import { AGENTS, RUNS, runAgent } from "./agent";
import type { Message, Run } from "./agent";

type View = "chat" | "runs" | "settings";

const NAV: { id: View; label: string }[] = [
  { id: "chat", label: "Agent chat" },
  { id: "runs", label: "Runs" },
  { id: "settings", label: "Settings" }
];

export default function App() {
  const [view, setView] = useState<View>("chat");
  const [agentId, setAgentId] = useState(AGENTS[0].id);
  const [runs, setRuns] = useState<Run[]>(RUNS);
  const agent = AGENTS.find((a) => a.id === agentId)!;

  return (
    <div className="flex min-h-screen flex-col md:flex-row">
      <aside className="border-b border-ink-700 bg-ink-900 md:w-64 md:shrink-0 md:border-r md:border-b-0">
        <div className="flex items-center gap-2 px-5 py-4">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-accent-500 font-mono text-sm font-bold">A</span>
          <span className="font-semibold">Agentry</span>
          <span className="ml-auto rounded-md bg-ink-700 px-2 py-0.5 font-mono text-[11px] text-slate-400">demo</span>
        </div>
        <nav aria-label="Main" className="flex gap-1 overflow-x-auto px-3 pb-3 md:flex-col">
          {NAV.map((n) => (
            <button key={n.id} type="button" onClick={() => setView(n.id)} aria-current={view === n.id ? "page" : undefined}
              className={`whitespace-nowrap rounded-lg px-3 py-2.5 text-left text-sm font-medium ${view === n.id ? "bg-ink-700 text-white" : "text-slate-400 hover:bg-ink-800 hover:text-slate-200"}`}>
              {n.label}
            </button>
          ))}
        </nav>
        <div className="hidden px-5 pt-4 md:block">
          <p className="mb-2 font-mono text-[11px] uppercase tracking-wider text-slate-500">Agents</p>
          <ul className="space-y-1">
            {AGENTS.map((a) => (
              <li key={a.id}>
                <button type="button" onClick={() => { setAgentId(a.id); setView("chat"); }}
                  className={`flex w-full items-center gap-2 rounded-lg px-2 py-2 text-left text-sm ${a.id === agentId ? "text-white" : "text-slate-400 hover:text-slate-200"}`}>
                  <span className={`h-2 w-2 rounded-full ${a.id === agentId ? "bg-emerald-400" : "bg-ink-600"}`} aria-hidden="true" />
                  {a.name}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </aside>

      <main className="flex min-w-0 flex-1 flex-col">
        {view === "chat" && <Chat key={agentId} agent={agent} onAgentChange={setAgentId} onRun={(r) => setRuns((list) => [r, ...list])} />}
        {view === "runs" && <Runs runs={runs} />}
        {view === "settings" && <Settings />}
      </main>
    </div>
  );
}

/* ---------------- Chat ---------------- */
function Chat({ agent, onAgentChange, onRun }: { agent: (typeof AGENTS)[number]; onAgentChange: (id: string) => void; onRun: (r: Run) => void }) {
  const [messages, setMessages] = useState<Message[]>([
    { id: 0, role: "agent", text: `Hi! I'm ${agent.name}. ${agent.desc}. What should I work on?` }
  ]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" }); }, [messages]);

  async function send(e?: FormEvent, preset?: string) {
    e?.preventDefault();
    const prompt = (preset ?? input).trim();
    if (!prompt || busy) return;
    setInput("");
    setBusy(true);
    const started = performance.now();
    const agentMsgId = Date.now() + 1;
    setMessages((m) => [...m, { id: Date.now(), role: "user", text: prompt }, { id: agentMsgId, role: "agent", text: "", steps: [], streaming: true }]);
    const update = (patch: Partial<Message>) => setMessages((m) => m.map((x) => (x.id === agentMsgId ? { ...x, ...patch } : x)));

    await runAgent(agent.id, prompt, (steps) => update({ steps }), (text, done) => update({ text, streaming: !done }));

    const secs = Math.round((performance.now() - started) / 1000);
    onRun({ id: "run_" + Math.random().toString(16).slice(2, 6), agent: agent.name, task: prompt, status: "Succeeded", duration: `${secs}s`, tokens: 2000 + prompt.length * 37, started: new Date().toTimeString().slice(0, 5) });
    setBusy(false);
  }

  const SUGGESTIONS: Record<string, string[]> = {
    research: ["Summarise this week's news on battery recycling", "Compare 3 project management tools"],
    support: ["Triage today's login tickets", "Draft replies for billing questions"],
    ops: ["Write today's metrics summary", "Flag anything off target"]
  };
  const suggestions = SUGGESTIONS[agent.id] ?? [];

  return (
    <>
      <header className="flex flex-wrap items-center gap-3 border-b border-ink-700 px-4 py-3 sm:px-6">
        <label htmlFor="agent" className="sr-only">Agent</label>
        <select id="agent" value={agent.id} onChange={(e) => onAgentChange(e.target.value)} className="min-h-10 rounded-lg border border-ink-600 bg-ink-800 px-3 text-sm font-medium">
          {AGENTS.map((a) => <option key={a.id} value={a.id}>{a.name}</option>)}
        </select>
        <div className="flex flex-wrap gap-1.5">
          {agent.tools.map((t) => <span key={t} className="rounded-md border border-ink-600 px-2 py-1 font-mono text-[11px] text-slate-400">{t}</span>)}
        </div>
      </header>

      <div className="flex-1 space-y-5 overflow-y-auto px-4 py-6 sm:px-6" aria-live="polite">
        {messages.map((m) => (
          <div key={m.id} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
            <div className={`max-w-[680px] rounded-2xl px-4 py-3 text-sm leading-relaxed ${m.role === "user" ? "bg-accent-600 text-white" : "border border-ink-700 bg-ink-900"}`}>
              {m.steps && m.steps.length > 0 && (
                <ol className="mb-3 space-y-1.5 border-b border-ink-700 pb-3 font-mono text-xs">
                  {m.steps.map((s, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span aria-hidden="true" className={s.status === "done" ? "text-emerald-400" : "animate-pulse text-amber-300"}>{s.status === "done" ? "✓" : "●"}</span>
                      <span><span className="text-accent-400">{s.tool}</span> <span className="text-slate-400">{s.detail}</span></span>
                    </li>
                  ))}
                </ol>
              )}
              {m.text ? <p className={m.streaming ? "caret" : ""}>{m.text}</p> : m.streaming && <p className="text-slate-500">Working…</p>}
            </div>
          </div>
        ))}
        <div ref={endRef} />
      </div>

      <div className="border-t border-ink-700 px-4 py-4 sm:px-6">
        {messages.length === 1 && (
          <div className="mb-3 flex flex-wrap gap-2">
            {suggestions.map((s) => (
              <button key={s} type="button" onClick={() => send(undefined, s)} className="rounded-full border border-ink-600 px-3 py-1.5 text-xs text-slate-300 hover:border-accent-400">{s}</button>
            ))}
          </div>
        )}
        <form onSubmit={send} className="flex gap-2">
          <label htmlFor="prompt" className="sr-only">Message</label>
          <input id="prompt" value={input} onChange={(e) => setInput(e.target.value)} disabled={busy} placeholder={busy ? "Agent is working…" : `Ask ${agent.name}…`}
            className="min-h-12 flex-1 rounded-xl border border-ink-600 bg-ink-900 px-4 text-sm placeholder:text-slate-500 disabled:opacity-60" />
          <button type="submit" disabled={busy || !input.trim()} className="min-h-12 rounded-xl bg-accent-500 px-5 text-sm font-semibold hover:bg-accent-600 disabled:opacity-40">Send</button>
        </form>
        <p className="mt-2 text-xs text-slate-500">Demo agent with scripted responses. Actions are previews only.</p>
      </div>
    </>
  );
}

/* ---------------- Runs ---------------- */
function Runs({ runs }: { runs: Run[] }) {
  const [filter, setFilter] = useState("All");
  const list = runs.filter((r) => filter === "All" || r.status === filter);
  const color = { Succeeded: "text-emerald-400", Running: "text-amber-300", Failed: "text-rose-400" };
  return (
    <div className="px-4 py-6 sm:px-6">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-xl font-semibold">Runs</h1>
        <div role="group" aria-label="Filter runs" className="flex gap-1 rounded-lg border border-ink-700 p-1">
          {["All", "Succeeded", "Failed"].map((f) => (
            <button key={f} type="button" aria-pressed={filter === f} onClick={() => setFilter(f)} className={`rounded-md px-3 py-1.5 text-sm ${filter === f ? "bg-ink-700 text-white" : "text-slate-400"}`}>{f}</button>
          ))}
        </div>
      </div>
      <div className="overflow-x-auto rounded-xl border border-ink-700">
        <table className="w-full min-w-[680px] text-left text-sm">
          <thead className="bg-ink-900 text-xs uppercase tracking-wide text-slate-500">
            <tr><th className="px-4 py-3 font-medium">Run</th><th className="px-4 py-3 font-medium">Agent</th><th className="px-4 py-3 font-medium">Task</th><th className="px-4 py-3 font-medium">Status</th><th className="px-4 py-3 text-right font-medium">Duration</th><th className="px-4 py-3 text-right font-medium">Tokens</th></tr>
          </thead>
          <tbody className="divide-y divide-ink-700">
            {list.map((r) => (
              <tr key={r.id} className="hover:bg-ink-900">
                <td className="px-4 py-3 font-mono text-xs text-slate-400">{r.id}<div>{r.started}</div></td>
                <td className="px-4 py-3">{r.agent}</td>
                <td className="max-w-[280px] truncate px-4 py-3 text-slate-300" title={r.task}>{r.task}</td>
                <td className={`px-4 py-3 font-medium ${color[r.status]}`}>{r.status}</td>
                <td className="px-4 py-3 text-right tabular-nums">{r.duration}</td>
                <td className="px-4 py-3 text-right tabular-nums">{r.tokens.toLocaleString("en-US")}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* ---------------- Settings ---------------- */
function Settings() {
  const [temperature, setTemperature] = useState(0.4);
  const [approval, setApproval] = useState(true);
  const [limit, setLimit] = useState("25000");
  const [saved, setSaved] = useState(false);
  const field = "min-h-11 w-full rounded-lg border border-ink-600 bg-ink-900 px-3 text-sm";

  return (
    <form className="max-w-2xl space-y-6 px-4 py-6 sm:px-6" onSubmit={(e) => { e.preventDefault(); setSaved(true); setTimeout(() => setSaved(false), 2500); }}>
      <h1 className="text-xl font-semibold">Settings</h1>
      <div className="space-y-2">
        <label htmlFor="model" className="text-sm font-medium">Default model</label>
        <select id="model" className={field}><option>Balanced (recommended)</option><option>Fast</option><option>Most capable</option></select>
      </div>
      <div className="space-y-2">
        <label htmlFor="temp" className="flex justify-between text-sm font-medium"><span>Creativity</span><span className="font-mono text-slate-400">{temperature.toFixed(1)}</span></label>
        <input id="temp" type="range" min="0" max="1" step="0.1" value={temperature} onChange={(e) => setTemperature(Number(e.target.value))} className="w-full accent-accent-500" />
      </div>
      <div className="space-y-2">
        <label htmlFor="limit" className="text-sm font-medium">Token limit per run</label>
        <input id="limit" type="number" inputMode="numeric" value={limit} onChange={(e) => setLimit(e.target.value)} className={field} />
      </div>
      <label className="flex items-start gap-3 rounded-xl border border-ink-700 p-4">
        <input type="checkbox" checked={approval} onChange={(e) => setApproval(e.target.checked)} className="mt-1 h-4 w-4 accent-accent-500" />
        <span><span className="block text-sm font-medium">Require approval before actions</span><span className="text-sm text-slate-400">Agents prepare emails, posts and replies but wait for a person to approve them.</span></span>
      </label>
      <div className="flex items-center gap-3">
        <button type="submit" className="min-h-11 rounded-lg bg-accent-500 px-5 text-sm font-semibold hover:bg-accent-600">Save settings</button>
        <span role="status" className="text-sm text-emerald-400">{saved ? "Saved" : ""}</span>
      </div>
    </form>
  );
}
