import { useEffect, useMemo, useRef, useState } from "react";
import {
  AlertTriangle,
  BookOpen,
  Brain,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Clapperboard,
  Coffee,
  Compass,
  Eye,
  EyeOff,
  Film,
  Info,
  Link2,
  Menu,
  Play,
  RotateCcw,
  Share2,
  SlidersHorizontal,
  Sparkles,
  Star,
  Trophy,
  Users,
  X,
  Zap,
} from "lucide-react";
import { Scene3D } from "./Scene3D";
import {
  CHARACTERS,
  NODES,
  QUIZ,
  RELEASE_ORDER,
  SAWERIA_URL,
  THREADS,
  TOUR,
  canonOf,
  metaOf,
  nodeById,
  threadById,
  type ThreadId,
} from "./data";
import { IMG } from "./assets/index";

type OrderMode = "timeline" | "release";

interface PrefsState {
  orderMode: OrderMode;
  showingOptional: boolean;
  hideWatched: boolean;
  moviesOnly: boolean;
  fastTrack: boolean;
  hideSpoiler: boolean;
}

interface StoredQuiz {
  best: number | null;
  total: number;
}

interface StoredTour {
  step: number;
  done: boolean;
}

const STORAGE_WATCHED = "mcu_tracker_watched_v1";
const STORAGE_PREFS = "mcu_tracker_prefs_v1";
const STORAGE_QUIZ = "mcu_tracker_quiz_v1";
const STORAGE_TOUR = "mcu_tracker_tour_v1";
const STORAGE_WELCOME = "mcu_tracker_welcome_v1";

const DEFAULT_PREFS: PrefsState = {
  orderMode: "timeline",
  showingOptional: true,
  hideWatched: false,
  moviesOnly: false,
  fastTrack: false,
  hideSpoiler: false,
};

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeJson(key: string, value: unknown) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
  }
}

