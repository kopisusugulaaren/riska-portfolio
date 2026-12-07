// Sample data for the demo. All patients and staff are fictional.

export type Role = "admin" | "doctor" | "frontdesk";
export type AppointmentStatus = "Scheduled" | "Checked in" | "In consultation" | "Completed" | "Cancelled";
export type InvoiceStatus = "Paid" | "Pending" | "Overdue";

export interface Patient {
  id: string;
  name: string;
  age: number;
  gender: "F" | "M";
  phone: string;
  department: string;
  doctor: string;
  status: "Outpatient" | "Admitted" | "Discharged";
  lastVisit: string;
}

export interface Appointment {
  id: string;
  time: string;
  patient: string;
  doctor: string;
  department: string;
  status: AppointmentStatus;
}

export interface Invoice {
  id: string;
  patient: string;
  date: string;
  amount: number;
  status: InvoiceStatus;
}

export const ROLES: { id: Role; label: string; user: string }[] = [
  { id: "admin", label: "Hospital admin", user: "Rachel Kim" },
  { id: "doctor", label: "Doctor", user: "Dr. Samuel Ortiz" },
  { id: "frontdesk", label: "Front desk", user: "Lina Haddad" }
];

export const DEPARTMENTS = ["Cardiology", "Pediatrics", "Orthopedics", "General Medicine", "Dermatology"];

export const PATIENTS: Patient[] = [
  { id: "P-1042", name: "Maria Lopez", age: 54, gender: "F", phone: "555-0141", department: "Cardiology", doctor: "Dr. Samuel Ortiz", status: "Admitted", lastVisit: "2026-11-09" },
  { id: "P-1043", name: "James Carter", age: 8, gender: "M", phone: "555-0187", department: "Pediatrics", doctor: "Dr. Aisha Bello", status: "Outpatient", lastVisit: "2026-11-10" },
  { id: "P-1044", name: "Hannah Weiss", age: 31, gender: "F", phone: "555-0112", department: "Dermatology", doctor: "Dr. Kenji Mori", status: "Outpatient", lastVisit: "2026-11-07" },
  { id: "P-1045", name: "Omar Haddad", age: 67, gender: "M", phone: "555-0195", department: "Orthopedics", doctor: "Dr. Elena Rossi", status: "Admitted", lastVisit: "2026-11-08" },
  { id: "P-1046", name: "Grace Kim", age: 42, gender: "F", phone: "555-0163", department: "General Medicine", doctor: "Dr. Samuel Ortiz", status: "Discharged", lastVisit: "2026-11-03" },
  { id: "P-1047", name: "Lucas Silva", age: 25, gender: "M", phone: "555-0128", department: "General Medicine", doctor: "Dr. Samuel Ortiz", status: "Outpatient", lastVisit: "2026-11-10" },
  { id: "P-1048", name: "Amina Yusuf", age: 36, gender: "F", phone: "555-0176", department: "Cardiology", doctor: "Dr. Samuel Ortiz", status: "Outpatient", lastVisit: "2026-11-06" },
  { id: "P-1049", name: "Peter Novak", age: 71, gender: "M", phone: "555-0150", department: "Orthopedics", doctor: "Dr. Elena Rossi", status: "Admitted", lastVisit: "2026-11-05" }
];

export const APPOINTMENTS: Appointment[] = [
  { id: "A-301", time: "08:30", patient: "Lucas Silva", doctor: "Dr. Samuel Ortiz", department: "General Medicine", status: "Completed" },
  { id: "A-302", time: "09:15", patient: "James Carter", doctor: "Dr. Aisha Bello", department: "Pediatrics", status: "In consultation" },
  { id: "A-303", time: "10:00", patient: "Amina Yusuf", doctor: "Dr. Samuel Ortiz", department: "Cardiology", status: "Checked in" },
  { id: "A-304", time: "10:45", patient: "Hannah Weiss", doctor: "Dr. Kenji Mori", department: "Dermatology", status: "Scheduled" },
  { id: "A-305", time: "11:30", patient: "Grace Kim", doctor: "Dr. Samuel Ortiz", department: "General Medicine", status: "Scheduled" },
  { id: "A-306", time: "13:00", patient: "Peter Novak", doctor: "Dr. Elena Rossi", department: "Orthopedics", status: "Scheduled" },
  { id: "A-307", time: "14:15", patient: "Maria Lopez", doctor: "Dr. Samuel Ortiz", department: "Cardiology", status: "Cancelled" }
];

export const INVOICES: Invoice[] = [
  { id: "INV-2201", patient: "Maria Lopez", date: "2026-11-09", amount: 1840, status: "Pending" },
  { id: "INV-2200", patient: "Lucas Silva", date: "2026-11-10", amount: 120, status: "Paid" },
  { id: "INV-2199", patient: "Omar Haddad", date: "2026-11-08", amount: 2650, status: "Pending" },
  { id: "INV-2198", patient: "Grace Kim", date: "2026-11-03", amount: 430, status: "Paid" },
  { id: "INV-2197", patient: "Peter Novak", date: "2026-10-21", amount: 980, status: "Overdue" },
  { id: "INV-2196", patient: "Hannah Weiss", date: "2026-10-30", amount: 95, status: "Paid" }
];

// Beds in use per ward (used by the occupancy chart)
export const WARDS = [
  { name: "Cardiology", used: 18, total: 24 },
  { name: "Orthopedics", used: 14, total: 20 },
  { name: "Pediatrics", used: 9, total: 16 },
  { name: "General", used: 27, total: 30 }
];

// Patient visits over the last 7 days
export const VISITS = [
  { day: "Wed", count: 112 }, { day: "Thu", count: 128 }, { day: "Fri", count: 141 },
  { day: "Sat", count: 86 }, { day: "Sun", count: 64 }, { day: "Mon", count: 152 }, { day: "Tue", count: 137 }
];
