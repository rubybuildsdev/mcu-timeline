import { Sparkles, X } from "lucide-react";
import { IMG } from "../assets/index";
import { COMING_SOON, type ComingSoonItem } from "../data";
import { LiquidGlass } from "./ui/apple-tahoe-liquid-glass-button";
import { BottomSheetHandle } from "./BottomSheetHandle";

const COMING_SOON_POSTER: Record<string, string> = {
  secretwars: "poster-secretwars",
  "yfnspidey-s2": "poster-yfnspidey",
  "bornagain-s3": "poster-bornagain",
  "xmen97-s3": "poster-xmen97",
  "zombies-ws": "poster-zombies",
  "xmen-mcu": "poster-xmen2000",
  bp3: "poster-wakanda",
};

function ComingSoonPoster({ item, large = false }: { item: ComingSoonItem; large?: boolean }) {
  const key = COMING_SOON_POSTER[item.id];
  const src = key ? IMG[key] : undefined;
  const sizeClass = large ? "w-20 sm:w-24 rounded-xl" : "w-12 rounded-lg";

  if (src) {
    return (
      <img
        src={src}
        alt={`Poster ${item.title}`}
        loading="lazy"
        className={`${sizeClass} aspect-[2/3] shrink-0 border border-white/15 object-cover shadow-md`}
      />
    );
  }

  return (
    <div
      aria-hidden="true"
      className={`${sizeClass} flex aspect-[2/3] shrink-0 flex-col items-center justify-center gap-1 border border-[var(--gold)]/30 bg-gradient-to-b from-[#1e1b2e] via-[#111322] to-[#1d140c] p-1.5 text-center shadow-md`}
    >
      <Sparkles size={large ? 18 : 13} className="text-[var(--gold)]" />
      <span className="font-display text-[8px] font-extrabold uppercase tracking-wider text-[var(--gold-soft)]">
        {item.releaseDate.slice(-4)}
      </span>
    </div>
  );
}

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
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/25 md:items-center md:p-4"
      onClick={onClose}
    >
      <LiquidGlass
        appearance="dark"
        material="regular"
        refraction={52}
        bezel={44}
        blur={0.6}
        dispersion={0.42}
        data-bottom-sheet
        className="rise-in scroll-thin flex max-h-[82dvh] w-full flex-col overflow-hidden rounded-b-none rounded-t-3xl md:max-h-[84dvh] md:max-w-xl md:rounded-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <BottomSheetHandle onClose={onClose} label="Geser ke bawah untuk menutup jadwal" />
        <div className="flex shrink-0 items-start justify-between gap-3 border-b border-white/[0.08] p-4 pb-3 md:p-5">
          <div>
            <p className="font-display text-[10px] font-extrabold uppercase tracking-[0.18em] text-[var(--gold)]">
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
            <div className="flex items-start gap-3.5 rounded-2xl border border-[var(--gold)]/35 bg-[var(--gold)]/10 p-3.5">
              <ComingSoonPoster item={featured} large />
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-1.5 text-[10px] font-bold">
                  <span className="rounded-full bg-[var(--gold)] px-2 py-0.5 text-[var(--gold-ink)]">
                    {featured.releaseDate}
                  </span>
                  <span className="rounded-full border border-[var(--gold)]/40 px-2 py-0.5 text-[var(--gold-soft)]">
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
                  <li
                    key={item.id}
                    className="flex items-start gap-3 rounded-xl border border-white/[0.08] bg-white/[0.03] p-2.5"
                  >
                    <ComingSoonPoster item={item} />
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-display text-[13px] font-bold text-white">{item.title}</span>
                        <span className="rounded-full bg-white/10 px-2 py-0.5 text-[10px] font-bold text-[var(--gold-soft)]">
                          {item.releaseDate}
                        </span>
                      </div>
                      <p className="mt-0.5 text-[11px] font-semibold text-white/60">
                        {typeLabel(item.mediaType)} · {item.status}
                      </p>
                      <p className="mt-1 text-[12px] leading-relaxed text-white/75">{item.note}</p>
                    </div>
                  </li>
                ))}
            </ul>
          </section>

          <section>
            <h3 className="font-display text-[11px] font-extrabold uppercase tracking-[0.16em] text-[var(--dim)]">
              Phase 7 · Mutant Saga (2028)
            </h3>
            <ul className="mt-2 space-y-2">
              {phase7.map((item) => (
                <li
                  key={item.id}
                  className="flex items-start gap-3 rounded-xl border border-white/[0.08] bg-white/[0.03] p-2.5"
                >
                  <ComingSoonPoster item={item} />
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-display text-[13px] font-bold text-white">{item.title}</span>
                      <span className="rounded-full bg-white/10 px-2 py-0.5 text-[10px] font-bold text-white/85">
                        {item.releaseDate}
                      </span>
                    </div>
                    <p className="mt-0.5 text-[11px] font-semibold text-white/60">
                      {typeLabel(item.mediaType)} · {item.status}
                    </p>
                    <p className="mt-1 text-[12px] leading-relaxed text-white/75">{item.note}</p>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </LiquidGlass>
    </div>
  );
}