export function App() {
  const [watched, setWatched] = useState<Set<string>>(() => {
    const list = readJson<string[]>(STORAGE_WATCHED, []);
    return new Set(Array.isArray(list) ? list : []);
  });
  const [prefs, setPrefs] = useState<PrefsState>(() => ({
    ...DEFAULT_PREFS,
    ...readJson<Partial<PrefsState>>(STORAGE_PREFS, {}),
  }));
  const [quizState, setQuizState] = useState<StoredQuiz>(() =>
    readJson<StoredQuiz>(STORAGE_QUIZ, { best: null, total: QUIZ.length }),
  );
  const [tourState, setTourState] = useState<StoredTour>(() =>
    readJson<StoredTour>(STORAGE_TOUR, { step: 0, done: false }),
  );
  const [welcomeGone, setWelcomeGone] = useState<boolean>(() => readJson<boolean>(STORAGE_WELCOME, false));

  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [activeThread, setActiveThread] = useState<ThreadId | null>(null);
  const [focus, setFocus] = useState<{ id: string | null; nonce: number }>({ id: null, nonce: 0 });
  const [tourStep, setTourStep] = useState<number | null>(null);
  const [quizOpen, setQuizOpen] = useState(false);
  const [legendOpen, setLegendOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<"menu" | "filter" | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [stripOpen, setStripOpen] = useState(() =>
    typeof window !== "undefined" ? window.innerWidth >= 768 : true,
  );

  const menuRef = useRef<HTMLDivElement>(null);
  const filterRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const toastTimer = useRef<number | null>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    if (toastTimer.current) window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(null), 2600);
  };

  useEffect(() => {
    writeJson(STORAGE_WATCHED, Array.from(watched));
  }, [watched]);

  useEffect(() => {
    writeJson(STORAGE_PREFS, prefs);
  }, [prefs]);

  useEffect(() => {
    writeJson(STORAGE_QUIZ, quizState);
  }, [quizState]);

  useEffect(() => {
    writeJson(STORAGE_TOUR, tourState);
  }, [tourState]);

  useEffect(() => {
    writeJson(STORAGE_WELCOME, welcomeGone);
  }, [welcomeGone]);

  useEffect(() => {
    if (!openDropdown) {
      setConfirmReset(false);
      return;
    }
    const onPointerDown = (event: PointerEvent) => {
      const target = event.target as Node;
      if (!menuRef.current?.contains(target) && !filterRef.current?.contains(target)) {
        setOpenDropdown(null);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpenDropdown(null);
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [openDropdown]);

  const orderedNodes = useMemo(() => {
    if (prefs.orderMode === "timeline") return NODES;
    const rank = new Map(RELEASE_ORDER.map((id, idx) => [id, idx]));
    return [...NODES].sort((a, b) => (rank.get(a.id) ?? 999) - (rank.get(b.id) ?? 999));
  }, [prefs.orderMode]);

  const scopeNodes = useMemo(() => {
    return orderedNodes.filter((n) => {
      const m = metaOf(n.id);
      if (prefs.fastTrack && !m.fastTrack) return false;
      if (!prefs.showingOptional && m.optional) return false;
      if (prefs.moviesOnly && m.mediaType !== "movie") return false;
      if (activeThread !== null && n.thread !== activeThread && n.kind !== "doomsday") return false;
      return true;
    });
  }, [orderedNodes, prefs.fastTrack, prefs.showingOptional, prefs.moviesOnly, activeThread]);

  const visibleNodes = useMemo(() => {
    if (!prefs.hideWatched) return scopeNodes;
    return scopeNodes.filter((n) => !watched.has(n.id));
  }, [scopeNodes, prefs.hideWatched, watched]);

  const visibleIds = useMemo(() => new Set(visibleNodes.map((n) => n.id)), [visibleNodes]);

  const watchedInScope = useMemo(
    () => scopeNodes.filter((n) => watched.has(n.id)).length,
    [scopeNodes, watched],
  );

  const activeFilterCount =
    (!prefs.showingOptional ? 1 : 0) +
    (prefs.hideWatched ? 1 : 0) +
    (prefs.moviesOnly ? 1 : 0) +
    (prefs.fastTrack ? 1 : 0) +
    (prefs.hideSpoiler ? 1 : 0) +
    (activeThread !== null ? 1 : 0);

  const togglePref = (key: keyof Omit<PrefsState, "orderMode">) => {
    setPrefs((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const toggleWatched = (id: string) => {
    setWatched((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const handleResetAll = () => {
    setWatched(new Set());
    setPrefs(DEFAULT_PREFS);
    setActiveThread(null);
    setQuizState({ best: null, total: QUIZ.length });
    setTourState({ step: 0, done: false });
    setSelectedId(null);
    setTourStep(null);
    setConfirmReset(false);
    setOpenDropdown(null);
    showToast("Semua progress dan filter direset.");
  };

  const handleShare = async () => {
    const shareUrl = window.location.origin + window.location.pathname;
    const shareText =
      watched.size > 0
        ? `Progress MCU aku: ${watched.size}/${NODES.length} judul sudah ditonton menuju Avengers: Doomsday. Cek peta timeline 3D-nya di sini:`
        : "Jelajahi peta timeline 3D MCU bergaya Loki menuju Avengers: Doomsday, lengkap dengan tracker tontonan dan rating IMDb:";
    try {
      if (navigator.share) {
        await navigator.share({
          title: "MCU Timeline 3D · Fanmade Tracker",
          text: shareText,
          url: shareUrl,
        });
        return;
      }
      await navigator.clipboard.writeText(`${shareText} ${shareUrl}`);
      showToast("Tautan website disalin ke clipboard!");
    } catch {
      try {
        await navigator.clipboard.writeText(shareUrl);
        showToast("Tautan website disalin!");
      } catch {
        showToast("Salin URL langsung dari address bar browser.");
      }
    }
  };

  const dropdownItemClass =
    "font-display flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-[12.5px] font-semibold text-white/90 transition hover:bg-white/[0.08]";
  const selected = selectedId ? nodeById(selectedId) : undefined;
  const showWelcome =
    !welcomeGone && watched.size === 0 && !tourState.done && tourStep === null && !selected;
  const bottomOffset = stripOpen ? "md:bottom-[9.4rem]" : "md:bottom-12";
  const hasMobileSheet = openDropdown === "filter" || legendOpen || Boolean(selected);

  const toggleDropdown = (target: "menu" | "filter") => {
    setOpenDropdown((prev) => {
      const next = prev === target ? null : target;
      if (next !== null) {
        setStripOpen(false);
        if (next === "filter") setLegendOpen(false);
      }
      return next;
    });
  };

  const flyTo = (id: string | null) => setFocus((f) => ({ id, nonce: f.nonce + 1 }));

  const selectNode = (id: string, fly = true) => {
    setSelectedId(id);
    setWelcomeGone(true);
    setOpenDropdown(null);
    setLegendOpen(false);
    setStripOpen(false);
    if (fly) flyTo(id);
    requestAnimationFrame(() => panelRef.current?.scrollTo({ top: 0 }));
  };

  const goTourStep = (step: number) => {
    const clamped = Math.max(0, Math.min(step, TOUR.length - 1));
    setLegendOpen(false);
    setOpenDropdown(null);
    setStripOpen(false);
    setPrefs((prev) => ({ ...prev, orderMode: "timeline" }));
    setTourStep(clamped);
    const s = TOUR[clamped]!;
    setActiveThread(s.thread ?? null);
    if (s.focus) {
      setSelectedId(s.focus);
      flyTo(s.focus);
    } else {
      setSelectedId(null);
      flyTo(null);
    }
    setTourState({ step: clamped, done: false });
  };

  const endTour = (done: boolean) => {
    setTourStep(null);
    setActiveThread(null);
    setTourState({ step: done ? TOUR.length - 1 : (tourStep ?? 0), done });
    if (done) flyTo("doomsday");
  };

  return (
    <div className="relative h-dvh w-full overflow-hidden bg-[var(--bg)] text-[var(--text)]">
      <Scene3D
        selectedId={selectedId}
        watched={watched}
        visibleIds={visibleIds}
        orderMode={prefs.orderMode}
        activeThread={activeThread}
        focus={focus}
        onSelect={(id) => selectNode(id)}
        onToggleWatched={(id) => {
          toggleWatched(id);
          const n = nodeById(id);
          if (n) {
            showToast(watched.has(id) ? `Batal tandai ${n.title}` : `Ditandai sudah ditonton: ${n.title}`);
          }
        }}
      />

      {hasMobileSheet && (
        <div
          aria-hidden="true"
          onClick={() => {
            setOpenDropdown(null);
            setLegendOpen(false);
            setSelectedId(null);
          }}
          className="fixed inset-0 z-30 bg-black/55 backdrop-blur-[2px] md:hidden"
        />
      )}

      <header className="pointer-events-none absolute inset-x-0 top-0 z-30 px-2.5 pt-safe sm:px-5">
        <div className="mt-2.5 flex flex-nowrap items-center justify-between gap-1.5 sm:mt-3 sm:gap-2">
          <div className="pointer-events-auto flex min-w-0 items-center gap-1.5 sm:gap-2">
            <div ref={menuRef} className="relative shrink-0">
              <button
                type="button"
                aria-label="Menu"
                aria-haspopup="menu"
                aria-expanded={openDropdown === "menu"}
                onClick={() => toggleDropdown("menu")}
                className="cosmic-pill font-display flex items-center gap-1.5 rounded-full px-2.5 py-1.5 text-[11.5px] font-semibold text-white/95 transition hover:border-white/25 hover:bg-white/[0.08] sm:px-3 sm:text-xs"
              >
                <Menu size={14} className="text-[var(--accent)]" /> Menu
                <ChevronDown
                  size={13}
                  className={`text-white/60 transition-transform ${openDropdown === "menu" ? "rotate-180" : ""}`}
                />
              </button>
              {openDropdown === "menu" && (
                <div
                  role="menu"
                  aria-label="Menu utama"
                  className="cosmic-glass rise-in absolute left-0 top-full z-40 mt-2 w-64 max-w-[calc(100vw-1.25rem)] rounded-2xl p-1.5"
                >
                  <div className="mb-1.5 rounded-xl bg-white/[0.04] px-3 py-2 md:hidden">
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="font-display font-semibold text-white/70">Progress tontonan</span>
                      <span className="font-display font-bold tabular-nums text-[#8fbc9f]">
                        {watchedInScope}/{scopeNodes.length}
                      </span>
                    </div>
                    <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-white/10">
                      <div
                        className="h-full rounded-full bg-[#8fbc9f] transition-all"
                        style={{ width: `${scopeNodes.length ? (watchedInScope / scopeNodes.length) * 100 : 0}%` }}
                      />
                    </div>
                  </div>
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      setOpenDropdown(null);
                      setWelcomeGone(true);
                      goTourStep(!tourState.done ? tourState.step : 0);
                    }}
                    className={dropdownItemClass}
                  >
                    <Play size={14} className="shrink-0 text-[var(--accent)]" />
                    {tourState.step > 0 && !tourState.done ? "Lanjut Recap Terpandu" : "Recap Terpandu"}
                  </button>
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      setOpenDropdown(null);
                      setQuizOpen(true);
                    }}
                    className={dropdownItemClass}
                  >
                    <Brain size={14} className="shrink-0 text-[var(--dim)]" />
                    Kuis Cek Paham
                    {quizState.best !== null && (
                      <span className="ml-auto rounded-full bg-[#8fbc9f24] px-2 py-0.5 text-[10px] font-bold text-[#8fbc9f]">
                        {quizState.best}/{quizState.total}
                      </span>
                    )}
                  </button>
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      setOpenDropdown(null);
                      setSelectedId(null);
                      setActiveThread(null);
                      flyTo(null);
                    }}
                    className={dropdownItemClass}
                  >
                    <Compass size={14} className="shrink-0 text-[var(--dim)]" />
                    Peta Penuh
                  </button>
                  <button
                    type="button"
                    role="menuitem"
                    aria-pressed={legendOpen}
                    onClick={() => {
                      setOpenDropdown(null);
                      setLegendOpen((open) => {
                        const next = !open;
                        if (next) {
                          setStripOpen(false);
                          setSelectedId(null);
                        }
                        return next;
                      });
                    }}
                    className={dropdownItemClass}
                  >
                    <Info size={14} className="shrink-0 text-[var(--dim)]" />
                    Legenda Benang
                    {legendOpen && <Check size={14} className="ml-auto shrink-0 text-[#8fbc9f]" />}
                  </button>

                  <div className="mx-2 my-1.5 border-t border-white/[0.08]" aria-hidden="true" />

                  {!confirmReset ? (
                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => setConfirmReset(true)}
                      className={dropdownItemClass}
                    >
                      <RotateCcw size={14} className="shrink-0 text-[#fca5a5]" />
                      Reset Progress &amp; Filter
                    </button>
                  ) : (
                    <div className="rounded-xl border border-[#f87171]/35 bg-[#f87171]/10 p-2">
                      <p className="text-[11px] font-semibold text-[#fecaca]">
                        Hapus semua centang tontonan?
                      </p>
                      <div className="mt-2 flex gap-1.5">
                        <button
                          type="button"
                          onClick={handleResetAll}
                          className="font-display flex-1 rounded-lg bg-[#ef4444] px-2.5 py-1 text-[11px] font-bold text-white transition hover:brightness-110"
                        >
                          Ya, Reset
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmReset(false)}
                          className="font-display rounded-lg border border-white/15 px-2.5 py-1 text-[11px] font-semibold text-white/80 hover:bg-white/10"
                        >
                          Batal
                        </button>
                      </div>
                    </div>
                  )}

                  <a
                    role="menuitem"
                    href={SAWERIA_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setOpenDropdown(null)}
                    className="font-display mt-1 flex w-full items-center gap-2.5 rounded-xl border border-[#fbbf24]/25 bg-[#fbbf24]/10 px-3 py-2 text-left text-[12.5px] font-bold text-[#fde68a] transition hover:bg-[#fbbf24]/20"
                  >
                    <Coffee size={14} className="shrink-0 text-[#fbbf24]" />
                    Tip Jar · Saweria
                    <span className="ml-auto text-[10px] font-semibold text-[#fde68a]/80">Traktir</span>
                  </a>
                </div>
              )}
            </div>

            <div
              role="group"
              aria-label="Urutan tampilan"
              className="cosmic-pill flex shrink-0 items-center rounded-full p-0.5 text-[11px]"
            >
              <button
                type="button"
                aria-pressed={prefs.orderMode === "timeline"}
                onClick={() => {
                  setPrefs((prev) => ({ ...prev, orderMode: "timeline" }));
                  flyTo(selectedId);
                }}
                className={`font-display rounded-full px-2 py-1 font-bold transition sm:px-2.5 ${
                  prefs.orderMode === "timeline"
                    ? "bg-white/[0.16] text-white"
                    : "text-white/60 hover:text-white/90"
                }`}
              >
                Timeline
              </button>
              <button
                type="button"
                aria-pressed={prefs.orderMode === "release"}
                onClick={() => {
                  setPrefs((prev) => ({ ...prev, orderMode: "release" }));
                  flyTo(selectedId);
                }}
                className={`font-display rounded-full px-2 py-1 font-bold transition sm:px-2.5 ${
                  prefs.orderMode === "release"
                    ? "bg-white/[0.16] text-white"
                    : "text-white/60 hover:text-white/90"
                }`}
              >
                Rilis
              </button>
            </div>

            <div ref={filterRef} className="relative shrink-0">
              <button
                type="button"
                aria-label="Filter dan tampilan"
                aria-haspopup="menu"
                aria-expanded={openDropdown === "filter"}
                onClick={() => toggleDropdown("filter")}
                className="cosmic-pill font-display flex items-center gap-1.5 rounded-full px-2.5 py-1.5 text-[11.5px] font-semibold text-white/90 transition hover:border-white/25 hover:bg-white/[0.08] sm:px-3 sm:text-xs"
              >
                <SlidersHorizontal size={13} className="text-[var(--accent)]" />
                <span>Filter</span>
                {activeFilterCount > 0 && (
                  <span className="flex h-4 min-w-4 items-center justify-center rounded-full bg-[#8fbc9f] px-1 text-[10px] font-extrabold text-[#0b1510]">
                    {activeFilterCount}
                  </span>
                )}
              </button>
              {openDropdown === "filter" && (
                <div
                  role="menu"
                  aria-label="Filter tontonan dan benang"
                  className="cosmic-glass rise-in scroll-thin max-md:fixed max-md:inset-x-0 max-md:bottom-0 max-md:top-auto max-md:z-50 max-md:mt-0 max-md:max-h-[72dvh] max-md:w-full max-md:rounded-b-none max-md:rounded-t-3xl max-md:p-4 max-md:pb-safe md:absolute md:left-0 md:top-full md:z-40 md:mt-2 md:max-h-[min(25rem,calc(100dvh-7rem))] md:w-[34rem] md:max-w-[calc(100vw-2rem)] md:rounded-2xl md:p-3 overflow-y-auto"
                >
                  <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-white/20 md:hidden" aria-hidden="true" />
                  <div className="mb-2 flex items-center justify-between md:hidden">
                    <p className="font-display text-sm font-extrabold text-white">Filter &amp; Tampilan</p>
                    <button
                      type="button"
                      aria-label="Tutup filter"
                      onClick={() => setOpenDropdown(null)}
                      className="rounded-full p-1 text-[var(--dim)] hover:bg-white/10 hover:text-white"
                    >
                      <X size={16} />
                    </button>
                  </div>
                  <div className="md:grid md:grid-cols-[1.25fr_1fr] md:gap-3">
                    <div>
                      <p className="font-display px-2.5 pb-1.5 pt-0.5 text-[10px] font-extrabold uppercase tracking-[0.16em] text-[var(--dim)]">
                        Opsi Tracker
                      </p>
                      <div className="space-y-0.5">
                        <FilterToggleRow
                          icon={<Sparkles size={13} />}
                          label="Showing optional"
                          desc="Kanon longgar, non-MCU & animasi"
                          checked={prefs.showingOptional}
                          onToggle={() => togglePref("showingOptional")}
                        />
                        <FilterToggleRow
                          icon={<EyeOff size={13} />}
                          label="Hide watched"
                          desc="Sembunyikan judul yang dicentang"
                          checked={prefs.hideWatched}
                          onToggle={() => togglePref("hideWatched")}
                        />
                        <FilterToggleRow
                          icon={<Film size={13} />}
                          label="Movies only"
                          desc="Hanya tampilkan film layar lebar"
                          checked={prefs.moviesOnly}
                          onToggle={() => togglePref("moviesOnly")}
                        />
                        <FilterToggleRow
                          icon={<Zap size={13} />}
                          label="Fast track"
                          desc="25 judul inti menuju Doomsday"
                          checked={prefs.fastTrack}
                          onToggle={() => togglePref("fastTrack")}
                        />
                        <FilterToggleRow
                          icon={prefs.hideSpoiler ? <EyeOff size={13} /> : <Eye size={13} />}
                          label="Hide spoiler"
                          desc="Blur cerita & ending di panel"
                          checked={prefs.hideSpoiler}
                          onToggle={() => togglePref("hideSpoiler")}
                        />
                      </div>
                    </div>

                    <div className="mt-2.5 border-t border-white/[0.08] pt-2.5 md:mt-0 md:border-l md:border-t-0 md:pl-3 md:pt-0">
                      <p className="font-display px-2.5 pb-1.5 pt-0.5 text-[10px] font-extrabold uppercase tracking-[0.16em] text-[var(--dim)]">
                        Benang Cerita
                      </p>
                      <div className="space-y-0.5">
                        <button
                          type="button"
                          role="menuitemradio"
                          aria-checked={activeThread === null}
                          onClick={() => setActiveThread(null)}
                          className={dropdownItemClass}
                        >
                          <span className="h-2 w-2 shrink-0 rounded-full bg-white/90" />
                          <span className="min-w-0 flex-1 truncate">Semua benang</span>
                          {activeThread === null && <Check size={14} className="shrink-0 text-[#8fbc9f]" />}
                        </button>
                        {THREADS.map((t) => (
                          <button
                            key={t.id}
                            type="button"
                            role="menuitemradio"
                            aria-checked={activeThread === t.id}
                            onClick={() => setActiveThread(t.id)}
                            className={dropdownItemClass}
                          >
                            <span className="h-2 w-2 shrink-0 rounded-full" style={{ background: t.color }} />
                            <span className="min-w-0 flex-1 truncate">{t.name}</span>
                            {activeThread === t.id && <Check size={14} className="shrink-0 text-[#8fbc9f]" />}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="pointer-events-auto flex shrink-0 items-center gap-1.5 sm:gap-2">
            <div
              className="cosmic-pill hidden items-center gap-2 rounded-full px-3 py-1.5 text-xs md:flex"
              title={`Progress tontonan: ${watchedInScope} dari ${scopeNodes.length} judul`}
            >
              <span className="font-display font-bold tabular-nums text-[#8fbc9f]">
                {watchedInScope}/{scopeNodes.length}
              </span>
              <span className="h-1 w-12 overflow-hidden rounded-full bg-white/10">
                <span
                  className="block h-full rounded-full bg-[#8fbc9f] transition-all"
                  style={{ width: `${scopeNodes.length ? (watchedInScope / scopeNodes.length) * 100 : 0}%` }}
                />
              </span>
            </div>

            <button
              type="button"
              aria-label="Bagikan website MCU Timeline 3D"
              title="Bagikan website"
              onClick={handleShare}
              className="cosmic-pill font-display flex h-8 w-8 items-center justify-center rounded-full text-xs font-semibold text-white/90 transition hover:border-white/25 hover:bg-white/[0.08] sm:h-auto sm:w-auto sm:gap-1.5 sm:px-3 sm:py-1.5"
            >
              <Share2 size={13} className="text-[var(--accent)]" />
              <span className="hidden sm:inline">Share</span>
            </button>
          </div>
        </div>
      </header>

      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="cosmic-glass rise-in pointer-events-none fixed left-1/2 top-[4.4rem] z-50 -translate-x-1/2 rounded-full px-4 py-1.5 text-xs font-semibold text-white/95"
        >
          {toast}
        </div>
      )}

      {showWelcome && (
        <section
          className={`cosmic-glass rise-in scroll-thin z-20 overflow-y-auto p-4 sm:p-5 max-md:fixed max-md:inset-x-3 max-md:bottom-14 max-md:max-h-[65dvh] max-md:rounded-2xl md:absolute md:left-5 md:top-[4.5rem] md:w-[23.5rem] md:rounded-2xl ${
            stripOpen ? "md:max-h-[calc(100dvh-14.5rem)]" : "md:max-h-[calc(100dvh-8.5rem)]"
          }`}
        >
          <p className="font-display text-[11px] font-bold uppercase tracking-[0.18em] text-[var(--accent)]">
            Fanmade MCU Tracker · Menuju Doomsday
          </p>
          <h1 className="font-display mt-1.5 text-[1.38rem] font-extrabold leading-tight tracking-tight">
            Lacak seluruh MCU dalam satu peta semesta 3D.
          </h1>
          <p className="mt-2 text-[13px] leading-relaxed text-[var(--dim)]">
            Centang film atau serial yang sudah kamu tonton lewat panel poster, checkbox strip bawah, atau klik kanan di
            poster 3D. Pindah bebas antara <strong className="text-white/90">Timeline</strong> dan{" "}
            <strong className="text-white/90">Rilis</strong>, atau aktifkan{" "}
            <strong className="text-white/90">Fast Track</strong> dan{" "}
            <strong className="text-white/90">Hide Spoiler</strong> lewat tombol Filter.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => {
                setWelcomeGone(true);
                goTourStep(0);
              }}
              className="font-display flex items-center gap-1.5 rounded-full bg-[var(--accent)] px-4 py-2 text-xs font-bold text-[var(--on-accent)] transition hover:brightness-110"
            >
              <Play size={14} /> Mulai Recap Terpandu
            </button>
            <button
              type="button"
              onClick={() => setWelcomeGone(true)}
              className="font-display rounded-full border border-white/15 px-3.5 py-2 text-xs font-semibold text-white/85 transition hover:border-white/35 hover:bg-white/[0.06]"
            >
              Jelajah bebas
            </button>
          </div>
          <p className="mt-3 text-[11px] text-[var(--dim)]">
            Progress tersimpan otomatis di browser kamu tanpa perlu login.
          </p>
        </section>
      )}

      {tourStep !== null && (
        <section
          aria-label="Recap terpandu"
          className={`cosmic-glass rise-in z-30 transition-[bottom] duration-300 max-md:fixed max-md:inset-x-0 max-md:bottom-0 max-md:rounded-b-none max-md:rounded-t-3xl max-md:p-4 max-md:pb-safe md:absolute ${bottomOffset} md:left-5 md:w-[28rem] md:rounded-2xl md:p-5`}
        >
          <div className="mx-auto mb-2.5 h-1 w-10 rounded-full bg-white/20 md:hidden" aria-hidden="true" />
          <div className="flex items-start justify-between gap-3">
            <p className="font-display text-[11px] font-bold uppercase tracking-[0.18em] text-[var(--accent)]">
              Recap terpandu · {tourStep + 1}/{TOUR.length}
            </p>
            <button
              type="button"
              aria-label="Tutup recap terpandu"
              onClick={() => endTour(false)}
              className="rounded-full p-0.5 text-[var(--dim)] transition hover:bg-white/10 hover:text-white"
            >
              <X size={16} />
            </button>
          </div>
          <h2 className="font-display mt-1 text-lg font-extrabold leading-tight">{TOUR[tourStep]!.title}</h2>
          <p className="scroll-thin mt-2 max-h-36 overflow-y-auto pr-1 text-[13px] leading-relaxed text-white/80">
            {TOUR[tourStep]!.body}
          </p>
          <div className="mt-3 h-1 overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full rounded-full bg-[var(--accent)] transition-all"
              style={{ width: `${((tourStep + 1) / TOUR.length) * 100}%` }}
            />
          </div>
          <div className="mt-3.5 flex items-center gap-2">
            <button
              type="button"
              disabled={tourStep === 0}
              onClick={() => goTourStep(tourStep - 1)}
              className="font-display flex items-center gap-1 rounded-full border border-white/15 px-3 py-1.5 text-xs font-semibold transition enabled:hover:border-white/35 enabled:hover:bg-white/[0.06] disabled:opacity-35"
            >
              <ChevronLeft size={14} /> Sebelumnya
            </button>
            {tourStep < TOUR.length - 1 ? (
              <button
                type="button"
                onClick={() => goTourStep(tourStep + 1)}
                className="font-display ml-auto flex items-center gap-1 rounded-full bg-[var(--accent)] px-4 py-1.5 text-xs font-bold text-[var(--on-accent)] transition hover:brightness-110"
              >
                Lanjut <ChevronRight size={14} />
              </button>
            ) : (
              <>
                <button
                  type="button"
                  onClick={() => {
                    endTour(true);
                    setQuizOpen(true);
                  }}
                  className="font-display ml-auto flex items-center gap-1.5 rounded-full bg-[var(--accent)] px-4 py-1.5 text-xs font-bold text-[var(--on-accent)] transition hover:brightness-110"
                >
                  <Brain size={14} /> Uji di kuis
                </button>
                <button
                  type="button"
                  onClick={() => endTour(true)}
                  className="font-display rounded-full border border-white/15 px-3 py-1.5 text-xs font-semibold transition hover:border-white/35"
                >
                  Selesai
                </button>
              </>
            )}
          </div>
        </section>
      )}

      {legendOpen && (
        <section
          aria-label="Legenda logika benang timeline"
          className={`cosmic-glass rise-in scroll-thin overflow-y-auto transition-[bottom] duration-300 max-md:fixed max-md:inset-x-0 max-md:bottom-0 max-md:top-auto max-md:z-50 max-md:max-h-[72dvh] max-md:w-full max-md:rounded-b-none max-md:rounded-t-3xl max-md:p-4 max-md:pb-safe md:absolute md:left-5 md:z-30 md:max-h-[calc(100dvh-10rem)] md:w-[25rem] md:rounded-2xl md:p-5 ${
            tourStep !== null ? "md:top-[4.5rem]" : bottomOffset
          }`}
        >
          <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-white/20 md:hidden" aria-hidden="true" />
          <div className="flex items-start justify-between gap-3">
            <h2 className="font-display text-sm font-extrabold uppercase tracking-[0.14em] text-white/95">
              Cara membaca benang timeline
            </h2>
            <button
              type="button"
              aria-label="Tutup legenda benang"
              onClick={() => setLegendOpen(false)}
              className="rounded-full p-0.5 text-[var(--dim)] transition hover:bg-white/10 hover:text-white"
            >
              <X size={16} />
            </button>
          </div>
          <ul className="mt-3 space-y-2.5 text-[12.5px] leading-relaxed text-white/75">
            <li className="flex gap-2.5">
              <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#93c5fd]" />
              <span>
                <strong className="text-white">Sacred Timeline (putih-biru-ungu):</strong> Aliran utama MCU yang paling
                tebal dan berpilin di tengah peta, urut kronologis dari 1943 sampai 2028.
              </span>
            </li>
            <li className="flex gap-2.5">
              <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#a78bfa]" />
              <span>
                <strong className="text-white">Branch terbuka semesta lain (biru-ungu lembut):</strong> Semesta Fox,
                Fantastic Four, Tobey, Andrew, Friendly Neighborhood, Zombies, dan Helstrom bercabang keluar dari titik
                nexus dan terus mengalir ke kanan, tidak melebur balik ke garis utama.
              </span>
            </li>
            <li className="flex gap-2.5">
              <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#fbbf24]" />
              <span>
                <strong className="text-white">Jembatan crossover &amp; incursion (emas tipis):</strong> Menandai titik
                persilangan antar-semesta di No Way Home, Deadpool &amp; Wolverine, dan pertemuan tiga Bumi menuju Doomsday.
              </span>
            </li>
            <li className="flex gap-2.5">
              <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#34d399]" />
              <span>
                <strong className="text-white">Genggaman Loki (hijau zamrud-emas):</strong> Cabang Di Luar Waktu
                berangkat dari The Avengers (2012) saat Loki kabur membawa Tesseract. Untaian hijau-emasnya merentang
                lewat koridor luar untuk menjaga semua cabang tetap hidup.
              </span>
            </li>
            <li className="flex gap-2.5">
              <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#f87171]" />
              <span>
                <strong className="text-white">Red line (garis merah putus-putus):</strong> Batas penyimpangan rawan
                incursion. Branch Fox di atas dan Fantastic Four di bawah menyentuh batas ini.
              </span>
            </li>
            <li className="flex gap-2.5">
              <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#8fbc9f]" />
              <span>
                <strong className="text-white">Centang cepat:</strong> Klik kanan poster 3D, klik checkbox di strip
                bawah, atau tekan tombol di panel detail untuk menandai tontonan.
              </span>
            </li>
          </ul>
        </section>
      )}

      {selected && (
        <aside
          ref={panelRef}
          aria-label={`Detail ${selected.title}`}
          className={`cosmic-glass panel-in scroll-thin flex flex-col overflow-hidden transition-[bottom] duration-300 max-md:fixed max-md:inset-x-0 max-md:bottom-0 max-md:top-auto max-md:z-50 max-md:max-h-[74dvh] max-md:rounded-b-none max-md:rounded-t-3xl md:absolute md:inset-x-auto md:right-5 md:top-[4.5rem] ${bottomOffset} md:z-30 md:w-[26.5rem] md:rounded-2xl`}
        >
          <div className="shrink-0 pt-2.5 md:hidden" aria-hidden="true">
            <div className="mx-auto h-1 w-10 rounded-full bg-white/20" />
          </div>
          <NodePanel
            key={selected.id}
            nodeId={selected.id}
            isWatched={watched.has(selected.id)}
            hideSpoiler={prefs.hideSpoiler}
            onToggleWatched={() => toggleWatched(selected.id)}
            onClose={() => setSelectedId(null)}
            onJump={(id) => selectNode(id)}
          />
        </aside>
      )}

      <div
        className={`absolute inset-x-0 bottom-0 z-20 transition-transform duration-300 ease-out motion-reduce:transition-none ${
          stripOpen ? "translate-y-0" : "translate-y-[calc(100%-2.65rem)]"
        }`}
      >
        <div className="flex items-center justify-between gap-2 px-2.5 pb-1.5 sm:px-5">
          <p className="pointer-events-none min-w-0 truncate select-none rounded-full bg-black/45 px-2.5 py-1 text-[10px] font-medium tracking-wide text-white/50 backdrop-blur-md">
            <span className="sm:hidden">Fanmade · Non-Marvel Studios</span>
            <span className="hidden sm:inline">Fanmade MCU Tracker · Tidak berafiliasi dengan Marvel Studios</span>
          </p>
          <button
            type="button"
            onClick={() =>
              setStripOpen((open) => {
                const next = !open;
                if (next && window.innerWidth < 768) {
                  setOpenDropdown(null);
                  setLegendOpen(false);
                  setSelectedId(null);
                }
                return next;
              })
            }
            aria-expanded={stripOpen}
            aria-controls="strip-poster"
            aria-label={stripOpen ? "Sembunyikan strip poster" : "Tampilkan strip poster"}
            className="cosmic-pill font-display shrink-0 flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold text-white/85 transition hover:border-white/25 hover:text-white"
          >
            {stripOpen ? <ChevronDown size={13} /> : <ChevronUp size={13} />}
            <span className="md:hidden">
              Poster · <span className="text-[#8fbc9f]">{watchedInScope}</span>/{scopeNodes.length}
            </span>
            <span className="hidden md:inline">
              {stripOpen ? `Poster (${visibleNodes.length})` : `Tampilkan (${visibleNodes.length})`}
            </span>
          </button>
        </div>
        <nav
          id="strip-poster"
          aria-label="Urutan judul"
          aria-hidden={!stripOpen}
          className="scroll-thin flex gap-1.5 overflow-x-auto border-t border-white/[0.08] bg-[#04060ed9] px-3 pb-safe pt-2 backdrop-blur-xl"
        >
          {visibleNodes.length === 0 ? (
            <div className="flex h-[5.75rem] w-full items-center justify-center text-xs text-[var(--dim)]">
              Semua judul di filter ini sudah selesai atau tersembunyi.
            </div>
          ) : (
            visibleNodes.map((node, i) => {
              const isSel = node.id === selectedId;
              const isWatched = watched.has(node.id);
              const meta = metaOf(node.id);
              const canon = canonOf(node.id);
              const color =
                node.kind === "doomsday" ? "#c8ab72" : isWatched ? "#8fbc9f" : threadById(node.thread).color;
              return (
                <div
                  key={node.id}
                  className={`group relative w-[3.85rem] shrink-0 pb-1 text-left transition ${isSel ? "-translate-y-1" : "hover:-translate-y-0.5"}`}
                >
                  <button
                    type="button"
                    onClick={() => selectNode(node.id)}
                    tabIndex={stripOpen ? 0 : -1}
                    aria-label={`${i + 1}. ${node.title}${isWatched ? " (sudah ditonton)" : ""}`}
                    className="block w-full text-left"
                  >
                    <span
                      className="relative block overflow-hidden rounded-lg border-[1.5px]"
                      style={{
                        borderColor: isSel
                          ? color
                          : isWatched
                            ? "rgba(143, 188, 159, 0.75)"
                            : "rgba(255, 255, 255, 0.14)",
                      }}
                    >
                      <img
                        src={IMG[node.poster]}
                        alt={`Poster ${node.title}`}
                        className={`h-[4.55rem] w-full object-cover transition ${isWatched ? "brightness-90" : ""}`}
                        loading="lazy"
                      />
                    </span>
                    <span className="mt-1 block truncate text-[9.5px] font-semibold leading-tight text-white/85">
                      {node.title}
                    </span>
                    <span className="flex items-center gap-1 truncate text-[9px] leading-tight text-[var(--dim)]">
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: canon.color }} />
                      <span className="truncate">
                        {prefs.orderMode === "release" ? meta.releaseYear : node.kind === "doomsday" ? "akhir" : node.year}
                      </span>
                      {meta.imdb !== null && (
                        <span className="ml-auto shrink-0 font-semibold text-[#fbbf24]/90">
                          {meta.imdb.toFixed(1)}
                        </span>
                      )}
                    </span>
                  </button>
                  <button
                    type="button"
                    tabIndex={stripOpen ? 0 : -1}
                    aria-label={isWatched ? `Hapus tanda ditonton ${node.title}` : `Tandai sudah ditonton ${node.title}`}
                    aria-pressed={isWatched}
                    title={isWatched ? "Sudah ditonton (klik untuk batal)" : "Tandai sudah ditonton"}
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleWatched(node.id);
                    }}
                    className={`absolute right-1 top-1 flex h-4 w-4 min-h-0 items-center justify-center rounded-full border transition ${
                      isWatched
                        ? "border-[#8fbc9f] bg-[#8fbc9f] text-[#0c1710]"
                        : "border-white/40 bg-black/65 text-transparent hover:border-white hover:text-white/70"
                    }`}
                  >
                    <Check size={9} strokeWidth={3.5} />
                  </button>
                </div>
              );
            })
          )}
        </nav>
      </div>

      {quizOpen && (
        <QuizModal
          best={quizState.best}
          onClose={() => setQuizOpen(false)}
          onFinish={(score, total) =>
            setQuizState((prev) => ({
              best: prev.best === null ? score : Math.max(prev.best, score),
              total,
            }))
          }
        />
      )}
    </div>
  );
}

