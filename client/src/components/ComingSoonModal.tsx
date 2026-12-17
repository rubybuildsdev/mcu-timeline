import { X } from "lucide-react";
import { COMING_SOON } from "../data";

export function ComingSoonModal({ onClose }: { onClose: () => void }) {
  const phase6 = COMING_SOON.filter((i) => i.phase === "phase6");
  const phase7 = COMING_SOON.filter((i) => i.phase === "phase7");
  const featured = COMING_SOON.find((i) => i.id === "secretwars");
  const typeLabel = (t: "movie" | "series" | "special") =>
    t === "movie" ? "Film" : t === "special" ? "Spesial" : "Serial";

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Jadwal Coming Soon MCU"
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 backdrop-blur-[2px] md:items-center md:p-4"
      onClick={onClose}
    >
      <div
        className="cosmic-glass rise-in scroll-thin flex max-h-[82dvh] w-full flex-col overflow-hidden rounded-b-none rounded-t-3xl md:max-h-[84dvh] md:max-w-xl md:rounded-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="shrink-0 pt-2.5 md:hidden" aria-hidden="true">
          <div className="mx-auto h-1 w-10 rounded-full bg-white/20" />
        </div>
        <div className="flex shrink-0 items-start justify-between gap-3 border-b border-white/[0.08] p-4 pb-3 md:p-5">
          <div>
            <p className="font-display text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#fbbf24]">
              Jadwal Resmi Marvel Studios
            </p>
            <h2 className="font-display mt-0.5 text-lg font-extrabold text-white">
              Coming Soon Setelah Doomsday
            </h2>
          </div>
          <button
            type="button"
            aria-label="Tutup jadwal coming soon"
            onClick={onClose}
            className="flex h-9 w-9 items-center justify-center rounded-full text-[var(--dim)] transition hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        <div className="scroll-thin min-h-0 flex-1 space-y-4 overflow-y-auto p-4 pb-safe md:p-5">
          {featured && (
            <div className="rounded-2xl border border-[#fbbf24]/35 bg-[#fbbf24]/10 p-3.5">
              <div className="flex flex-wrap items-center gap-1.5 text-[10px] font-bold">
                <span className="rounded-full bg-[#fbbf24] px-2 py-0.5 text-[#141008]">
                  {featured.releaseDate}
                </span>
                <span className="rounded-full border border-[#fbbf24]/40 px-2 py-0.5 text-[#fde68a]">
                  {featured.status}
                </span>
              </div>
              <h3 className="font-display mt-2 text-base font-extrabold text-white">
                {featured.title}
              </h3>
              <p className="mt-1 text-[12.5px] leading-relaxed text-white/80">
                {featured.note}
              </p>
            </div>
          )}

          <section>
            <h3 className="font-display text-[11px] font-extrabold uppercase tracking-[0.16em] text-[var(--accent)]">
              Penutup Phase 6 · 2027
            </h3>
            <ul className="mt-2 space-y-2">
              {phase6
                .filter((i) => i.id !== "secretwars")
                .map((item) => (
                  <li key={item.id} className="rounded-xl border border-white/[0.08] bg-white/[0.03] px-3 py-2.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-display text-[13px] font-bold text-white">{item.title}</span>
                      <span className="rounded-full bg-white/10 px-2 py-0.5 text-[10px] font-bold text-[#fde68a]">
                        {item.releaseDate}
                      </span>
                    </div>
                    <p className="mt-0.5 text-[11px] font-semibold text-white/60">
                      {typeLabel(item.mediaType)} · {item.status}
                    </p>
                    <p className="mt-1 text-[12px] leading-relaxed text-white/75">{item.note}</p>
                  </li>
                ))}
            </ul>
          </section>

          <section>
            <h3 className="font-display text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#a78bfa]">
              Phase 7 · Mutant Saga (2028)
            </h3>
            <ul className="mt-2 space-y-2">
              {phase7.map((item) => (
                <li key={item.id} className="rounded-xl border border-white/[0.08] bg-white/[0.03] px-3 py-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-display text-[13px] font-bold text-white">{item.title}</span>
                    <span className="rounded-full bg-[#a78bfa]/15 px-2 py-0.5 text-[10px] font-bold text-[#ddd6fe]">
                      {item.releaseDate}
                    </span>
                  </div>
                  <p className="mt-0.5 text-[11px] font-semibold text-white/60">
                    {typeLabel(item.mediaType)} · {item.status}
                  </p>
                  <p className="mt-1 text-[12px] leading-relaxed text-white/75">{item.note}</p>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}
