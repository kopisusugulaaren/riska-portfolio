// Starting data for the demo (a tutoring company with nine offices). All names are fictional.
// Changes made in the admin dashboard are saved in the browser (localStorage).

export const SERVICES = [
  { id: "math", name: "Math tutoring", minutes: 60, price: 55 },
  { id: "english", name: "English & writing", minutes: 60, price: 50 },
  { id: "sat", name: "SAT prep", minutes: 90, price: 85 },
  { id: "science", name: "Science lab help", minutes: 60, price: 60 },
  { id: "coding", name: "Coding for kids", minutes: 45, price: 45 }
];

export const LOCATIONS = [
  { id: "downtown", name: "Downtown", address: "120 Main St", open: 9, close: 19, services: ["math", "english", "sat", "science"], prices: {} },
  { id: "northside", name: "Northside", address: "48 Oak Ave", open: 10, close: 18, services: ["math", "english", "coding"], prices: { math: 50 } },
  { id: "lakeview", name: "Lakeview", address: "9 Harbor Rd", open: 9, close: 17, services: ["sat", "english"], prices: {} },
  { id: "eastgate", name: "Eastgate", address: "301 Elm St", open: 11, close: 19, services: ["math", "science", "coding"], prices: {} },
  { id: "westfield", name: "Westfield", address: "77 Pine Ct", open: 9, close: 18, services: ["math", "english"], prices: { english: 45 } },
  { id: "riverside", name: "Riverside", address: "15 Mill Ln", open: 10, close: 19, services: ["sat", "math", "science"], prices: { sat: 90 } },
  { id: "hillcrest", name: "Hillcrest", address: "220 Summit Dr", open: 9, close: 16, services: ["coding", "math"], prices: {} },
  { id: "southpark", name: "South Park", address: "64 Birch Blvd", open: 12, close: 20, services: ["english", "sat"], prices: {} },
  { id: "airport", name: "Airport Plaza", address: "5 Terminal Way", open: 8, close: 15, services: ["math", "english", "science"], prices: {} }
];

export const STAFF = [
  { id: "s1", name: "Alicia Moreno", services: ["math", "sat"], locations: ["downtown", "riverside", "northside"] },
  { id: "s2", name: "Ben Okafor", services: ["english", "sat"], locations: ["downtown", "lakeview", "southpark"] },
  { id: "s3", name: "Chen Wei", services: ["science", "math"], locations: ["eastgate", "riverside", "airport"] },
  { id: "s4", name: "Dana Kowalski", services: ["coding", "math"], locations: ["northside", "eastgate", "hillcrest"] },
  { id: "s5", name: "Elif Demir", services: ["english"], locations: ["westfield", "northside", "airport"] },
  { id: "s6", name: "Farah Siddiqui", services: ["math", "english"], locations: ["westfield", "airport", "downtown"] },
  { id: "s7", name: "George Lin", services: ["sat", "science"], locations: ["lakeview", "riverside", "downtown"] },
  { id: "s8", name: "Hana Sato", services: ["coding"], locations: ["hillcrest", "eastgate"] }
];

// A few existing bookings so some slots are already taken
export const BOOKINGS = [
  { id: "B-1001", location: "downtown", service: "math", staff: "s1", date: offsetDate(1), time: "10:00", client: "Noah Park", email: "noah@example.com" },
  { id: "B-1002", location: "downtown", service: "sat", staff: "s7", date: offsetDate(1), time: "14:00", client: "Mia Ross", email: "mia@example.com" },
  { id: "B-1003", location: "northside", service: "coding", staff: "s4", date: offsetDate(2), time: "11:00", client: "Leo Grant", email: "leo@example.com" },
  { id: "B-1004", location: "riverside", service: "science", staff: "s3", date: offsetDate(1), time: "12:00", client: "Ava Chen", email: "ava@example.com" }
];

export function offsetDate(days) {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return d.toISOString().slice(0, 10);
}