function FilterToggleRow({
  icon,
  label,
  desc,
  checked,
  onToggle,
}: {
  icon: React.ReactNode;
  label: string;
  desc: string;
  checked: boolean;
  onToggle: () => void;
}) {
  return (
    <button
      type="button"
      role="menuitemcheckbox"
      aria-checked={checked}
      onClick={onToggle}
      className="flex w-full items-center gap-2.5 rounded-xl px-2.5 py-2 text-left transition hover:bg-white/[0.08]"
    >
      <span className={`shrink-0 ${checked ? "text-[#8fbc9f]" : "text-[var(--dim)]"}`}>{icon}</span>
      <span className="min-w-0 flex-1">
        <span className="font-display block text-[12px] font-bold text-white/95">{label}</span>
        <span className="block truncate text-[10.5px] text-[var(--dim)]">{desc}</span>
      </span>
      <span
        className={`relative h-4 w-7 shrink-0 rounded-full transition-colors ${
          checked ? "bg-[#8fbc9f]" : "bg-white/15"
        }`}
      >
        <span
          className={`absolute top-0.5 h-3 w-3 rounded-full bg-[#090d16] transition-transform ${
            checked ? "translate-x-3.5" : "translate-x-0.5"
          }`}
        />
      </span>
    </button>
  );
}

