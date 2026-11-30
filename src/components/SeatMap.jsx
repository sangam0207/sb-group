import { useState, useMemo } from "react";
import { OCCUPIED, TOTAL_SEATS } from "../data";

export default function SeatMap({ selected, onSelect }) {
  const [hover, setHover] = useState(null);
  const seats = useMemo(() => Array.from({ length: TOTAL_SEATS }, (_, i) => i + 1), []);
  const free = TOTAL_SEATS - OCCUPIED.length;
  const cls = (n) =>
    OCCUPIED.includes(n) ? "cursor-not-allowed border-stone-200 bg-stone-200 text-stone-400"
    : selected === n ? "border-[#b8892b] bg-[#b8892b] text-white ring-2 ring-[#b8892b]/30"
    : "border-emerald-600/40 bg-emerald-50 text-emerald-800 hover:bg-emerald-600 hover:text-white";
  return (
    <div className="min-w-0 rounded-xl border border-stone-200 bg-white p-3 shadow-sm sm:p-5 md:p-8">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-stone-200 pb-5 text-sm text-stone-600">
        <div className="flex flex-wrap gap-x-4 gap-y-2">
          <span className="flex items-center gap-2"><i className="h-4 w-4 rounded border border-emerald-600/50 bg-emerald-50" />Free</span>
          <span className="flex items-center gap-2"><i className="h-4 w-4 rounded bg-stone-200" />Occupied</span>
          <span className="flex items-center gap-2"><i className="h-4 w-4 rounded bg-[#b8892b]" />Aapki seat</span>
        </div>
        <p className="w-full sm:w-auto"><b className="text-2xl text-stone-900">{free}</b> of {TOTAL_SEATS} seats available</p>
      </div>
      <p className="mb-4 rounded bg-stone-100 py-1.5 text-center text-xs text-stone-500">Entrance</p>
      <div className="mx-auto grid max-w-2xl grid-cols-5 gap-1.5 min-[380px]:gap-2 sm:grid-cols-[repeat(5,1fr)_1.5rem_repeat(5,1fr)]">
        {seats.map((n) => {
          const occ = OCCUPIED.includes(n);
          return (
            <div key={n} className="contents">
              {(n - 1) % 10 === 5 && <span className="hidden sm:block" />}
              <div className="relative">
                <button type="button" disabled={occ} onClick={() => onSelect(selected === n ? null : n)}
                  onMouseEnter={() => setHover(n)} onMouseLeave={() => setHover(null)} onFocus={() => setHover(n)} onBlur={() => setHover(null)}
                  aria-label={`Seat ${n}, ${occ ? "occupied" : "free"}`}
                  className={`aspect-square min-h-10 w-full rounded-md border text-xs font-semibold transition sm:min-h-0 sm:text-sm ${cls(n)}`}>{n}</button>
                {hover === n && (
                  <span className="pointer-events-none absolute -top-9 left-1/2 z-10 -translate-x-1/2 whitespace-nowrap rounded bg-stone-900 px-2.5 py-1 text-xs font-medium text-white shadow-lg">
                    Seat {n} · {occ ? "Occupied" : selected === n ? "Selected" : "Free"}
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
