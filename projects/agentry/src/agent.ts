// Simulated agent. In a real product this file would call your backend / LLM API.
// Here it returns scripted plans so the UI can be demoed without any API key.

export type StepStatus = "running" | "done";
export interface Step { tool: string; detail: string; status: StepStatus; ms: number }
export interface Message { id: number; role: "user" | "agent"; text: string; steps?: Step[]; streaming?: boolean }
export interface Run { id: string; agent: string; task: string; status: "Succeeded" | "Running" | "Failed"; duration: string; tokens: number; started: string }

export const AGENTS = [
  { id: "research", name: "Research Analyst", desc: "Finds sources and writes cited summaries", tools: ["web.search", "web.read", "docs.write"] },
  { id: "support", name: "Support Triage", desc: "Reads tickets, tags them and drafts replies", tools: ["tickets.list", "kb.search", "tickets.reply"] },
  { id: "ops", name: "Ops Reporter", desc: "Pulls metrics and posts a daily summary", tools: ["metrics.query", "sheets.read", "slack.post"] }
];

export const RUNS: Run[] = [
  { id: "run_8f21", agent: "Support Triage", task: "Tag and route 42 new tickets", status: "Succeeded", duration: "1m 12s", tokens: 18420, started: "09:41" },
  { id: "run_8f20", agent: "Ops Reporter", task: "Daily metrics summary to #ops", status: "Succeeded", duration: "38s", tokens: 6210, started: "09:00" },
  { id: "run_8f1f", agent: "Research Analyst", task: "Competitor pricing pages, Q4", status: "Failed", duration: "2m 03s", tokens: 24880, started: "08:22" },
  { id: "run_8f1e", agent: "Support Triage", task: "Draft replies for priority tickets", status: "Succeeded", duration: "54s", tokens: 9930, started: "07:58" }
];

const SCRIPTS: Record<string, { steps: Omit<Step, "status">[]; answer: string }> = {
  research: {
    steps: [
      { tool: "web.search", detail: "query: \"{q}\" — 8 results", ms: 900 },
      { tool: "web.read", detail: "reading 3 most relevant pages", ms: 1200 },
      { tool: "docs.write", detail: "drafting summary with citations", ms: 800 }
    ],
    answer: "Here's a short summary based on three sources. The main points agree on scope and timing; one source adds a pricing detail the others don't mention. I've saved the full draft with citations to your workspace as \"Research notes\"."
  },
  support: {
    steps: [
      { tool: "tickets.list", detail: "found 12 open tickets matching your request", ms: 800 },
      { tool: "kb.search", detail: "matched 4 help-centre articles", ms: 900 },
      { tool: "tickets.reply", detail: "drafted 12 replies (not sent)", ms: 1000 }
    ],
    answer: "I grouped the 12 tickets into 3 themes: login issues (5), billing questions (4) and feature requests (3). Draft replies are ready for review — nothing has been sent."
  },
  ops: {
    steps: [
      { tool: "metrics.query", detail: "signups, activations, churn — last 24h", ms: 900 },
      { tool: "sheets.read", detail: "targets from \"Q4 goals\" sheet", ms: 700 },
      { tool: "slack.post", detail: "preview prepared for #ops (not posted)", ms: 800 }
    ],
    answer: "Signups are 6% above target, activations are on target and churn is slightly up. I prepared the summary for #ops — click Approve in Slack to post it."
  }
};

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

/** Runs the scripted plan, reporting each step and streaming the answer word by word. */
export async function runAgent(agentId: string, prompt: string, onStep: (steps: Step[]) => void, onText: (text: string, done: boolean) => void) {
  const script = SCRIPTS[agentId] ?? SCRIPTS.research;
  const steps: Step[] = [];
  for (const s of script.steps) {
    steps.push({ ...s, detail: s.detail.replace("{q}", prompt.slice(0, 40)), status: "running" });
    onStep([...steps]);
    await wait(s.ms);
    steps[steps.length - 1] = { ...steps[steps.length - 1], status: "done" };
    onStep([...steps]);
  }
  const words = script.answer.split(" ");
  let text = "";
  for (const w of words) {
    text += (text ? " " : "") + w;
    onText(text, false);
    await wait(35);
  }
  onText(text, true);
}
