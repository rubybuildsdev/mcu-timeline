import { useEffect, useMemo, useRef, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  BookOpen,
  Brain,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Clapperboard,
  Compass,
  Download,
  Info,
  Link2,
  Menu,
  Play,
  RotateCcw,
  Sparkles,
  Trophy,
  Users,
  X,
} from "lucide-react";
import { api } from "./api";
import { Scene3D } from "./Scene3D";
import {
  CHARACTERS,
  NODES,
  QUIZ,
  THREADS,
  TOUR,
  canonOf,
  nodeById,
  threadById,
  type ThreadId,
} from "./data";
import { IMG } from "./assets/index";
import sourceZipUrl from "./assets/ruang-3d-recap-doomsday-source.zip";

export function App() {
  const queryClient = useQueryClient();
  const progress = useQuery({ queryKey: ["progress"], queryFn: () => api.getProgress({}) });
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [activeThread, setActiveThread] = useState<ThreadId | null>(null);
  const [focus, setFocus] = useState<{ id: string | null; nonce: number }>({ id: null, nonce: 0 });
  const [tourStep, setTourStep] = useState<number | null>(null);
  const [quizOpen, setQuizOpen] = useState(false);
  const [legendOpen, setLegendOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<"menu" | "benang" | null>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const threadRef = useRef<HTMLDivElement>(null);
  const [welcomeGone, setWelcomeGone] = useState(false);
  const [stripOpen, setStripOpen] = useState(true);
  const [localVisited, setLocalVisited] = useState<Set<string>>(new Set());
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!openDropdown) return;
    const onPointerDown = (event: PointerEvent) => {
      const target = event.target as Node;
      if (!menuRef.current?.contains(target) && !threadRef.current?.contains(target)) {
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

  const invalidate = () => queryClient.invalidateQueries({ queryKey: ["progress"] });
  const markVisited = useMutation({
    mutationFn: (nodeId: string) => api.markVisited({ nodeId }),
    onError: () => {},
    onSettled: invalidate,
  });
  const saveTour = useMutation({
    mutationFn: (args: { step: number; done: boolean }) => api.saveTour(args),
    onError: () => {},
    onSettled: invalidate,
  });
  const saveQuiz = useMutation({
    mutationFn: (args: { score: number; total: number }) => api.saveQuiz(args),
    onError: () => {},
    onSettled: invalidate,
  });
  const resetAll = useMutation({
    mutationFn: () => api.resetProgress({}),
    onError: () => {},
    onSuccess: () => {
      setLocalVisited(new Set());
      setSelectedId(null);
      setTourStep(null);
    },
    onSettled: invalidate,
  });

  const visited = useMemo(() => {
    const set = new Set<string>(progress.data?.visited ?? []);
    localVisited.forEach((v) => set.add(v));
    return set;
  }, [progress.data, localVisited]);

  const missedTotal = NODES.filter((n) => n.kind === "missed").length;
  const missedDone = NODES.filter((n) => n.kind === "missed" && visited.has(n.id)).length;
  const activeThreadObj = activeThread ? THREADS.find((t) => t.id === activeThread) : undefined;
  const activeThreadShort = activeThreadObj ? activeThreadObj.name.replace(/^Benang /, "") : "Semua";
  const activeThreadNum = activeThreadObj ? THREADS.indexOf(activeThreadObj) + 1 : null;
  const dropdownItemClass =
    "font-display flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-[12.5px] font-semibold text-white/90 transition hover:bg-white/[0.08]";
  const selected = selectedId ? nodeById(selectedId) : undefined;
  const showWelcome =
    !welcomeGone && progress.isSuccess && visited.size === 0 && !progress.data.tourDone && tourStep === null && !selected;
  const bottomOffset = stripOpen ? "bottom-[8.75rem]" : "bottom-12";

  const flyTo = (id: string | null) => setFocus((f) => ({ id, nonce: f.nonce + 1 }));

  const selectNode = (id: string, fly = true) => {
    setSelectedId(id);
    setWelcomeGone(true);
    if (!visited.has(id)) {
      setLocalVisited((prev) => new Set(prev).add(id));
      markVisited.mutate(id);
    }
    if (fly) flyTo(id);
    requestAnimationFrame(() => panelRef.current?.scrollTo({ top: 0 }));
  };

  const goTourStep = (step: number) => {
    const clamped = Math.max(0, Math.min(step, TOUR.length - 1));
    setLegendOpen(false);
    setTourStep(clamped);
    const s = TOUR[clamped]!;
    setActiveThread(s.thread ?? null);
    if (s.focus) {
      setSelectedId(s.focus);
      if (!visited.has(s.focus)) {
        setLocalVisited((prev) => new Set(prev).add(s.focus!));
        markVisited.mutate(s.focus);
      }
      flyTo(s.focus);
    } else {
      setSelectedId(null);
      flyTo(null);
    }
    saveTour.mutate({ step: clamped, done: false });
  };

  const endTour = (done: boolean) => {
    setTourStep(null);
    setActiveThread(null);
    saveTour.mutate({ step: done ? TOUR.length - 1 : (tourStep ?? 0), done });
    if (done) flyTo("doomsday");
  };

  return (
    <div className="relative h-dvh w-full overflow-hidden bg-[var(--bg)] text-[var(--text)]">
      <Scene3D
        selectedId={selectedId}
        visited={visited}
        activeThread={activeThread}
        focus={focus}
        onSelect={(id) => selectNode(id)}
      />

      <header className="pointer-events-none absolute inset-x-0 top-0 z-30 px-3 pt-safe sm:px-5">
        <div className="mt-3 flex items-center justify-between gap-2">
          <div className="pointer-events-auto flex items-center gap-2">
            <div ref={menuRef} className="relative">
              <button
                type="button"
                aria-label="Menu"
                aria-haspopup="menu"
                aria-expanded={openDropdown === "menu"}
                onClick={() => setOpenDropdown(openDropdown === "menu" ? null : "menu")}
                className="cosmic-pill font-display flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold text-white/95 transition hover:border-white/25 hover:bg-white/[0.08]"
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
                  className="cosmic-glass rise-in absolute left-0 top-full z-40 mt-2 w-60 max-w-[calc(100vw-1.5rem)] rounded-2xl p-1.5"
                >
                  <button
                    type="button"
                    role="menuitem"
                    aria-label={progress.data && progress.data.tourStep > 0 && !progress.data.tourDone ? "Lanjut Recap Terpandu" : "Mulai Recap Terpandu"}
                    onClick={() => {
                      setOpenDropdown(null);
                      setWelcomeGone(true);
                      goTourStep(progress.data && !progress.data.tourDone ? progress.data.tourStep : 0);
                    }}
                    className={dropdownItemClass}
                  >
                    <Play size={14} className="shrink-0 text-[var(--accent)]" />
                    {progress.data && progress.data.tourStep > 0 && !progress.data.tourDone
                      ? "Lanjut Recap Terpandu"
                      : "Recap Terpandu"}
                  </button>
                  <button
                    type="button"
                    role="menuitem"
                    aria-label="Kuis Cek Paham"
                    onClick={() => {
                      setOpenDropdown(null);
                      setQuizOpen(true);
                    }}
                    className={dropdownItemClass}
                  >
                    <Brain size={14} className="shrink-0 text-[var(--dim)]" />
                    Kuis Cek Paham
                    {progress.data?.quizBest !== null && progress.data?.quizBest !== undefined && (
                      <span className="ml-auto rounded-full bg-[#8fbc9f24] px-2 py-0.5 text-[10px] font-bold text-[#8fbc9f]">
                        {progress.data.quizBest}/{progress.data.quizTotal}
                      </span>
                    )}
                  </button>
                  <button
                    type="button"
                    role="menuitem"
                    aria-label="Kembali ke tampilan peta penuh"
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
                    aria-label="Legenda Benang"
                    aria-pressed={legendOpen}
                    onClick={() => {
                      setOpenDropdown(null);
                      setLegendOpen((open) => !open);
                    }}
                    className={dropdownItemClass}
                  >
                    <Info size={14} className="shrink-0 text-[var(--dim)]" />
                    Legenda Benang
                    {legendOpen && <Check size={14} className="ml-auto shrink-0 text-[#8fbc9f]" />}
                  </button>
                  <div className="mx-2 my-1 border-t border-white/[0.08]" aria-hidden="true" />
                  <a
                    role="menuitem"
                    aria-label="Unduh ZIP source code Ruang 3D Recap Doomsday"
                    href={sourceZipUrl}
                    download="ruang-3d-recap-doomsday-source.zip"
                    onClick={() => setOpenDropdown(null)}
                    className={dropdownItemClass}
                  >
                    <Download size={14} className="shrink-0 text-[var(--dim)]" />
                    Unduh ZIP Source
                    <span className="ml-auto text-[10px] font-medium text-[var(--dim)]">±11 MB</span>
                  </a>
                </div>
              )}
            </div>

            <div ref={threadRef} className="relative">
              <button
                type="button"
                aria-label={`Filter benang, terpilih ${activeThreadObj ? activeThreadObj.name : "Semua benang"}`}
                aria-haspopup="menu"
                aria-expanded={openDropdown === "benang"}
                onClick={() => setOpenDropdown(openDropdown === "benang" ? null : "benang")}
                className="cosmic-pill font-display flex max-w-[44vw] items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold text-white/90 transition hover:border-white/25 hover:bg-white/[0.08] sm:max-w-none"
              >
                <span
                  className="h-2 w-2 shrink-0 rounded-full"
                  style={{ background: activeThreadObj ? activeThreadObj.color : "#e5e7eb" }}
                />
                <span className="truncate sm:hidden">Benang: {activeThreadNum ?? "Semua"}</span>
                <span className="hidden truncate sm:block">Benang: {activeThreadShort}</span>
                <ChevronDown
                  size={13}
                  className={`shrink-0 text-white/60 transition-transform ${openDropdown === "benang" ? "rotate-180" : ""}`}
                />
              </button>
              {openDropdown === "benang" && (
                <div
                  role="menu"
                  aria-label="Filter benang cerita"
                  className="cosmic-glass rise-in absolute left-0 top-full z-40 mt-2 w-72 max-w-[calc(100vw-1.5rem)] rounded-2xl p-1.5 max-sm:fixed max-sm:inset-x-3 max-sm:top-[calc(env(safe-area-inset-top)+3.5rem)] max-sm:mt-0 max-sm:w-auto max-sm:max-w-none"
                >
                  <button
                    type="button"
                    role="menuitemradio"
                    aria-checked={activeThread === null}
                    aria-label="Semua benang"
                    onClick={() => {
                      setOpenDropdown(null);
                      setActiveThread(null);
                    }}
                    className={dropdownItemClass}
                  >
                    <span className="h-2 w-2 shrink-0 rounded-full bg-white/90" />
                    <span className="min-w-0 flex-1">
                      <span className="block truncate">Semua benang</span>
                      <span className="block truncate text-[11px] font-normal text-[var(--dim)]">
                        Tampilkan seluruh jalur cerita
                      </span>
                    </span>
                    {activeThread === null && <Check size={14} className="shrink-0 text-[#8fbc9f]" />}
                  </button>
                  {THREADS.map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      role="menuitemradio"
                      aria-checked={activeThread === t.id}
                      aria-label={t.name}
                      onClick={() => {
                        setOpenDropdown(null);
                        setActiveThread(t.id);
                      }}
                      className={dropdownItemClass}
                    >
                      <span className="h-2 w-2 shrink-0 rounded-full" style={{ background: t.color }} />
                      <span className="min-w-0 flex-1">
                        <span className="block truncate">{t.name}</span>
                        <span className="block truncate text-[11px] font-normal text-[var(--dim)]">
                          {t.tagline}
                        </span>
                      </span>
                      {activeThread === t.id && <Check size={14} className="shrink-0 text-[#8fbc9f]" />}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div
            className="cosmic-pill pointer-events-auto flex shrink-0 items-center gap-2 rounded-full py-1 pl-3 pr-1 text-xs"
            aria-label={`Judul terlewat dibuka ${missedDone} dari ${missedTotal}`}
          >
            <span className="hidden text-[11px] text-[var(--dim)] lg:inline">Terlewat</span>
            <span className="font-display font-bold tabular-nums text-[#8fbc9f]">
              {missedDone}/{missedTotal}
            </span>
            <span className="hidden h-1 w-14 overflow-hidden rounded-full bg-white/10 sm:block">
              <span
                className="block h-full rounded-full bg-[#8fbc9f] transition-all"
                style={{ width: `${missedTotal ? (missedDone / missedTotal) * 100 : 0}%` }}
              />
            </span>
            <button
              type="button"
              aria-label="Reset progres baca dan skor kuis"
              title="Reset progres"
              onClick={() => resetAll.mutate()}
              className="rounded-full p-1 text-[var(--dim)] transition hover:bg-white/10 hover:text-white"
            >
              <RotateCcw size={12} />
            </button>
          </div>
        </div>
      </header>

      {showWelcome && (
        <section
          className={`cosmic-glass rise-in scroll-thin absolute left-3 top-[4.25rem] z-20 w-[min(23rem,calc(100vw-1.5rem))] overflow-y-auto rounded-2xl p-5 sm:left-5 ${
            stripOpen ? "max-h-[calc(100dvh-13.5rem)]" : "max-h-[calc(100dvh-8rem)]"
          }`}
        >
          <p className="font-display text-[11px] font-bold uppercase tracking-[0.18em] text-[var(--accent)]">
            Desember 2026 · Bioskop
          </p>
          <h1 className="font-display mt-1.5 text-[1.4rem] font-extrabold leading-tight tracking-tight">
            Semua yang terlewat, satu peta semesta.
          </h1>
          <p className="mt-2 text-[13px] leading-relaxed text-[var(--dim)]">
            Seluruh MCU tersusun kronologis dari <strong className="text-white/90">Captain America (1943)</strong> di
            kiri hingga <strong className="text-white/90">Avengers: Doomsday</strong> di kanan, lengkap dengan cabang
            semesta lain yang digenggam Loki dan batas <strong className="text-[#fca5a5]">red line incursion</strong>.
          </p>
          <p className="mt-2 text-[13px] leading-relaxed text-[var(--dim)]">
            Judul yang sudah ditonton ditandai hijau, sementara {missedTotal} judul sisanya berisi recap lengkap. Klik
            poster mana pun untuk membuka ringkasannya, atau buka <strong className="text-white/90">Menu → Legenda Benang</strong>.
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
            Seret untuk memutar peta, scroll untuk zoom. Progres tersimpan otomatis.
          </p>
        </section>
      )}

      {tourStep !== null && (
        <section
          aria-label="Recap terpandu"
          className={`cosmic-glass rise-in absolute ${bottomOffset} left-3 z-20 w-[min(28rem,calc(100vw-1.5rem))] rounded-2xl p-4 transition-[bottom] duration-300 sm:left-5 sm:p-5`}
        >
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
          className={`cosmic-glass rise-in scroll-thin absolute left-3 z-30 max-h-[calc(100dvh-13rem)] w-[min(25rem,calc(100vw-1.5rem))] overflow-y-auto rounded-2xl p-5 transition-[bottom] duration-300 sm:left-5 ${
            tourStep !== null ? "top-[4.25rem]" : bottomOffset
          }`}
        >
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
              <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-white/50" />
              <span>
                <strong className="text-white">Jarak tahun &amp; kejadian barengan:</strong> Posisi horizontal mengikuti
                tahun kejadian. Poster bertumpuk vertikal di satu titik berarti terjadi di waktu yang sama.
              </span>
            </li>
          </ul>
        </section>
      )}

      {selected && (
        <aside
          ref={panelRef}
          aria-label={`Detail ${selected.title}`}
          className={`cosmic-glass panel-in scroll-thin absolute inset-x-2 ${bottomOffset} top-[4.25rem] z-30 flex flex-col overflow-hidden rounded-2xl transition-[bottom] duration-300 sm:inset-x-auto sm:right-5 sm:top-[4.25rem] sm:w-[26.5rem]`}
        >
          <NodePanel
            key={selected.id}
            nodeId={selected.id}
            visited={visited.has(selected.id)}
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
        <div className="flex justify-end px-3 pb-1.5 sm:px-5">
          <button
            type="button"
            onClick={() => setStripOpen((open) => !open)}
            aria-expanded={stripOpen}
            aria-controls="strip-poster"
            aria-label={stripOpen ? "Sembunyikan strip poster" : "Tampilkan strip poster"}
            className="cosmic-pill font-display flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold text-white/85 transition hover:border-white/25 hover:text-white"
          >
            {stripOpen ? <ChevronDown size={13} /> : <ChevronUp size={13} />}
            {stripOpen ? "Sembunyikan poster" : "Tampilkan poster"}
          </button>
        </div>
        <nav
          id="strip-poster"
          aria-label="Urutan judul"
          aria-hidden={!stripOpen}
          className="scroll-thin flex gap-1.5 overflow-x-auto border-t border-white/[0.08] bg-[#04060ed9] px-3 pb-safe pt-2 backdrop-blur-xl"
        >
          {NODES.map((node, i) => {
            const isSel = node.id === selectedId;
            const isVisited = visited.has(node.id);
            const canon = canonOf(node.id);
            const color =
              node.kind === "doomsday" ? "#c8ab72" : node.kind === "anchor" ? "#8fbc9f" : threadById(node.thread).color;
            return (
              <button
                key={node.id}
                type="button"
                onClick={() => selectNode(node.id)}
                tabIndex={stripOpen ? 0 : -1}
                aria-label={`${i + 1}. ${node.title}${node.kind === "anchor" ? " (sudah ditonton)" : isVisited ? " (sudah dibuka)" : ""}`}
                className={`group relative w-[3.6rem] shrink-0 pb-1 text-left transition ${isSel ? "-translate-y-1" : "hover:-translate-y-0.5"}`}
              >
                <span
                  className="relative block overflow-hidden rounded-lg border-[1.5px]"
                  style={{
                    borderColor: isSel
                      ? color
                      : isVisited || node.kind === "anchor"
                        ? "rgba(143, 188, 159, 0.7)"
                        : "rgba(255, 255, 255, 0.14)",
                  }}
                >
                  <img
                    src={IMG[node.poster]}
                    alt={`Poster ${node.title}`}
                    className="h-[4.35rem] w-full object-cover"
                    loading="lazy"
                  />
                  {(isVisited || node.kind === "anchor") && (
                    <span className="absolute right-0.5 top-0.5 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-[#8fbc9f] text-[#0c1710]">
                      <Check size={9} strokeWidth={3.5} />
                    </span>
                  )}
                </span>
                <span className="mt-1 block truncate text-[9.5px] font-semibold leading-tight text-white/85">
                  {node.title}
                </span>
                <span className="flex items-center gap-1 truncate text-[9px] leading-tight text-[var(--dim)]">
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: canon.color }} />
                  <span className="truncate">{node.kind === "doomsday" ? "akhir" : node.year}</span>
                </span>
              </button>
            );
          })}
        </nav>
      </div>

      {quizOpen && (
        <QuizModal
          best={progress.data?.quizBest ?? null}
          onClose={() => setQuizOpen(false)}
          onFinish={(score, total) => saveQuiz.mutate({ score, total })}
        />
      )}
    </div>
  );
}

const CONCURRENT_IDS = new Set([
  "ironman2", "hulk2008", "thor1", "civilwar", "blackwidow", "antwasp", "infinitywar",
]);
const OUTSIDE_IDS = new Set(["loki", "whatif"]);

function badgeLabel(node: { id: string; kind: string }, threadName: string): string {
  const base =
    node.kind === "anchor" ? "Sudah ditonton" : node.kind === "doomsday" ? "Tujuan akhir" : threadName;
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
  visited,
  onClose,
  onJump,
}: {
  nodeId: string;
  visited: boolean;
  onClose: () => void;
  onJump: (id: string) => void;
}) {
  const node = nodeById(nodeId)!;
  const thread = threadById(node.thread);
  const canon = canonOf(node.id);
  const [tab, setTab] = useState<PanelTab>("cerita");
  const [openChar, setOpenChar] = useState<string | null>(null);
  const accent = node.kind === "doomsday" ? "#c8ab72" : node.kind === "anchor" ? "#8fbc9f" : thread.color;
  const charAndTermsCount = node.characters.length + node.terms.length;

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div className="shrink-0 border-b border-white/[0.08] p-4 pb-3.5">
        <div className="flex gap-3.5">
          <img
            src={IMG[node.poster]}
            alt={`Poster ${node.title}`}
            className="h-[7.6rem] w-[5.15rem] shrink-0 rounded-xl border object-cover"
            style={{ borderColor: accent + "99" }}
          />
          <div className="min-w-0 flex-1">
            <div className="flex items-start justify-between gap-2">
              <span className="flex flex-wrap gap-1">
                <span
                  className="font-display rounded-full px-2 py-0.5 text-[10px] font-bold"
                  style={{ background: accent + "24", color: accent }}
                >
                  {badgeLabel(node, thread.name)}
                </span>
                <span
                  className="font-display rounded-full border px-2 py-0.5 text-[10px] font-bold"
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
            <h2 className="font-display mt-1.5 text-[1.25rem] font-extrabold leading-tight tracking-tight">
              {node.title}
            </h2>
            <p className="mt-1 text-xs font-semibold" style={{ color: accent }}>
              {node.kind === "doomsday" ? node.year : `Kejadian: ${node.year}`}
              {visited && node.kind === "missed" ? " · sudah dibuka ✓" : ""}
            </p>
          </div>
        </div>

        <p className="mt-3 rounded-xl border border-white/[0.07] bg-white/[0.03] px-3 py-2 text-[13px] leading-snug text-white/90">
          {node.hook}
        </p>

        <div
          role="tablist"
          aria-label="Bagian detail poster"
          className="mt-3 grid grid-cols-3 gap-1 rounded-xl bg-white/[0.05] p-1"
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
                        <p className="mt-1 text-[12.5px] leading-relaxed text-white/80">{nc.note}</p>
                        <button
                          type="button"
                          onClick={() => setOpenChar(open ? null : nc.id)}
                          aria-expanded={open}
                          className="mt-1 text-[11.5px] font-semibold text-[var(--accent)] hover:underline"
                        >
                          {open ? "Tutup profil" : "Profil singkat"}
                        </button>
                        {open && <p className="mt-1 text-[12px] leading-relaxed text-[var(--dim)]">{ch.who}</p>}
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