const CONCURRENT_IDS = new Set([
  "ironman2", "hulk2008", "thor1", "civilwar", "blackwidow", "antwasp", "infinitywar",
]);
const OUTSIDE_IDS = new Set(["loki", "whatif"]);

function badgeLabel(node: { id: string; kind: string }, threadName: string): string {
  const base = node.kind === "doomsday" ? "Tujuan akhir" : threadName;
  if (OUTSIDE_IDS.has(node.id)) return `${base} · di luar waktu`;
  if (CONCURRENT_IDS.has(node.id)) return `${base} · kejadian barengan`;
  return base;
}

const LOGIC_NOTE: Record<string, string> = {
  loki: "Cabang Di Luar Waktu berangkat dari titik The Avengers (2012), saat Loki kabur membawa Tesseract akibat Time Heist di Endgame. Dari posternya, untaian hijau zamrud-emas merentang lewat koridor luar untuk menjaga semua cabang timeline tetap hidup tanpa dipangkas TVA.",
  "xmen-sequels":
    "Branch Fox mengalir terbuka ke kanan dan menyentuh red line incursion di bagian atas karena penyimpangannya besar dari Sacred Timeline. Sub-branch yang memudar menandai timeline lama sebelum reset Days of Future Past.",
  "deadpool-trilogy":
    "Lengkungan kecil di atas branch Fox menandai Wade mengubah masa lalunya di post-credits Deadpool 2. Branch Fox tetap mengalir terpisah sampai jembatan emas menghubungkannya ke MCU di Deadpool & Wolverine dan Doomsday.",
  xmen2000:
    "Branch Fox (Bumi-10005) adalah semesta terpisah yang mengalir sejajar di atas Sacred Timeline dan menyentuh red line incursion. Jembatan emas di kanan menandai titik crossover ke semesta Avengers.",
  xmen97:
    "Animasi X-Men '97 ditempatkan di pangkal branch mutan bagian atas karena sama-sama berdiri di dunia mutan terpisah dari Sacred Timeline.",
  ff: "Branch Fantastic Four (Bumi-828) bercabang di bagian bawah dan terus mengalir ke kanan menyentuh red line incursion. Jembatan emas di ujung kanan menandai kedatangan kapal mereka dan ancaman tabrakan menuju Doomsday.",
  whatif:
    "Ranting kecil yang muncul dari poster ini mewakili cabang-cabang episode What If...?. Setiap pilihan berbeda melahirkan semesta alternatif sendiri yang diamati Watcher dari luar waktu.",
  zombies:
    "Branch Zombies bercabang keluar dari era Infinity War dan mengalir terus ke kanan sebagai semesta alternatif gelap, tidak menyatu kembali ke Sacred Timeline.",
  raimi:
    "Branch Spider-Man Tobey di atas dan Andrew di bawah mengalir terpisah sebagai semesta sendiri. Jembatan emas tipis di titik No Way Home menandai momen singkat saat mantra Doctor Strange menarik mereka ke MCU.",
  yfnspidey:
    "Branch Friendly Neighborhood bercabang dari era Homecoming dan mengalir terbuka ke kanan sebagai semesta animasi mandiri dengan mentor Norman Osborn.",
  dpw: "Jembatan emas tipis dari branch Fox turun ke titik ini untuk menandai penyeberangan resmi Wade dan Wolverine ke semesta utama tanpa melebur kedua timeline menjadi satu.",
  doomsday:
    "Dua jembatan incursion berwarna emas menghubungkan branch Fox di atas dan Fantastic Four di bawah tepat ke titik ini: pertemuan tiga Bumi yang menjadi panggung Avengers: Doomsday.",
};

