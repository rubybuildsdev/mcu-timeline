import { useEffect, useMemo, useRef, useState } from "react";
import { Check, ChevronRight, Compass, Search, X, Zap } from "lucide-react";
import { CHARACTERS, NODES, metaOf, threadById } from "../data";
import { IMG } from "../assets/index";
import { LiquidGlass } from "./ui/apple-tahoe-liquid-glass-button";
import { BottomSheetHandle } from "./BottomSheetHandle";

interface SearchHit {
  nodeId: string;
  title: string;
  subtitle: string;
  matchBadge: string;
  poster: keyof typeof IMG;
}

export function SearchModal({
  watched,
  orderMode,
  onSelectNode,
  onToggleWatched,
  onClose,
}: {
  watched: Set<string>;
  orderMode: "timeline" | "release";
  onSelectNode: (id: string) => void;
  onToggleWatched: (id: string) => void;
  onClose: () => void;
}) {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const fastTrackOrdered = useMemo(() => {
    const core = NODES.filter((n) => metaOf(n.id).fastTrack);
    if (orderMode === "release") {
      return [...core].sort((a, b) => metaOf(a.id).releaseOrder - metaOf(b.id).releaseOrder);
    }
    return core;
  }, [orderMode]);

  const nextUp = useMemo(
    () => fastTrackOrdered.find((n) => !watched.has(n.id)) ?? null,
    [fastTrackOrdered, watched],
  );
  const fastTrackDoneCount = useMemo(
    () => fastTrackOrdered.filter((n) => watched.has(n.id)).length,
    [fastTrackOrdered, watched],
  );

  const hits = useMemo<SearchHit[]>(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    const out: SearchHit[] = [];
    for (const node of NODES) {
      const m = metaOf(node.id);
      const t = threadById(node.thread);
      if (node.title.toLowerCase().includes(q) || String(m.releaseYear).includes(q)) {
        out.push({
          nodeId: node.id,
          title: node.title,
          subtitle: `${node.year} · ${t.name}`,
          matchBadge: "Judul",
          poster: node.poster,
        });
        continue;
      }
      const matchedChar = node.characters.find((nc) => {
        const ch = CHARACTERS[nc.id];
        return ch && (ch.name.toLowerCase().includes(q) || ch.actor.toLowerCase().includes(q));
      });
      if (matchedChar) {
        const ch = CHARACTERS[matchedChar.id]!;
        out.push({
          nodeId: node.id,
          title: node.title,
          subtitle: `${ch.name} (${ch.actor}) · ${node.year}`,
          matchBadge: "Karakter",
          poster: node.poster,
        });
        continue;
      }
      const matchedTerm = node.terms.find(
        (term) => term.term.toLowerCase().includes(q) || term.plain.toLowerCase().includes(q),
      );
      if (matchedTerm) {
        out.push({
          nodeId: node.id,
          title: node.title,
          subtitle: `Istilah: ${matchedTerm.term}`,
          matchBadge: "Istilah",
          poster: node.poster,
        });
      }
    }
    return out.slice(0, 18);
  }, [query]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Cari judul, karakter, atau istilah MCU"
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/25 md:items-start md:p-4 md:pt-20"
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
        className="rise-in flex max-h-[82dvh] w-full flex-col overflow-hidden rounded-b-none rounded-t-3xl md:max-h-[75dvh] md:max-w-lg md:rounded-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <BottomSheetHandle onClose={onClose} label="Geser ke bawah untuk menutup pencarian" />
        <div className="flex shrink-0 items-center gap-2 border-b border-white/[0.08] px-4 py-3">
          <Search size={16} className="shrink-0 text-[var(--accent)]" aria-hidden="true" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari judul, karakter (Loki, Wanda), atau istilah..."
            className="min-w-0 flex-1 bg-transparent text-sm text-white placeholder:text-white/45 focus:outline-none"
          />
          <button
            type="button"
            aria-label="Tutup pencarian"
            onClick={onClose}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[var(--dim)] transition hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        <div className="scroll-thin min-h-0 flex-1 space-y-3 overflow-y-auto p-4 pb-safe">
          {!query.trim() && (
            <div className="rounded-2xl border border-[var(--gold)]/30 bg-[var(--gold)]/10 p-3.5">
              <div className="flex items-center justify-between gap-2">
                <p className="font-display flex items-center gap-1.5 text-[10.5px] font-extrabold uppercase tracking-[0.16em] text-[var(--gold-soft)]">
                  <Zap size={12} aria-hidden="true" /> Lanjut Nonton Apa? (Fast Track)
                </p>
                <span className="font-display text-[11px] font-bold tabular-nums text-[var(--ok)]">
                  {fastTrackDoneCount}/{fastTrackOrdered.length}
                </span>
              </div>

              {nextUp ? (
                <div className="mt-2.5 flex items-center gap-3">
                  <img
                    src={IMG[nextUp.poster]}
                    alt={`Poster ${nextUp.title}`}
                    className="h-16 w-11 shrink-0 rounded-lg border border-white/15 object-cover"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="font-display truncate text-sm font-extrabold text-white">{nextUp.title}</p>
                    <p className="mt-0.5 text-[11.5px] text-white/75">
                      {orderMode === "release" ? `Rilis ${metaOf(nextUp.id).releaseYear}` : `Timeline ${nextUp.year}`} ·{" "}
                      {threadById(nextUp.thread).name}
                    </p>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      <button
                        type="button"
                        onClick={() => onSelectNode(nextUp.id)}
                        className="font-display inline-flex min-h-8 items-center gap-1.5 rounded-full bg-[var(--accent)] px-3 py-1 text-[11px] font-bold text-[var(--on-accent)] transition hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                      >
                        <Compass size={12} aria-hidden="true" /> Terbang ke 3D
                      </button>
                      <button
                        type="button"
                        onClick={() => onToggleWatched(nextUp.id)}
                        className="font-display inline-flex min-h-8 items-center gap-1 rounded-full border border-white/20 bg-white/[0.06] px-3 py-1 text-[11px] font-semibold text-white/90 transition hover:bg-white/[0.12] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                      >
                        <Check size={12} strokeWidth={3} aria-hidden="true" /> Tandai selesai
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <p className="mt-2 text-xs leading-relaxed text-white/85">
                  Semua {fastTrackOrdered.length} judul inti Fast Track sudah selesai kamu tonton. Kamu siap menuju
                  Avengers: Doomsday!
                </p>
              )}
            </div>
          )}

          {query.trim() ? (
            hits.length > 0 ? (
              <ul className="space-y-1.5">
                {hits.map((hit) => {
                  const isWatched = watched.has(hit.nodeId);
                  return (
                    <li key={hit.nodeId}>
                      <button
                        type="button"
                        onClick={() => onSelectNode(hit.nodeId)}
                        className="flex w-full items-center gap-3 rounded-xl border border-white/[0.07] bg-white/[0.03] p-2 text-left transition hover:border-white/25 hover:bg-white/[0.08] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                      >
                        <img
                          src={IMG[hit.poster]}
                          alt={`Poster ${hit.title}`}
                          className="h-12 w-8 shrink-0 rounded-md object-cover"
                        />
                        <span className="min-w-0 flex-1">
                          <span className="flex items-center gap-1.5">
                            <span className="font-display truncate text-[13px] font-bold text-white">
                              {hit.title}
                            </span>
                            {isWatched && (
                              <span className="rounded-full bg-[var(--ok)]/20 px-1.5 py-0.5 text-[9.5px] font-bold text-[var(--ok)]">
                                Selesai
                              </span>
                            )}
                          </span>
                          <span className="block truncate text-[11.5px] text-white/65">{hit.subtitle}</span>
                        </span>
                        <span className="shrink-0 rounded-full bg-white/10 px-2 py-0.5 text-[10px] font-semibold text-white/75">
                          {hit.matchBadge}
                        </span>
                        <ChevronRight size={14} className="shrink-0 text-white/50" aria-hidden="true" />
                      </button>
                    </li>
                  );
                })}
              </ul>
            ) : (
              <p className="py-6 text-center text-xs text-[var(--dim)]">
                Tidak ada judul, karakter, atau istilah yang cocok dengan &ldquo;{query}&rdquo;.
              </p>
            )
          ) : (
            <div className="space-y-2">
              <p className="font-display text-[10px] font-extrabold uppercase tracking-[0.16em] text-[var(--dim)]">
                Coba cari cepat
              </p>
              <div className="flex flex-wrap gap-1.5">
                {["Loki", "Wanda", "Doctor Doom", "Incursion", "Spider-Man", "X-Men"].map((tag) => (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => setQuery(tag)}
                    className="font-display min-h-8 rounded-full border border-white/15 bg-white/[0.04] px-3 py-1 text-[11px] font-semibold text-white/85 transition hover:border-white/35 hover:bg-white/[0.09] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </LiquidGlass>
    </div>
  );
}
