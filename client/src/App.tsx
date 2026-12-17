import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  Brain,
  Calendar,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Coffee,
  Compass,
  Eye,
  EyeOff,
  Film,
  Info,
  Lock,
  Menu,
  Play,
  RotateCcw,
  Search,
  Share2,
  SlidersHorizontal,
  Sparkles,
  X,
  Zap,
} from "lucide-react";
import { Scene3D } from "./Scene3D";
import { ComingSoonModal } from "./components/ComingSoonModal";
import { NodePanel } from "./components/NodePanel";
import { QuizModal } from "./components/QuizModal";
import { SearchModal } from "./components/SearchModal";
import {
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

const TOUR_CHAPTERS: { label: string; title: string; step: number; start: number; end: number }[] = [
  { label: "Intro", title: "Gambaran Besar", step: 0, start: 0, end: 0 },
  { label: "B1", title: "Benang 1 · Semesta Rusak", step: 1, start: 1, end: 4 },
  { label: "B2", title: "Benang 2 · Avengers Pecah", step: 5, start: 5, end: 7 },
  { label: "B3", title: "Benang 3 · Bumi Rebutan", step: 8, start: 8, end: 9 },
  { label: "B4", title: "Benang 4 · Doom Datang", step: 10, start: 10, end: TOUR.length - 1 },
];

const THREAD_TOUR_STEP: Record<ThreadId, number> = {
  semesta: 1,
  avengers: 5,
  bumi: 8,
  doom: 10,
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

function readInitialUrlState(): { nodeId: string | null; mode: OrderMode | null } {
  if (typeof window === "undefined") return { nodeId: null, mode: null };
  try {
    const params = new URLSearchParams(window.location.search);
    const rawNode = params.get("node");
    const rawMode = params.get("mode");
    const nodeId = rawNode && nodeById(rawNode) ? rawNode : null;
    const mode = rawMode === "release" || rawMode === "timeline" ? rawMode : null;
    return { nodeId, mode };
  } catch {
    return { nodeId: null, mode: null };
  }
}

export function App() {
  const initialUrl = useMemo(() => readInitialUrlState(), []);

  const [watched, setWatched] = useState<Set<string>>(() => {
    const list = readJson<string[]>(STORAGE_WATCHED, []);
    return new Set(Array.isArray(list) ? list : []);
  });
  const [prefs, setPrefs] = useState<PrefsState>(() => {
    const saved = readJson<Partial<PrefsState>>(STORAGE_PREFS, {});
    return {
      ...DEFAULT_PREFS,
      ...saved,
      orderMode: initialUrl.mode ?? saved.orderMode ?? DEFAULT_PREFS.orderMode,
    };
  });
  const [quizState, setQuizState] = useState<StoredQuiz>(() =>
    readJson<StoredQuiz>(STORAGE_QUIZ, { best: null, total: QUIZ.length }),
  );
  const [tourState, setTourState] = useState<StoredTour>(() =>
    readJson<StoredTour>(STORAGE_TOUR, { step: 0, done: false }),
  );
  const [welcomeGone, setWelcomeGone] = useState<boolean>(
    () => Boolean(initialUrl.nodeId) || readJson<boolean>(STORAGE_WELCOME, false),
  );

  const [sceneReady, setSceneReady] = useState(false);
  const [loaderMounted, setLoaderMounted] = useState(true);
  const [selectedId, setSelectedId] = useState<string | null>(initialUrl.nodeId);
  const [activeThread, setActiveThread] = useState<ThreadId | null>(null);
  const [threadCardCollapsed, setThreadCardCollapsed] = useState(false);
  const [focus, setFocus] = useState<{ id: string | null; nonce: number }>(() => ({
    id: initialUrl.nodeId,
    nonce: initialUrl.nodeId ? 1 : 0,
  }));
  const [tourStep, setTourStep] = useState<number | null>(null);
  const [quizOpen, setQuizOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [legendOpen, setLegendOpen] = useState(false);
  const [comingSoonOpen, setComingSoonOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<"menu" | "filter" | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [stripOpen, setStripOpen] = useState(() =>
    typeof window !== "undefined" ? window.innerWidth >= 768 : true,
  );
  const [stripMounted, setStripMounted] = useState(() =>
    typeof window !== "undefined" ? window.innerWidth >= 768 : true,
  );

  const menuRef = useRef<HTMLDivElement>(null);
  const filterRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const stripNavRef = useRef<HTMLElement>(null);
  const stripDragRef = useRef<{ active: boolean; startX: number; startScroll: number; moved: boolean }>({
    active: false,
    startX: 0,
    startScroll: 0,
    moved: false,
  });
  const stripSuppressClickRef = useRef(false);
  const [stripDragging, setStripDragging] = useState(false);
  const toastTimer = useRef<number | null>(null);

  const showToast = useCallback((msg: string) => {
    setToast(msg);
    if (toastTimer.current) window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(null), 2600);
  }, []);

  useEffect(() => {
    if (!sceneReady) return;
    const timer = window.setTimeout(() => setLoaderMounted(false), 520);
    return () => window.clearTimeout(timer);
  }, [sceneReady]);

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
    setThreadCardCollapsed(false);
  }, [activeThread]);

  useEffect(() => {
    if (prefs.hideSpoiler && (tourStep !== null || quizOpen)) {
      setTourStep(null);
      setQuizOpen(false);
      showToast("Recap & Kuis ditutup otomatis karena Hide Spoiler aktif.");
    }
  }, [prefs.hideSpoiler, tourStep, quizOpen, showToast]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      const url = new URL(window.location.href);
      if (selectedId) url.searchParams.set("node", selectedId);
      else url.searchParams.delete("node");
      if (prefs.orderMode === "release") url.searchParams.set("mode", "release");
      else url.searchParams.delete("mode");
      const nextUrl = url.pathname + (url.search ? url.search : "") + url.hash;
      const currUrl = window.location.pathname + window.location.search + window.location.hash;
      if (nextUrl !== currUrl) {
        window.history.replaceState(null, "", nextUrl);
      }
    } catch {
    }
  }, [selectedId, prefs.orderMode]);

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
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [openDropdown]);

  useEffect(() => {
    const nav = stripNavRef.current;
    if (!nav) return;
    const onWheel = (event: WheelEvent) => {
      if (nav.scrollWidth <= nav.clientWidth) return;
      if (Math.abs(event.deltaY) > Math.abs(event.deltaX)) {
        event.preventDefault();
        nav.scrollLeft += event.deltaY;
      }
    };
    nav.addEventListener("wheel", onWheel, { passive: false });
    return () => nav.removeEventListener("wheel", onWheel);
  }, [stripMounted]);

  useEffect(() => {
    const onPointerMove = (event: PointerEvent) => {
      const drag = stripDragRef.current;
      const nav = stripNavRef.current;
      if (!drag.active || !nav) return;
      const dx = event.clientX - drag.startX;
      if (!drag.moved && Math.abs(dx) > 6) {
        drag.moved = true;
        setStripDragging(true);
      }
      if (drag.moved) {
        nav.scrollLeft = drag.startScroll - dx;
      }
    };
    const onPointerUp = () => {
      const drag = stripDragRef.current;
      if (!drag.active) return;
      drag.active = false;
      if (drag.moved) {
        stripSuppressClickRef.current = true;
        window.setTimeout(() => {
          stripSuppressClickRef.current = false;
        }, 0);
      }
      drag.moved = false;
      setStripDragging(false);
    };
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);
    window.addEventListener("pointercancel", onPointerUp);
    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("pointercancel", onPointerUp);
    };
  }, []);

  useEffect(() => {
    if (!selectedId || !stripOpen || !stripMounted) return;
    const nav = stripNavRef.current;
    if (!nav) return;
    const el = nav.querySelector<HTMLElement>(`[data-strip-id="${selectedId}"]`);
    el?.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
  }, [selectedId, stripOpen, stripMounted]);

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

  const navNodes = visibleNodes.length > 0 ? visibleNodes : orderedNodes;
  const selectedIndex = selectedId ? navNodes.findIndex((n) => n.id === selectedId) : -1;
  const hasPrevNode = selectedIndex > 0;
  const hasNextNode = selectedIndex >= 0 && selectedIndex < navNodes.length - 1;

  const activeThreadObj = activeThread ? threadById(activeThread) : null;
  const activeThreadStats = useMemo(() => {
    if (!activeThread) return null;
    const inThread = NODES.filter((n) => n.thread === activeThread);
    const done = inThread.filter((n) => watched.has(n.id)).length;
    return { done, total: inThread.length };
  }, [activeThread, watched]);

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

  const toggleWatched = useCallback((id: string) => {
    setWatched((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }, []);

  const flyTo = useCallback((id: string | null) => {
    setFocus((f) => ({ id, nonce: f.nonce + 1 }));
  }, []);

  const selectNode = useCallback(
    (id: string, fly = true) => {
      setSelectedId(id);
      setWelcomeGone(true);
      setOpenDropdown(null);
      setLegendOpen(false);
      setComingSoonOpen(false);
      setSearchOpen(false);
      setStripOpen(false);
      if (fly) flyTo(id);
      requestAnimationFrame(() => panelRef.current?.scrollTo({ top: 0 }));
    },
    [flyTo],
  );

  const goPrevNode = useCallback(() => {
    if (!hasPrevNode) return;
    const target = navNodes[selectedIndex - 1];
    if (target) selectNode(target.id);
  }, [hasPrevNode, navNodes, selectedIndex, selectNode]);

  const goNextNode = useCallback(() => {
    if (!hasNextNode) return;
    const target = navNodes[selectedIndex + 1];
    if (target) selectNode(target.id);
  }, [hasNextNode, navNodes, selectedIndex, selectNode]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const isInput =
        target?.tagName === "INPUT" ||
        target?.tagName === "TEXTAREA" ||
        target?.tagName === "SELECT" ||
        target?.isContentEditable;

      if (event.key === "Escape") {
        if (searchOpen) {
          setSearchOpen(false);
          return;
        }
        if (comingSoonOpen) {
          setComingSoonOpen(false);
          return;
        }
        if (quizOpen) {
          setQuizOpen(false);
          return;
        }
        if (openDropdown) {
          setOpenDropdown(null);
          return;
        }
        if (legendOpen) {
          setLegendOpen(false);
          return;
        }
        if (selectedId) {
          setSelectedId(null);
        }
        return;
      }

      if (isInput) return;

      if (event.key === "/" && !event.ctrlKey && !event.metaKey && !event.altKey) {
        event.preventDefault();
        setOpenDropdown(null);
        setLegendOpen(false);
        setComingSoonOpen(false);
        setQuizOpen(false);
        setSearchOpen(true);
        return;
      }

      if (selectedId && !searchOpen && !quizOpen && !comingSoonOpen && !openDropdown) {
        if (event.key === "ArrowLeft") {
          event.preventDefault();
          goPrevNode();
        } else if (event.key === "ArrowRight") {
          event.preventDefault();
          goNextNode();
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [
    searchOpen,
    comingSoonOpen,
    quizOpen,
    openDropdown,
    legendOpen,
    selectedId,
    goPrevNode,
    goNextNode,
  ]);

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

  const selected = selectedId ? nodeById(selectedId) : undefined;

  const handleShare = async () => {
    const shareUrl = selected
      ? window.location.href
      : window.location.origin + window.location.pathname;
    const shareText = selected
      ? `Cek "${selected.title}" di peta timeline 3D MCU menuju Avengers: Doomsday:`
      : watched.size > 0
        ? `Progress MCU aku: ${watched.size}/${NODES.length} judul sudah ditonton menuju Avengers: Doomsday. Cek peta timeline 3D-nya di sini:`
        : "Jelajahi peta timeline 3D MCU bergaya Loki menuju Avengers: Doomsday, lengkap dengan tracker tontonan dan rating IMDb:";
    try {
      if (navigator.share) {
        await navigator.share({
          title: selected ? `${selected.title} · MCU Timeline 3D` : "MCU Timeline 3D · Fanmade Tracker",
          text: shareText,
          url: shareUrl,
        });
        return;
      }
      await navigator.clipboard.writeText(`${shareText} ${shareUrl}`);
      showToast(selected ? `Tautan ${selected.title} disalin!` : "Tautan website disalin ke clipboard!");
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
    "font-display flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-[12.5px] font-semibold text-white/90 transition hover:bg-white/[0.08] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]";
  const showWelcome =
    !welcomeGone && watched.size === 0 && !tourState.done && tourStep === null && !selected && !activeThread;
  const showThreadCard =
    activeThreadObj !== null &&
    activeThreadStats !== null &&
    tourStep === null &&
    !selected &&
    !legendOpen &&
    !comingSoonOpen &&
    !searchOpen &&
    !quizOpen &&
    openDropdown !== "filter";
  const bottomOffset = stripOpen ? "md:bottom-[10.9rem]" : "md:bottom-12";
  const hasMobileSheet =
    openDropdown === "filter" || legendOpen || comingSoonOpen || Boolean(selected);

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

  const handleSceneReady = useCallback(() => setSceneReady(true), []);

  const openComingSoon = useCallback(() => {
    setOpenDropdown(null);
    setLegendOpen(false);
    setSearchOpen(false);
    setSelectedId(null);
    setStripOpen(false);
    setComingSoonOpen(true);
  }, []);

  const handleSceneToggleWatched = useCallback(
    (id: string) => {
      const wasWatched = watched.has(id);
      toggleWatched(id);
      const n = nodeById(id);
      if (n) {
        showToast(wasWatched ? `Batal tandai ${n.title}` : `Ditandai sudah ditonton: ${n.title}`);
      }
    },
    [watched, toggleWatched, showToast],
  );

  const goTourStep = (step: number) => {
    const clamped = Math.max(0, Math.min(step, TOUR.length - 1));
    setLegendOpen(false);
    setOpenDropdown(null);
    setSearchOpen(false);
    setComingSoonOpen(false);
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

  const openRecap = (step?: number) => {
    setOpenDropdown(null);
    if (prefs.hideSpoiler) {
      showToast("Matikan Hide Spoiler di Filter untuk membuka Recap atau Kuis.");
      return;
    }
    setWelcomeGone(true);
    setQuizOpen(false);
    goTourStep(step ?? (!tourState.done ? tourState.step : 0));
  };

  const openQuiz = () => {
    setOpenDropdown(null);
    if (prefs.hideSpoiler) {
      showToast("Matikan Hide Spoiler di Filter untuk membuka Recap atau Kuis.");
      return;
    }
    setSearchOpen(false);
    setLegendOpen(false);
    setComingSoonOpen(false);
    setQuizOpen(true);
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
        onReady={handleSceneReady}
        onSelect={selectNode}
        onOpenComingSoon={openComingSoon}
        onToggleWatched={handleSceneToggleWatched}
      />

      {loaderMounted && (
        <div
          aria-hidden={sceneReady}
          className={`pointer-events-none fixed inset-0 z-50 flex flex-col items-center justify-center bg-[var(--bg)] transition-opacity duration-500 motion-reduce:transition-none ${
            sceneReady ? "opacity-0" : "opacity-100"
          }`}
        >
          <div className="relative flex h-12 w-12 items-center justify-center">
            <span className="absolute inset-0 animate-ping rounded-full bg-[var(--accent)]/25" />
            <span className="h-7 w-7 animate-spin rounded-full border-2 border-[var(--accent)]/25 border-t-[var(--accent)]" />
          </div>
          <p className="font-display mt-3.5 text-xs font-bold uppercase tracking-[0.2em] text-white/75">
            Menyiapkan Peta 3D
          </p>
        </div>
      )}

      {hasMobileSheet && (
        <div
          aria-hidden="true"
          onClick={() => {
            setOpenDropdown(null);
            setLegendOpen(false);
            setComingSoonOpen(false);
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
                className="cosmic-pill font-display flex items-center gap-1.5 rounded-full px-2.5 py-1.5 text-[11.5px] font-semibold text-white/95 transition hover:border-white/25 hover:bg-white/[0.08] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] sm:px-3 sm:text-xs"
              >
                <Menu size={14} className="text-[var(--accent)]" aria-hidden="true" /> Menu
                <ChevronDown
                  size={13}
                  aria-hidden="true"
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
                    onClick={() => openRecap()}
                    className={`${dropdownItemClass} ${prefs.hideSpoiler ? "opacity-65" : ""}`}
                  >
                    {prefs.hideSpoiler ? (
                      <Lock size={14} className="shrink-0 text-[#fbbf24]" aria-hidden="true" />
                    ) : (
                      <Play size={14} className="shrink-0 text-[var(--accent)]" aria-hidden="true" />
                    )}
                    <span className="min-w-0 flex-1 truncate">
                      {tourState.step > 0 && !tourState.done ? "Lanjut Recap Terpandu" : "Recap Terpandu"}
                    </span>
                    {prefs.hideSpoiler && (
                      <span className="rounded-full bg-[#fbbf24]/15 px-1.5 py-0.5 text-[9.5px] font-bold text-[#fde68a]">
                        Terkunci
                      </span>
                    )}
                  </button>
                  <button
                    type="button"
                    role="menuitem"
                    onClick={openQuiz}
                    className={`${dropdownItemClass} ${prefs.hideSpoiler ? "opacity-65" : ""}`}
                  >
                    {prefs.hideSpoiler ? (
                      <Lock size={14} className="shrink-0 text-[#fbbf24]" aria-hidden="true" />
                    ) : (
                      <Brain size={14} className="shrink-0 text-[var(--dim)]" aria-hidden="true" />
                    )}
                    <span className="min-w-0 flex-1 truncate">Kuis Cek Paham</span>
                    {prefs.hideSpoiler ? (
                      <span className="rounded-full bg-[#fbbf24]/15 px-1.5 py-0.5 text-[9.5px] font-bold text-[#fde68a]">
                        Terkunci
                      </span>
                    ) : (
                      quizState.best !== null && (
                        <span className="rounded-full bg-[#8fbc9f24] px-2 py-0.5 text-[10px] font-bold text-[#8fbc9f]">
                          {quizState.best}/{quizState.total}
                        </span>
                      )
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
                    <Compass size={14} className="shrink-0 text-[var(--dim)]" aria-hidden="true" />
                    Peta Penuh
                  </button>
                  <button
                    type="button"
                    role="menuitem"
                    aria-pressed={comingSoonOpen}
                    onClick={openComingSoon}
                    className={dropdownItemClass}
                  >
                    <Calendar size={14} className="shrink-0 text-[#fbbf24]" aria-hidden="true" />
                    Jadwal Coming Soon
                    <span className="ml-auto rounded-full bg-[#fbbf24]/15 px-1.5 py-0.5 text-[10px] font-bold text-[#fde68a]">
                      2027
                    </span>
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
                    <Info size={14} className="shrink-0 text-[var(--dim)]" aria-hidden="true" />
                    Legenda Benang
                    {legendOpen && <Check size={14} className="ml-auto shrink-0 text-[#8fbc9f]" aria-hidden="true" />}
                  </button>

                  <div className="mx-2 my-1.5 border-t border-white/[0.08]" aria-hidden="true" />

                  {!confirmReset ? (
                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => setConfirmReset(true)}
                      className={dropdownItemClass}
                    >
                      <RotateCcw size={14} className="shrink-0 text-[#fca5a5]" aria-hidden="true" />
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
                    className="font-display mt-1 flex w-full items-center gap-2.5 rounded-xl border border-[#fbbf24]/25 bg-[#fbbf24]/10 px-3 py-2 text-left text-[12.5px] font-bold text-[#fde68a] transition hover:bg-[#fbbf24]/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#fbbf24]"
                  >
                    <Coffee size={14} className="shrink-0 text-[#fbbf24]" aria-hidden="true" />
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
                className={`font-display rounded-full px-2 py-1 font-bold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] sm:px-2.5 ${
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
                className={`font-display rounded-full px-2 py-1 font-bold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] sm:px-2.5 ${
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
                className="cosmic-pill font-display flex items-center gap-1.5 rounded-full px-2.5 py-1.5 text-[11.5px] font-semibold text-white/90 transition hover:border-white/25 hover:bg-white/[0.08] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] sm:px-3 sm:text-xs"
              >
                <SlidersHorizontal size={13} className="text-[var(--accent)]" aria-hidden="true" />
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
                  className="cosmic-glass rise-in scroll-thin overflow-y-auto max-md:fixed max-md:inset-x-0 max-md:bottom-0 max-md:top-auto max-md:z-50 max-md:mt-0 max-md:max-h-[72dvh] max-md:w-full max-md:rounded-b-none max-md:rounded-t-3xl max-md:p-4 max-md:pb-safe md:absolute md:left-0 md:top-full md:z-40 md:mt-2 md:max-h-[min(25rem,calc(100dvh-7rem))] md:w-[34rem] md:max-w-[calc(100vw-2rem)] md:rounded-2xl md:p-3"
                >
                  <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-white/20 md:hidden" aria-hidden="true" />
                  <div className="mb-2 flex items-center justify-between md:hidden">
                    <p className="font-display text-sm font-extrabold text-white">Filter &amp; Tampilan</p>
                    <button
                      type="button"
                      aria-label="Tutup filter"
                      onClick={() => setOpenDropdown(null)}
                      className="flex h-9 w-9 items-center justify-center rounded-full text-[var(--dim)] hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                    >
                      <X size={18} aria-hidden="true" />
                    </button>
                  </div>
                  <div className="md:grid md:grid-cols-[1.25fr_1fr] md:gap-3">
                    <div>
                      <p className="font-display px-2.5 pb-1.5 pt-0.5 text-[10px] font-extrabold uppercase tracking-[0.16em] text-[var(--dim)]">
                        Opsi Tracker
                      </p>
                      <div className="space-y-0.5">
                        <FilterToggleRow
                          icon={<Sparkles size={13} aria-hidden="true" />}
                          label="Showing optional"
                          desc="Kanon longgar, non-MCU & animasi"
                          checked={prefs.showingOptional}
                          onToggle={() => togglePref("showingOptional")}
                        />
                        <FilterToggleRow
                          icon={<EyeOff size={13} aria-hidden="true" />}
                          label="Hide watched"
                          desc="Sembunyikan judul yang dicentang"
                          checked={prefs.hideWatched}
                          onToggle={() => togglePref("hideWatched")}
                        />
                        <FilterToggleRow
                          icon={<Film size={13} aria-hidden="true" />}
                          label="Movies only"
                          desc="Hanya tampilkan film layar lebar"
                          checked={prefs.moviesOnly}
                          onToggle={() => togglePref("moviesOnly")}
                        />
                        <FilterToggleRow
                          icon={<Zap size={13} aria-hidden="true" />}
                          label="Fast track"
                          desc="25 judul inti menuju Doomsday"
                          checked={prefs.fastTrack}
                          onToggle={() => togglePref("fastTrack")}
                        />
                        <FilterToggleRow
                          icon={
                            prefs.hideSpoiler ? (
                              <EyeOff size={13} aria-hidden="true" />
                            ) : (
                              <Eye size={13} aria-hidden="true" />
                            )
                          }
                          label="Hide spoiler"
                          desc="Blur cerita & kunci Recap/Kuis"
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
                          {activeThread === null && (
                            <Check size={14} className="shrink-0 text-[#8fbc9f]" aria-hidden="true" />
                          )}
                        </button>
                        {THREADS.map((t) => (
                          <button
                            key={t.id}
                            type="button"
                            role="menuitemradio"
                            aria-checked={activeThread === t.id}
                            onClick={() => {
                              setActiveThread(t.id);
                              setWelcomeGone(true);
                            }}
                            className={dropdownItemClass}
                          >
                            <span className="h-2 w-2 shrink-0 rounded-full" style={{ background: t.color }} />
                            <span className="min-w-0 flex-1 truncate">{t.name}</span>
                            {activeThread === t.id && (
                              <Check size={14} className="shrink-0 text-[#8fbc9f]" aria-hidden="true" />
                            )}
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
              aria-label="Cari film, karakter, atau istilah"
              title="Cari cepat (/)"
              onClick={() => {
                setOpenDropdown(null);
                setLegendOpen(false);
                setComingSoonOpen(false);
                setQuizOpen(false);
                setSearchOpen(true);
              }}
              className="cosmic-pill flex h-8 w-8 items-center justify-center rounded-full text-white/90 transition hover:border-white/25 hover:bg-white/[0.08] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
            >
              <Search size={14} className="text-[var(--accent)]" aria-hidden="true" />
            </button>

            <button
              type="button"
              aria-label="Bagikan website MCU Timeline 3D"
              title="Bagikan tautan"
              onClick={handleShare}
              className="cosmic-pill font-display flex h-8 w-8 items-center justify-center rounded-full text-xs font-semibold text-white/90 transition hover:border-white/25 hover:bg-white/[0.08] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] sm:h-auto sm:w-auto sm:gap-1.5 sm:px-3 sm:py-1.5"
            >
              <Share2 size={13} className="text-[var(--accent)]" aria-hidden="true" />
              <span className="hidden sm:inline">Share</span>
            </button>
          </div>
        </div>
      </header>

      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="cosmic-glass rise-in pointer-events-none fixed left-1/2 top-[4.4rem] z-50 max-w-[calc(100vw-2rem)] -translate-x-1/2 rounded-full px-4 py-1.5 text-center text-xs font-semibold text-white/95"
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
            Centang film atau serial yang sudah kamu tonton lewat panel detail poster atau checkbox di strip bawah. Pindah bebas antara <strong className="text-white/90">Timeline</strong> dan{" "}
            <strong className="text-white/90">Rilis</strong>, atau aktifkan{" "}
            <strong className="text-white/90">Fast Track</strong> dan{" "}
            <strong className="text-white/90">Hide Spoiler</strong> lewat tombol Filter.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => openRecap(0)}
              className="font-display flex items-center gap-1.5 rounded-full bg-[var(--accent)] px-4 py-2 text-xs font-bold text-[var(--on-accent)] transition hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              {prefs.hideSpoiler ? (
                <Lock size={14} aria-hidden="true" />
              ) : (
                <Play size={14} aria-hidden="true" />
              )}
              Mulai Recap Terpandu
            </button>
            <button
              type="button"
              onClick={() => setWelcomeGone(true)}
              className="font-display rounded-full border border-white/15 px-3.5 py-2 text-xs font-semibold text-white/85 transition hover:border-white/35 hover:bg-white/[0.06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
            >
              Jelajah bebas
            </button>
          </div>
          <p className="mt-3 text-[11px] text-[var(--dim)]">
            Progress tersimpan otomatis di browser kamu tanpa perlu login.
          </p>
        </section>
      )}

      {showThreadCard && activeThreadObj && activeThreadStats && (
        <section
          aria-label={`Ringkasan ${activeThreadObj.name}`}
          className="cosmic-glass rise-in z-20 max-md:fixed max-md:inset-x-3 max-md:top-[4.2rem] max-md:rounded-2xl md:absolute md:left-5 md:top-[4.5rem] md:w-[23.5rem] md:rounded-2xl"
        >
          <div className="flex items-center gap-2 p-3 sm:p-3.5">
            <span
              className="h-2.5 w-2.5 shrink-0 rounded-full"
              style={{ background: activeThreadObj.color }}
              aria-hidden="true"
            />
            <div className="min-w-0 flex-1">
              <p className="font-display truncate text-xs font-extrabold text-white">
                {activeThreadObj.name}
              </p>
              <p className="truncate text-[11px] text-[var(--dim)]">
                {activeThreadStats.done}/{activeThreadStats.total} judul ditonton
              </p>
            </div>
            <button
              type="button"
              aria-label={threadCardCollapsed ? "Buka ringkasan benang" : "Lipat ringkasan benang"}
              aria-expanded={!threadCardCollapsed}
              onClick={() => setThreadCardCollapsed((c) => !c)}
              className="flex h-8 w-8 items-center justify-center rounded-full text-[var(--dim)] transition hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
            >
              {threadCardCollapsed ? (
                <ChevronDown size={15} aria-hidden="true" />
              ) : (
                <ChevronUp size={15} aria-hidden="true" />
              )}
            </button>
            <button
              type="button"
              aria-label="Tampilkan semua benang"
              onClick={() => setActiveThread(null)}
              className="flex h-8 w-8 items-center justify-center rounded-full text-[var(--dim)] transition hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
            >
              <X size={15} aria-hidden="true" />
            </button>
          </div>

          {!threadCardCollapsed && (
            <div className="border-t border-white/[0.08] px-3.5 pb-3.5 pt-2.5">
              <p className="font-display text-[12px] font-bold leading-snug text-white/95">
                {activeThreadObj.tagline}
              </p>
              <div className="scroll-thin mt-2 max-h-36 space-y-2 overflow-y-auto pr-1 text-[12px] leading-relaxed text-white/75">
                {activeThreadObj.intro.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>
              <div className="mt-3 flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => openRecap(THREAD_TOUR_STEP[activeThreadObj.id])}
                  className="font-display inline-flex items-center gap-1.5 rounded-full bg-[var(--accent)] px-3.5 py-1.5 text-[11.5px] font-bold text-[var(--on-accent)] transition hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  {prefs.hideSpoiler ? (
                    <Lock size={12} aria-hidden="true" />
                  ) : (
                    <Play size={12} aria-hidden="true" />
                  )}
                  Recap Benang Ini
                </button>
                <button
                  type="button"
                  onClick={() => setActiveThread(null)}
                  className="font-display rounded-full border border-white/15 px-3 py-1.5 text-[11.5px] font-semibold text-white/80 transition hover:border-white/35 hover:bg-white/[0.06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                >
                  Semua Benang
                </button>
              </div>
            </div>
          )}
        </section>
      )}

      {tourStep !== null && (
        <section
          aria-label="Recap terpandu"
          className={`cosmic-glass rise-in z-30 transition-[bottom] duration-300 max-md:fixed max-md:inset-x-0 max-md:bottom-0 max-md:rounded-b-none max-md:rounded-t-3xl max-md:p-4 max-md:pb-safe md:absolute ${bottomOffset} md:left-5 md:w-[28rem] md:rounded-2xl md:p-5`}
        >
          <div className="mx-auto mb-2.5 h-1 w-10 rounded-full bg-white/20 md:hidden" aria-hidden="true" />
          <div className="flex items-center justify-between gap-2">
            <p className="font-display text-[11px] font-bold uppercase tracking-[0.18em] text-[var(--accent)]">
              Recap terpandu · {tourStep + 1}/{TOUR.length}
            </p>
            <button
              type="button"
              aria-label="Tutup recap terpandu"
              onClick={() => endTour(false)}
              className="flex h-8 w-8 items-center justify-center rounded-full text-[var(--dim)] transition hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
            >
              <X size={16} aria-hidden="true" />
            </button>
          </div>

          <div
            role="tablist"
            aria-label="Loncat ke bab recap"
            className="mt-2 grid grid-cols-5 gap-1 rounded-xl bg-white/[0.04] p-1"
          >
            {TOUR_CHAPTERS.map((ch) => {
              const active = tourStep >= ch.start && tourStep <= ch.end;
              return (
                <button
                  key={ch.label}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  title={ch.title}
                  onClick={() => goTourStep(ch.step)}
                  className={`font-display rounded-lg py-1 text-[11px] font-bold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] ${
                    active
                      ? "bg-[var(--accent)] text-[var(--on-accent)]"
                      : "text-white/65 hover:bg-white/[0.08] hover:text-white"
                  }`}
                >
                  {ch.label}
                </button>
              );
            })}
          </div>

          <h2 className="font-display mt-2.5 text-lg font-extrabold leading-tight">
            {TOUR[tourStep]!.title}
          </h2>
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
              className="font-display flex items-center gap-1 rounded-full border border-white/15 px-3 py-1.5 text-xs font-semibold transition enabled:hover:border-white/35 enabled:hover:bg-white/[0.06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] disabled:opacity-35"
            >
              <ChevronLeft size={14} aria-hidden="true" /> Sebelumnya
            </button>
            {tourStep < TOUR.length - 1 ? (
              <button
                type="button"
                onClick={() => goTourStep(tourStep + 1)}
                className="font-display ml-auto flex items-center gap-1 rounded-full bg-[var(--accent)] px-4 py-1.5 text-xs font-bold text-[var(--on-accent)] transition hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                Lanjut <ChevronRight size={14} aria-hidden="true" />
              </button>
            ) : (
              <>
                <button
                  type="button"
                  onClick={() => {
                    endTour(true);
                    openQuiz();
                  }}
                  className="font-display ml-auto flex items-center gap-1.5 rounded-full bg-[var(--accent)] px-4 py-1.5 text-xs font-bold text-[var(--on-accent)] transition hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <Brain size={14} aria-hidden="true" /> Uji di kuis
                </button>
                <button
                  type="button"
                  onClick={() => endTour(true)}
                  className="font-display rounded-full border border-white/15 px-3 py-1.5 text-xs font-semibold transition hover:border-white/35 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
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
          <div className="flex items-center justify-between gap-3">
            <h2 className="font-display text-sm font-extrabold uppercase tracking-[0.14em] text-white/95">
              Cara membaca benang timeline
            </h2>
            <button
              type="button"
              aria-label="Tutup legenda benang"
              onClick={() => setLegendOpen(false)}
              className="flex h-9 w-9 items-center justify-center rounded-full text-[var(--dim)] transition hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
            >
              <X size={18} aria-hidden="true" />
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
                <strong className="text-white">Centang cepat:</strong> Klik checkbox di strip bawah atau tekan tombol di panel detail poster untuk menandai tontonan.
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
            hasPrev={hasPrevNode}
            hasNext={hasNextNode}
            onPrev={goPrevNode}
            onNext={goNextNode}
            onToggleWatched={() => toggleWatched(selected.id)}
            onClose={() => setSelectedId(null)}
            onJump={(id) => selectNode(id)}
            onOpenComingSoon={openComingSoon}
          />
        </aside>
      )}

      <div
        className={`absolute inset-x-0 bottom-0 z-20 transition-transform duration-300 ease-out motion-reduce:transition-none ${
          stripOpen ? "translate-y-0" : "translate-y-[calc(100%-2.65rem)]"
        }`}
      >
        <div className="flex items-center justify-between gap-2 px-2.5 pb-1.5 sm:px-5">
          <p className="pointer-events-none min-w-0 truncate select-none rounded-full bg-black/45 px-2.5 py-1 text-[10px] font-medium tracking-wide text-white/55 backdrop-blur-md">
            <span className="sm:hidden">Fanmade · Non-Marvel Studios</span>
            <span className="hidden sm:inline">Fanmade MCU Tracker · Tidak berafiliasi dengan Marvel Studios</span>
          </p>
          <button
            type="button"
            onClick={() =>
              setStripOpen((open) => {
                const next = !open;
                if (next) {
                  setStripMounted(true);
                  if (window.innerWidth < 768) {
                    setOpenDropdown(null);
                    setLegendOpen(false);
                    setSelectedId(null);
                  }
                }
                return next;
              })
            }
            aria-expanded={stripOpen}
            aria-controls="strip-poster"
            aria-label={stripOpen ? "Sembunyikan strip poster" : "Tampilkan strip poster"}
            className="cosmic-pill font-display flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold text-white/85 transition hover:border-white/25 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
          >
            {stripOpen ? <ChevronDown size={13} aria-hidden="true" /> : <ChevronUp size={13} aria-hidden="true" />}
            <span className="md:hidden">
              Poster · <span className="text-[#8fbc9f]">{watchedInScope}</span>/{scopeNodes.length}
            </span>
            <span className="hidden md:inline">
              {stripOpen ? `Poster (${visibleNodes.length})` : `Tampilkan (${visibleNodes.length})`}
            </span>
          </button>
        </div>
        <div className="relative border-t border-white/[0.08] bg-[#04060ee0] backdrop-blur-xl">
          {stripOpen && visibleNodes.length > 0 && (
            <>
              <button
                type="button"
                aria-label="Geser poster ke kiri"
                onClick={() => {
                  const nav = stripNavRef.current;
                  if (nav) nav.scrollBy({ left: -Math.max(260, nav.clientWidth * 0.65), behavior: "smooth" });
                }}
                className="cosmic-pill absolute left-2 top-1/2 z-10 hidden h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full text-white/85 transition hover:border-white/30 hover:bg-white/15 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] md:flex"
              >
                <ChevronLeft size={16} aria-hidden="true" />
              </button>
              <button
                type="button"
                aria-label="Geser poster ke kanan"
                onClick={() => {
                  const nav = stripNavRef.current;
                  if (nav) nav.scrollBy({ left: Math.max(260, nav.clientWidth * 0.65), behavior: "smooth" });
                }}
                className="cosmic-pill absolute right-2 top-1/2 z-10 hidden h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full text-white/85 transition hover:border-white/30 hover:bg-white/15 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] md:flex"
              >
                <ChevronRight size={16} aria-hidden="true" />
              </button>
            </>
          )}
          <nav
            ref={stripNavRef}
            id="strip-poster"
            aria-label="Urutan judul"
            aria-hidden={!stripOpen}
            onPointerDown={(e) => {
              if (e.pointerType !== "mouse" || e.button !== 0) return;
              const nav = stripNavRef.current;
              if (!nav) return;
              stripDragRef.current = {
                active: true,
                startX: e.clientX,
                startScroll: nav.scrollLeft,
                moved: false,
              };
            }}
            className={`scroll-thin flex select-none gap-2.5 overflow-x-auto px-3.5 pb-safe pt-2.5 sm:gap-3 md:px-12 ${
              stripDragging ? "md:cursor-grabbing" : "md:cursor-grab"
            }`}
          >
            {!stripMounted ? (
              <div className="h-[7.2rem] w-full" />
            ) : visibleNodes.length === 0 ? (
              <div className="flex h-[7.2rem] w-full items-center justify-center text-xs text-[var(--dim)]">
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
                    data-strip-id={node.id}
                    className={`group relative w-[4.65rem] shrink-0 pb-1.5 text-left transition sm:w-[5.15rem] ${isSel ? "-translate-y-1" : "hover:-translate-y-0.5"}`}
                  >
                    <button
                      type="button"
                      onClick={() => {
                        if (stripSuppressClickRef.current) return;
                        selectNode(node.id);
                      }}
                      tabIndex={stripOpen ? 0 : -1}
                      aria-label={`${i + 1}. ${node.title}${isWatched ? " (sudah ditonton)" : ""}`}
                      className="block w-full rounded-lg text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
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
                          draggable={false}
                          className={`h-[5.45rem] w-full object-cover transition sm:h-[6rem] ${isWatched ? "brightness-90" : ""}`}
                          loading="lazy"
                          decoding="async"
                        />
                      </span>
                      <span className="mt-1.5 block truncate text-[10.5px] font-semibold leading-tight text-white/95">
                        {node.title}
                      </span>
                      <span className="mt-0.5 flex items-center gap-1 truncate text-[9.5px] leading-tight text-white/65">
                        <span className="h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: canon.color }} />
                        <span className="truncate">
                          {prefs.orderMode === "release" ? meta.releaseYear : node.kind === "doomsday" ? "akhir" : node.year}
                        </span>
                        {meta.imdb !== null && (
                          <span className="ml-auto shrink-0 font-semibold text-[#fbbf24]">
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
                        if (stripSuppressClickRef.current) return;
                        toggleWatched(node.id);
                      }}
                      className="absolute -right-1 -top-1 flex h-8 w-8 items-start justify-end p-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                    >
                      <span
                        className={`flex h-4 w-4 items-center justify-center rounded-full border transition ${
                          isWatched
                            ? "border-[#8fbc9f] bg-[#8fbc9f] text-[#0c1710]"
                            : "border-white/50 bg-black/70 text-transparent hover:border-white hover:text-white/80"
                        }`}
                      >
                        <Check size={9} strokeWidth={3.5} aria-hidden="true" />
                      </span>
                    </button>
                  </div>
                );
              })
            )}
          </nav>
        </div>
      </div>

      {searchOpen && (
        <SearchModal
          watched={watched}
          orderMode={prefs.orderMode}
          onSelectNode={(id) => selectNode(id)}
          onToggleWatched={(id) => {
            toggleWatched(id);
            const n = nodeById(id);
            if (n) {
              showToast(watched.has(id) ? `Batal tandai ${n.title}` : `Ditandai sudah ditonton: ${n.title}`);
            }
          }}
          onClose={() => setSearchOpen(false)}
        />
      )}

      {comingSoonOpen && (
        <ComingSoonModal onClose={() => setComingSoonOpen(false)} />
      )}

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
          onInspectNode={(id) => {
            setQuizOpen(false);
            selectNode(id);
          }}
          onOpenThreadRecap={(thread) => {
            setQuizOpen(false);
            openRecap(THREAD_TOUR_STEP[thread]);
          }}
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
      className="flex w-full items-center gap-2.5 rounded-xl px-2.5 py-2 text-left transition hover:bg-white/[0.08] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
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