type PanelTab = "cerita" | "karakter" | "koneksi";

function NodePanel({
  nodeId,
  isWatched,
  hideSpoiler,
  onToggleWatched,
  onClose,
  onJump,
}: {
  nodeId: string;
  isWatched: boolean;
  hideSpoiler: boolean;
  onToggleWatched: () => void;
  onClose: () => void;
  onJump: (id: string) => void;
}) {
  const node = nodeById(nodeId)!;
  const thread = threadById(node.thread);
  const canon = canonOf(node.id);
  const meta = metaOf(node.id);
  const [tab, setTab] = useState<PanelTab>("cerita");
  const [openChar, setOpenChar] = useState<string | null>(null);
  const [spoilerRevealed, setSpoilerRevealed] = useState(false);
  const [confirmSpoiler, setConfirmSpoiler] = useState(false);

  const isBlurred = hideSpoiler && !spoilerRevealed;
  const accent = node.kind === "doomsday" ? "#c8ab72" : isWatched ? "#8fbc9f" : thread.color;
  const charAndTermsCount = node.characters.length + node.terms.length;
  const mediaLabel = meta.mediaType === "movie" ? "Film" : meta.mediaType === "special" ? "Spesial" : "Serial";

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div className="shrink-0 border-b border-white/[0.08] p-3.5 pb-2.5 sm:p-4 sm:pb-3.5">
        <div className="flex gap-3 sm:gap-3.5">
          <img
            src={IMG[node.poster]}
            alt={`Poster ${node.title}`}
            className="h-[5.6rem] w-[3.75rem] shrink-0 rounded-xl border object-cover sm:h-[7.5rem] sm:w-[5rem]"
            style={{ borderColor: accent + "99" }}
          />
          <div className="min-w-0 flex-1">
            <div className="flex items-start justify-between gap-2">
              <span className="flex min-w-0 flex-wrap items-center gap-1">
                <span
                  className="font-display max-w-full truncate rounded-full px-2 py-0.5 text-[9.5px] font-bold sm:text-[10px]"
                  style={{ background: accent + "24", color: accent }}
                >
                  {badgeLabel(node, thread.name)}
                </span>
                <span
                  className="font-display shrink-0 rounded-full border px-2 py-0.5 text-[9.5px] font-bold sm:text-[10px]"
                  style={{ borderColor: canon.color + "66", background: canon.color + "18", color: canon.color }}
                >
                  {canon.badge}
                </span>
              </span>
              <button
                type="button"
                aria-label="Tutup panel detail"
                onClick={onClose}
                className="shrink-0 rounded-full p-1 text-[var(--dim)] transition hover:bg-white/10 hover:text-white"
              >
                <X size={17} />
              </button>
            </div>
            <h2 className="font-display mt-1 text-[1.06rem] font-extrabold leading-tight tracking-tight sm:mt-1.5 sm:text-[1.2rem]">
              {node.title}
            </h2>
            <div className="mt-0.5 flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-[11px] font-semibold text-white/75 sm:mt-1 sm:gap-x-2 sm:text-[11.5px]">
              <span style={{ color: accent }}>
                {node.kind === "doomsday" ? node.year : `Timeline: ${node.year}`}
              </span>
              <span className="text-white/35">·</span>
              <span>
                {mediaLabel} {meta.releaseYear}
              </span>
              <span className="text-white/35">·</span>
              <span className="inline-flex items-center gap-0.5 text-[#fbbf24]">
                <Star size={11} className="fill-[#fbbf24] text-[#fbbf24]" />
                {meta.imdb !== null ? meta.imdb.toFixed(1) : "TBA"}
              </span>
            </div>
            <div className="mt-1.5 flex flex-wrap items-center gap-1.5 sm:mt-2">
              <button
                type="button"
                aria-pressed={isWatched}
                onClick={onToggleWatched}
                className={`font-display inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[10.5px] font-bold transition sm:px-3 sm:py-1 sm:text-[11px] ${
                  isWatched
                    ? "border-[#8fbc9f] bg-[#8fbc9f]/20 text-[#a7f3d0] hover:bg-[#8fbc9f]/30"
                    : "border-white/20 bg-white/[0.05] text-white/85 hover:border-white/40 hover:bg-white/[0.1]"
                }`}
              >
                <Check size={11} strokeWidth={3} />
                {isWatched ? "Sudah ditonton" : "Tandai sudah ditonton"}
              </button>
              {meta.fastTrack && (
                <span className="rounded-full bg-[#fbbf24]/15 px-2 py-0.5 text-[9.5px] font-bold text-[#fde68a] sm:text-[10px]">
                  Fast Track
                </span>
              )}
              {meta.optional && (
                <span className="rounded-full bg-white/10 px-2 py-0.5 text-[9.5px] font-semibold text-white/65 sm:text-[10px]">
                  Opsional
                </span>
              )}
            </div>
          </div>
        </div>

        <div className="relative mt-2 overflow-hidden rounded-xl border border-white/[0.07] bg-white/[0.03] px-2.5 py-1.5 sm:mt-3 sm:px-3 sm:py-2">
          <p className={`text-[12px] leading-snug text-white/90 transition sm:text-[13px] ${isBlurred ? "select-none blur-sm" : ""}`}>
            {node.hook}
          </p>
          {isBlurred && (
            <div className="absolute inset-0 flex items-center justify-center bg-black/35 backdrop-blur-[2px]">
              <button
                type="button"
                onClick={() => setConfirmSpoiler(true)}
                className="font-display inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-[#0b0f1c]/90 px-3 py-1 text-[11px] font-bold text-white transition hover:border-white/40"
              >
                <Eye size={12} /> Intip spoiler judul ini
              </button>
            </div>
          )}
        </div>

        <div
          role="tablist"
          aria-label="Bagian detail poster"
          className="mt-2 grid grid-cols-3 gap-1 rounded-xl bg-white/[0.05] p-1 sm:mt-3"
        >
          {(
            [
              { id: "cerita", label: "Cerita & Ending" },
              { id: "karakter", label: `Karakter (${charAndTermsCount})` },
              { id: "koneksi", label: `Koneksi (${node.connects.length})` },
            ] as const
          ).map((item) => {
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setTab(item.id)}
                className={`font-display rounded-lg px-2 py-1.5 text-[11px] font-bold transition ${
                  active ? "bg-white/[0.14] text-white shadow-sm" : "text-white/55 hover:text-white/85"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="scroll-thin min-h-0 flex-1 overflow-y-auto p-4">
        {tab === "cerita" && (
          <div className="space-y-4">
            {node.subPosters && (
              <div className="grid grid-cols-3 gap-2">
                {node.subPosters.map((sp) => (
                  <figure key={sp.img}>
                    <img
                      src={IMG[sp.img]}
                      alt={`Poster ${sp.label}`}
                      className="h-28 w-full rounded-lg border border-white/10 object-cover"
                    />
                    <figcaption className="mt-1 text-center text-[10.5px] font-semibold text-[var(--dim)]">
                      {sp.label}
                    </figcaption>
                  </figure>
                ))}
              </div>
            )}

            <div className="relative space-y-4">
              <div className={`space-y-4 transition ${isBlurred ? "pointer-events-none select-none blur-md" : ""}`}>
                <section aria-label="Isi film">
                  <h3 className="font-display flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-[0.14em] text-[var(--accent)]">
                    <Clapperboard size={14} /> Ringkasan cerita
                  </h3>
                  <div className="mt-2 space-y-2.5">
                    {node.story.map((para, i) => (
                      <p key={i} className="text-[13.5px] leading-[1.7] text-white/85">
                        {para}
                      </p>
                    ))}
                  </div>
                </section>

                <section
                  aria-label="Spoiler ending"
                  className="rounded-xl border p-3.5"
                  style={{ borderColor: accent + "55", background: accent + "12" }}
                >
                  <h3
                    className="font-display flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-[0.14em]"
                    style={{ color: accent }}
                  >
                    <Sparkles size={14} />{" "}
                    {node.kind === "doomsday" ? "Modal penting ke bioskop" : "Ending & kenapa penting"}
                  </h3>
                  <p className="mt-1.5 text-[13.5px] leading-[1.7] text-white/95">{node.ending}</p>
                </section>
              </div>

              {isBlurred && (
                <div className="absolute inset-0 flex flex-col items-center justify-center rounded-xl bg-black/45 p-5 text-center backdrop-blur-[2px]">
                  <EyeOff size={24} className="text-[var(--accent)]" />
                  <p className="font-display mt-2 text-sm font-bold text-white">Mode Hide Spoiler aktif</p>
                  <p className="mt-1 max-w-[18rem] text-xs leading-relaxed text-[var(--dim)]">
                    Ringkasan cerita dan ending disembunyikan agar tontonanmu tetap aman.
                  </p>
                  <button
                    type="button"
                    onClick={() => setConfirmSpoiler(true)}
                    className="font-display mt-3 inline-flex items-center gap-1.5 rounded-full bg-[var(--accent)] px-4 py-1.5 text-xs font-bold text-[var(--on-accent)] transition hover:brightness-110"
                  >
                    <Eye size={13} /> Intip spoiler judul ini
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

        {tab === "karakter" && (
          <div className="space-y-5">
            <section aria-label="Karakter">
              <h3 className="font-display flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-[0.14em] text-[var(--accent)]">
                <Users size={14} /> Tokoh kunci
              </h3>
              <ul className="mt-2.5 space-y-2.5">
                {node.characters.map((nc) => {
                  const ch = CHARACTERS[nc.id]!;
                  const open = openChar === nc.id;
                  return (
                    <li
                      key={nc.id}
                      className="flex gap-3 rounded-xl border border-white/[0.08] bg-white/[0.03] p-2.5"
                    >
                      <img
                        src={IMG[ch.img]}
                        alt={`Foto ${ch.name}`}
                        className="h-14 w-14 shrink-0 rounded-lg object-cover"
                        loading="lazy"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="font-display text-[13px] font-bold leading-tight text-white">
                          {ch.name}
                          {nc.isNew && (
                            <span className="ml-1.5 rounded-full bg-[#c8ab7226] px-1.5 py-0.5 text-[9.5px] font-bold text-[var(--accent)]">
                              baru
                            </span>
                          )}
                        </p>
                        <p className="text-[11px] text-[var(--dim)]">{ch.actor}</p>
                        <p className={`mt-1 text-[12.5px] leading-relaxed text-white/80 ${isBlurred ? "select-none blur-sm" : ""}`}>
                          {nc.note}
                        </p>
                        <button
                          type="button"
                          onClick={() => setOpenChar(open ? null : nc.id)}
                          aria-expanded={open}
                          className="mt-1 text-[11.5px] font-semibold text-[var(--accent)] hover:underline"
                        >
                          {open ? "Tutup profil" : "Profil singkat"}
                        </button>
                        {open && (
                          <p className={`mt-1 text-[12px] leading-relaxed text-[var(--dim)] ${isBlurred ? "select-none blur-sm" : ""}`}>
                            {ch.who}
                          </p>
                        )}
                      </div>
                    </li>
                  );
                })}
              </ul>
            </section>

            {node.terms.length > 0 && (
              <section aria-label="Istilah yang dijelaskan">
                <h3 className="font-display flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-[0.14em] text-[var(--accent)]">
                  <BookOpen size={14} /> Istilah penting
                </h3>
                <dl className="mt-2.5 space-y-2">
                  {node.terms.map((t) => (
                    <div key={t.term} className="rounded-xl border border-white/[0.07] bg-white/[0.03] px-3 py-2.5">
                      <dt className="font-display text-[13px] font-bold" style={{ color: accent }}>
                        {t.term}
                      </dt>
                      <dd className="mt-0.5 text-[12.5px] leading-relaxed text-white/80">{t.plain}</dd>
                    </div>
                  ))}
                </dl>
              </section>
            )}
          </div>
        )}

        {tab === "koneksi" && (
          <div className="space-y-4">
            <section
              aria-label="Status kanon dan semesta"
              className="rounded-xl border border-white/[0.08] bg-white/[0.03] px-3.5 py-3"
            >
              <h3
                className="font-display text-[11px] font-extrabold uppercase tracking-[0.14em]"
                style={{ color: canon.color }}
              >
                Status kanon · {canon.badge}
              </h3>
              <p className="mt-1.5 text-[12.5px] leading-relaxed text-white/80">{canon.explain}</p>
            </section>

            {LOGIC_NOTE[node.id] && (
              <section
                aria-label="Logika benang di peta"
                className="rounded-xl border border-white/[0.08] bg-white/[0.03] px-3.5 py-3"
              >
                <h3 className="font-display text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#ddd6fe]">
                  Posisi benang di peta 3D
                </h3>
                <p className="mt-1.5 text-[12.5px] leading-relaxed text-white/80">{LOGIC_NOTE[node.id]}</p>
              </section>
            )}

            {node.connects.length > 0 && (
              <section aria-label="Nyambung ke mana">
                <h3 className="font-display flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-[0.14em] text-[var(--accent)]">
                  <Link2 size={14} /> Terhubung ke
                </h3>
                <div className="mt-2.5 space-y-2">
                  {node.connects.map((c) => {
                    const target = nodeById(c.to);
                    if (!target) return null;
                    return (
                      <button
                        key={c.to + c.label}
                        type="button"
                        onClick={() => onJump(c.to)}
                        className="flex w-full items-center gap-3 rounded-xl border border-white/[0.08] bg-white/[0.03] p-2 text-left transition hover:border-white/25 hover:bg-white/[0.07]"
                      >
                        <img
                          src={IMG[target.poster]}
                          alt=""
                          className="h-12 w-9 shrink-0 rounded-md object-cover"
                          loading="lazy"
                        />
                        <span className="min-w-0 flex-1">
                          <span className="font-display block truncate text-[13px] font-bold text-white">
                            {target.title}
                          </span>
                          <span className="block text-[11.5px] leading-snug text-[var(--dim)]">{c.label}</span>
                        </span>
                        <ChevronRight size={15} className="shrink-0 text-[var(--dim)]" />
                      </button>
                    );
                  })}
                </div>
              </section>
            )}
          </div>
        )}
      </div>

      {confirmSpoiler && isBlurred && (
        <div
          role="alertdialog"
          aria-modal="true"
          aria-label={`Peringatan spoiler ${node.title}`}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          onClick={() => setConfirmSpoiler(false)}
        >
          <div
            className="cosmic-glass rise-in w-full max-w-sm rounded-2xl border border-[#fbbf24]/35 p-5 text-center"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-[#fbbf24]/15 text-[#fbbf24]">
              <AlertTriangle size={22} />
            </div>
            <h3 className="font-display mt-3 text-base font-extrabold text-white">
              Peringatan Spoiler
            </h3>
            <p className="mt-1.5 text-[13px] leading-relaxed text-white/80">
              Bagian ini berisi alur cerita, ending, dan catatan karakter penting untuk{" "}
              <strong className="text-white">{node.title}</strong>. Yakin mau membukanya sekarang?
            </p>
            <div className="mt-4 flex gap-2">
              <button
                type="button"
                onClick={() => setConfirmSpoiler(false)}
                className="font-display flex-1 rounded-full border border-white/20 px-4 py-2 text-xs font-semibold text-white/85 transition hover:bg-white/10"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={() => {
                  setSpoilerRevealed(true);
                  setConfirmSpoiler(false);
                }}
                className="font-display flex-1 rounded-full bg-[#fbbf24] px-4 py-2 text-xs font-bold text-[#141008] transition hover:brightness-110"
              >
                Ya, buka spoiler
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function QuizModal({
  best,
  onClose,
  onFinish,
}: {
  best: number | null;
  onClose: () => void;
  onFinish: (score: number, total: number) => void;
}) {
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);
  const q = QUIZ[idx]!;

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [onClose]);

  const pick = (i: number) => {
    if (picked !== null) return;
    setPicked(i);
    if (i === q.answer) setScore((s) => s + 1);
  };

  const next = () => {
    if (idx + 1 >= QUIZ.length) {
      setDone(true);
      onFinish(score, QUIZ.length);
    } else {
      setIdx(idx + 1);
      setPicked(null);
    }
  };

  const restart = () => {
    setIdx(0);
    setPicked(null);
    setScore(0);
    setDone(false);
  };

  return (
    <div
      className="absolute inset-0 z-40 flex items-center justify-center bg-black/70 p-3 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-label="Kuis cek paham"
    >
      <section className="cosmic-glass rise-in w-[min(32rem,100%)] rounded-2xl p-6">
        <div className="flex items-start justify-between gap-3">
          <p className="font-display flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[var(--accent)]">
            <Brain size={15} /> Kuis cek paham
            {best !== null && (
              <span className="normal-case tracking-normal text-[var(--dim)]">
                · skor terbaik {best}/{QUIZ.length}
              </span>
            )}
          </p>
          <button
            type="button"
            aria-label="Tutup kuis"
            onClick={onClose}
            className="rounded-full p-1 text-[var(--dim)] transition hover:bg-white/10 hover:text-white"
          >
            <X size={18} />
          </button>
        </div>

        {done ? (
          <div className="py-6 text-center">
            <Trophy size={40} className="mx-auto text-[var(--accent)]" />
            <h2 className="font-display mt-3 text-3xl font-black">
              {score}/{QUIZ.length}
            </h2>
            <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-[var(--dim)]">
              {score >= 7
                ? "Gambar besarnya sudah nyambung semua. Siap menonton Doomsday dengan tenang."
                : score >= 5
                  ? "Hampir nyambung semua. Buka lagi poster yang tadi terlewat, terutama benang Doom."
                  : "Tidak masalah kalau masih ada yang terlewat. Ikuti recap terpandunya pelan-pelan, lalu coba kuis ini lagi."}
            </p>
            <div className="mt-5 flex justify-center gap-2">
              <button
                type="button"
                onClick={restart}
                className="font-display rounded-full border border-white/15 px-4 py-2 text-xs font-semibold transition hover:border-white/35 hover:bg-white/[0.06]"
              >
                Ulangi kuis
              </button>
              <button
                type="button"
                onClick={onClose}
                className="font-display rounded-full bg-[var(--accent)] px-4 py-2 text-xs font-bold text-[var(--on-accent)] transition hover:brightness-110"
              >
                Balik ke peta
              </button>
            </div>
          </div>
        ) : (
          <>
            <p className="mt-3 text-xs font-medium text-[var(--dim)]">
              Soal {idx + 1} dari {QUIZ.length} · skor sementara {score}
            </p>
            <div className="mt-2 h-1 overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full rounded-full bg-[var(--accent)] transition-all"
                style={{ width: `${((idx + 1) / QUIZ.length) * 100}%` }}
              />
            </div>
            <h2 className="font-display mt-4 text-base font-bold leading-snug">{q.q}</h2>
            <div className="mt-3.5 space-y-2">
              {q.options.map((opt, i) => {
                const isPicked = picked === i;
                const isAnswer = i === q.answer;
                const revealed = picked !== null;
                return (
                  <button
                    key={i}
                    type="button"
                    onClick={() => pick(i)}
                    aria-label={`Pilihan ${String.fromCharCode(65 + i)}: ${opt}`}
                    className="w-full rounded-xl border px-3.5 py-2.5 text-left text-[13.5px] leading-relaxed transition hover:bg-white/[0.06]"
                    style={{
                      borderColor:
                        revealed && isAnswer
                          ? "#8fbc9f"
                          : revealed && isPicked
                            ? "#c2848e"
                            : "rgba(255, 255, 255, 0.12)",
                      background:
                        revealed && isAnswer
                          ? "rgba(143, 188, 159, 0.14)"
                          : revealed && isPicked
                            ? "rgba(194, 132, 142, 0.14)"
                            : "rgba(255, 255, 255, 0.03)",
                    }}
                  >
                    <span className="font-display mr-2 font-bold text-[var(--accent)]">
                      {String.fromCharCode(65 + i)}.
                    </span>
                    {opt}
                    {revealed && isAnswer && <Check size={14} className="ml-2 inline text-[#8fbc9f]" />}
                  </button>
                );
              })}
            </div>
            {picked !== null && (
              <div className="rise-in mt-4">
                <p className="rounded-xl border border-white/[0.07] bg-white/[0.04] px-3.5 py-2.5 text-[13px] leading-relaxed text-white/80">
                  <strong className={picked === q.answer ? "text-[#8fbc9f]" : "text-[#d3a3ab]"}>
                    {picked === q.answer ? "Benar. " : "Belum tepat. "}
                  </strong>
                  {q.explain}
                </p>
                <button
                  type="button"
                  onClick={next}
                  className="font-display mt-3 flex items-center gap-1 rounded-full bg-[var(--accent)] px-4 py-2 text-xs font-bold text-[var(--on-accent)] transition hover:brightness-110"
                >
                  {idx + 1 >= QUIZ.length ? "Lihat skor" : "Soal berikutnya"} <ChevronRight size={14} />
                </button>
              </div>
            )}
          </>
        )}
      </section>
    </div>
  );
}
