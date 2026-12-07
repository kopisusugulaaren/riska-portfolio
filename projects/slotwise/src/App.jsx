import { useState } from "react";
import Admin from "./Admin";
import Booking from "./Booking";
import { useStore } from "./store";

export default function App() {
  const [state, dispatch] = useStore();
  const [mode, setMode] = useState("client");

  return (
    <div className="min-h-screen">
      <header className="border-b border-stone-200 bg-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-4 px-4 py-4 sm:px-6">
          <span className="flex items-center gap-2 text-lg font-semibold"><span className="grid h-8 w-8 place-items-center rounded-lg bg-brand-600 text-white" aria-hidden="true">◷</span>Slotwise</span>
          <div role="group" aria-label="Switch view" className="ml-auto flex rounded-xl border border-stone-200 p-1">
            <button type="button" aria-pressed={mode === "client"} onClick={() => setMode("client")} className={`rounded-lg px-4 py-2 text-sm font-medium ${mode === "client" ? "bg-brand-600 text-white" : "text-stone-600"}`}>Client portal</button>
            <button type="button" aria-pressed={mode === "admin"} onClick={() => setMode("admin")} className={`rounded-lg px-4 py-2 text-sm font-medium ${mode === "admin" ? "bg-stone-900 text-white" : "text-stone-600"}`}>Admin dashboard</button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <div className="mb-8">
          <h1 className="text-3xl font-semibold tracking-tight">{mode === "client" ? "Book a tutoring session" : "Admin dashboard"}</h1>
          <p className="mt-1 text-stone-600">{mode === "client" ? "Choose an office first — we'll only show what's available there." : "One booking system and client database for every location."}</p>
        </div>
        {mode === "client" ? <Booking state={state} dispatch={dispatch} /> : <Admin state={state} dispatch={dispatch} />}
      </main>

      <footer className="mx-auto max-w-6xl px-4 pb-10 text-sm text-stone-500 sm:px-6">
        Concept project by Riska Nanda Istiqomah · Sample data saved in your browser ·{" "}
        <button type="button" className="underline" onClick={() => dispatch({ type: "reset" })}>Reset demo data</button>
      </footer>
    </div>
  );
}
