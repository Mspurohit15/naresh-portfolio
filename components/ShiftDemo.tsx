"use client";

import { useState } from "react";
import { Check, Mic, RotateCcw, X } from "lucide-react";

const days = ["Mon", "Tue", "Wed", "Thu", "Fri"];
const people = ["Anna", "Ben", "Carla"];

type Rota = Record<string, string>; // key: "Ben-Tue"

const start: Rota = {
  "Anna-Mon": "9–17", "Anna-Wed": "9–17", "Anna-Thu": "9–17",
  "Ben-Tue": "9–17", "Ben-Wed": "12–20", "Ben-Fri": "9–17",
  "Carla-Mon": "12–20", "Carla-Tue": "12–20", "Carla-Thu": "12–20",
};

type Request = { say: string; summary: string[]; change: Rota };

// An empty string means the shift is removed.
const requests: Request[] = [
  {
    say: "Move Ben from Tuesday to Thursday.",
    summary: ["Delete: Ben, Tuesday 9–17", "Create: Ben, Thursday 9–17"],
    change: { "Ben-Tue": "", "Ben-Thu": "9–17" },
  },
  {
    say: "Anna works Friday, two to ten.",
    summary: ["Create: Anna, Friday 14–22"],
    change: { "Anna-Fri": "14–22" },
  },
  {
    say: "Carla starts at ten on Monday.",
    summary: ["Edit: Carla, Monday 12–20 to 10–18"],
    change: { "Carla-Mon": "10–18" },
  },
];

export default function ShiftDemo() {
  const [rota, setRota] = useState<Rota>(start);
  const [pending, setPending] = useState<number | null>(0);
  const [done, setDone] = useState<number[]>([]);
  const [note, setNote] = useState("");

  const draft = pending === null ? null : requests[pending];

  const approve = () => {
    if (pending === null || !draft) return;
    setRota({ ...rota, ...draft.change });
    setDone([...done, pending]);
    setPending(null);
    setNote("Approved. The schedule is updated.");
  };
  const reject = () => {
    setPending(null);
    setNote("Rejected. Nothing was changed.");
  };
  const reset = () => {
    setRota(start);
    setDone([]);
    setPending(0);
    setNote("");
  };

  return (
    <div className="grid gap-px overflow-hidden rounded-lg border border-line bg-line lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
      <div className="min-w-0 bg-ground p-5 sm:p-7">
        <h3 className="text-xl font-bold">1. The manager says</h3>
        <div className="mt-4 flex flex-col gap-2">
          {requests.map((r, i) => {
            const active = pending === i;
            const used = done.includes(i);
            return (
              <button
                key={r.say}
                type="button"
                disabled={used}
                aria-pressed={active}
                onClick={() => {
                  setPending(i);
                  setNote("");
                }}
                className={`flex min-h-[48px] items-center gap-3 rounded-md border px-4 py-2 text-left font-medium ${
                  active ? "border-signal bg-signal text-on-signal" : used ? "border-line text-soft" : "border-line hover:border-ink"
                }`}
              >
                {used ? <Check size={18} className="shrink-0" /> : <Mic size={18} className="shrink-0" />}
                {r.say}
              </button>
            );
          })}
        </div>

        <h3 className="mt-8 text-xl font-bold">2. The assistant asks first</h3>
        <div className="mt-3 min-h-[148px]" aria-live="polite">
          {draft ? (
            <>
              <ul className="space-y-1">
                {draft.summary.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
              <div className="mt-4 flex flex-wrap gap-2">
                <button type="button" onClick={approve} className="btn-solid">
                  <Check size={18} /> Approve
                </button>
                <button type="button" onClick={reject} className="btn-line">
                  <X size={18} /> Reject
                </button>
              </div>
            </>
          ) : (
            <>
              <p>{note}</p>
              <p className="mt-1 text-soft">
                {done.length === requests.length ? "That was every example." : "Pick another sentence to continue."}
              </p>
              <button type="button" onClick={reset} className="btn-line mt-4">
                <RotateCcw size={17} /> Start again
              </button>
            </>
          )}
        </div>
      </div>

      <div className="flex min-w-0 flex-col bg-ground p-4 sm:p-7">
        <h3 className="text-xl font-bold">3. Then the schedule changes</h3>
        <table className="mt-4 w-full flex-1 table-fixed border-separate border-spacing-1 text-[13px] sm:text-base">
          <caption className="sr-only">Sample week schedule. Yellow cells are waiting for approval.</caption>
          <thead>
            <tr>
              <th scope="col" className="w-[17%] text-left font-medium"><span className="sr-only">Name</span></th>
              {days.map((d) => (
                <th key={d} scope="col" className="pb-1 text-center font-medium text-soft">{d}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {people.map((p) => (
              <tr key={p}>
                <th scope="row" className="text-left font-semibold">{p}</th>
                {days.map((d) => {
                  const key = `${p}-${d}`;
                  const changes = draft !== null && key in draft.change;
                  const current = rota[key];
                  const removing = changes && draft.change[key] === "";
                  const text = changes && !removing ? draft.change[key] : current;
                  return (
                    <td
                      key={d}
                      className={`h-16 rounded text-center font-semibold tabular-nums sm:h-20 ${
                        changes ? "bg-signal text-on-signal" : current ? "bg-ink text-ground" : "bg-panel"
                      }`}
                    >
                      {removing ? <s>{text}</s> : text}
                      {changes && <span className="sr-only"> waiting for approval</span>}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
        <p className="mt-4 text-sm text-soft">
          A simplified demo I made for this site, with sample names and shifts. Yellow cells wait for approval.
        </p>
      </div>
    </div>
  );
}
