import { useEffect, useReducer } from "react";
import { BOOKINGS, LOCATIONS, SERVICES, STAFF } from "./data";

const KEY = "slotwise-state-v1";
const initial = { locations: LOCATIONS, services: SERVICES, staff: STAFF, bookings: BOOKINGS };

function reducer(state, action) {
  switch (action.type) {
    case "book":
      return { ...state, bookings: [...state.bookings, action.booking] };
    case "cancel":
      return { ...state, bookings: state.bookings.filter((b) => b.id !== action.id) };
    case "addLocation":
      return { ...state, locations: [...state.locations, action.location] };
    case "toggleService":
      return {
        ...state,
        locations: state.locations.map((l) => l.id !== action.location ? l : {
          ...l,
          services: l.services.includes(action.service) ? l.services.filter((s) => s !== action.service) : [...l.services, action.service]
        })
      };
    case "setPrice":
      return {
        ...state,
        locations: state.locations.map((l) => {
          if (l.id !== action.location) return l;
          const prices = { ...l.prices };
          if (action.price === "" || action.price == null) delete prices[action.service]; else prices[action.service] = Number(action.price);
          return { ...l, prices };
        })
      };
    case "setHours":
      return { ...state, locations: state.locations.map((l) => (l.id === action.location ? { ...l, open: action.open, close: action.close } : l)) };
    case "toggleStaffLocation":
      return {
        ...state,
        staff: state.staff.map((s) => s.id !== action.staff ? s : {
          ...s,
          locations: s.locations.includes(action.location) ? s.locations.filter((x) => x !== action.location) : [...s.locations, action.location]
        })
      };
    case "reset":
      return initial;
    default:
      return state;
  }
}

/** One central store for every location: bookings, services, staff and pricing. */
export function useStore() {
  const [state, dispatch] = useReducer(reducer, initial, (init) => {
    try { return JSON.parse(localStorage.getItem(KEY)) || init; } catch { return init; }
  });
  useEffect(() => {
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { /* storage blocked */ }
  }, [state]);
  return [state, dispatch];
}

/** Price for a service at a location (location override, else the default price). */
export function priceAt(state, locationId, serviceId) {
  const loc = state.locations.find((l) => l.id === locationId);
  const svc = state.services.find((s) => s.id === serviceId);
  return loc?.prices?.[serviceId] ?? svc?.price ?? 0;
}

/** Hourly start times for a staff member on a date, minus slots already booked. */
export function freeSlots(state, { location, staff, date }) {
  const loc = state.locations.find((l) => l.id === location);
  if (!loc) return [];
  const taken = new Set(state.bookings.filter((b) => b.staff === staff && b.date === date).map((b) => b.time));
  const slots = [];
  for (let h = loc.open; h < loc.close; h++) {
    const t = String(h).padStart(2, "0") + ":00";
    if (!taken.has(t)) slots.push(t);
  }
  return slots;
}
