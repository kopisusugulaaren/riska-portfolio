// Workflow definition and sample records. All agencies, people and places are fictional.
// A record moves through six stages; each stage belongs to one role at one agency.

export const ROLES = [
  { id: "inspector", name: "Field Inspector", agency: "Public Works", person: "Tomas Reyes", action: "Submit report" },
  { id: "engineer", name: "District Engineer", agency: "Water Authority", person: "Aisha Rahman", action: "Approve assessment" },
  { id: "budget", name: "Budget Officer", agency: "Finance Dept.", person: "Mei Tan", action: "Release funds" },
  { id: "procurement", name: "Procurement Lead", agency: "Procurement Office", person: "Daniel Osei", action: "Assign contractor" },
  { id: "contractor", name: "Site Supervisor", agency: "Contractor", person: "Ravi Patel", action: "Mark work complete" },
  { id: "auditor", name: "Auditor", agency: "Audit Office", person: "Sara Lindqvist", action: "Verify and close" }
];

export const STAGES = ["New", "Reported", "Assessed", "Funded", "Contracted", "Repaired"]; // stage 6 = Closed
// Who acts at each stage index (stage 6 = closed, nobody)
export const OWNER = ["inspector", "engineer", "budget", "procurement", "contractor", "auditor"];
// Who approves change requests
export const APPROVER = "engineer";

export const DISTRICTS = [
  { id: "north", name: "North", x: 160, y: 70 },
  { id: "river", name: "Riverside", x: 300, y: 120 },
  { id: "central", name: "Central", x: 190, y: 190 },
  { id: "east", name: "East Hills", x: 330, y: 230 },
  { id: "south", name: "South", x: 120, y: 270 }
];

const now = Date.now();
const ago = (h) => new Date(now - h * 3600_000).toISOString();

function rec(id, title, district, stage, cost, log) {
  return { id, title, district, stage, cost, contractor: stage >= 4 ? "BlueLine Works" : "", changes: [], log };
}

export const SAMPLE_RECORDS = [
  // The demo record walked through all six roles
  { id: "WP-1024", title: "Broken water point, Market Square", district: "central", stage: 0, cost: 4200, contractor: "", changes: [],
    log: [{ at: ago(2), by: "Tomas Reyes", role: "Field Inspector", text: "Record created from field visit" }], demo: true },
  rec("WP-1019", "Leaking main valve, Elm Road", "north", 1, 9800, [{ at: ago(30), by: "Tomas Reyes", role: "Field Inspector", text: "Report submitted" }]),
  rec("WP-1017", "Pump failure at school borehole", "east", 2, 15600, [{ at: ago(52), by: "Aisha Rahman", role: "District Engineer", text: "Assessment approved" }]),
  rec("WP-1012", "Cracked storage tank", "south", 3, 22400, [{ at: ago(80), by: "Mei Tan", role: "Budget Officer", text: "Funds released" }]),
  rec("WP-1009", "Damaged pipe under bridge", "river", 4, 7300, [{ at: ago(120), by: "Daniel Osei", role: "Procurement Lead", text: "Contractor assigned" }]),
  rec("WP-1004", "Low pressure, Hill Street", "east", 5, 3100, [{ at: ago(160), by: "Ravi Patel", role: "Site Supervisor", text: "Work completed" }]),
  rec("WP-0998", "Blocked drain at clinic", "central", 6, 2600, [{ at: ago(240), by: "Sara Lindqvist", role: "Auditor", text: "Verified and closed" }]),
  rec("WP-0995", "Rusted standpipe, Canal Lane", "river", 6, 1900, [{ at: ago(300), by: "Sara Lindqvist", role: "Auditor", text: "Verified and closed" }])
];

export const PASSCODE = "relay2026";
