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

  // Dropdown atas tertutup saat klik di luar atau tekan Escape.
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
    "font-display flex w-full items-center gap-2.5 rounded-lg px-3 py-2.5 text-left text-[13px] font-bold text-[#e5e5e5] transition hover:bg-white/10";
  const selected = selectedId ? nodeById(selectedId) : undefined;
  const showWelcome =
    !welcomeGone && progress.isSuccess && visited.size === 0 && !progress.data.tourDone && tourStep === null && !selected;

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

      {/* Bilah kontrol atas: dropdown Menu + dropdown Benang + progres ringkas */}
      <header className="pointer-events-none absolute inset-x-0 top-0 z-30 px-3 pt-safe sm:px-4">
        <div className="mt-2.5 flex items-start justify-between gap-2">
          <div className="pointer-events-auto flex items-center gap-2">
            {/* Dropdown Menu */}
            <div ref={menuRef} className="relative">
              <button
                type="button"
                aria-label="Menu"
                aria-haspopup="menu"
                aria-expanded={openDropdown === "menu"}
                onClick={() => setOpenDropdown(openDropdown === "menu" ? null : "menu")}
                className="font-display flex items-center gap-1.5 rounded-full bg-[var(--accent)] px-3.5 py-2 text-xs font-bold text-[var(--on-accent)] shadow-lg transition hover:brightness-110"
              >
                <Menu size={14} /> Menu
                <ChevronDown
                  size={14}
                  className={`transition-transform ${openDropdown === "menu" ? "rotate-180" : ""}`}
                />
              </button>
              {openDropdown === "menu" && (
                <div
                  role="menu"
                  aria-label="Menu utama"
                  className="rise-in absolute left-0 top-full z-40 mt-2 w-64 max-w-[calc(100vw-1.5rem)] rounded-xl border border-white/10 bg-[#0a0a0af2] p-1.5 shadow-2xl backdrop-blur-md"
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
                    <Play size={15} className="shrink-0 text-[var(--accent)]" />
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
                    <Brain size={15} className="shrink-0 text-[var(--dim)]" />
                    Kuis Cek Paham
                    {progress.data?.quizBest !== null && progress.data?.quizBest !== undefined && (
                      <span className="ml-auto rounded-full bg-[#8fbc9f26] px-1.5 py-0.5 text-[10px] text-[#8fbc9f]">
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
                    <Compass size={15} className="shrink-0 text-[var(--dim)]" />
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
                    <Info size={15} className="shrink-0 text-[var(--dim)]" />
                    Legenda Benang
                    {legendOpen && <Check size={15} className="ml-auto shrink-0 text-[#8fbc9f]" />}
                  </button>
                  <div className="mx-2 my-1 border-t border-white/10" aria-hidden="true" />
                  <a
                    role="menuitem"
                    aria-label="Unduh ZIP source code Ruang 3D Recap Doomsday"
                    href={sourceZipUrl}
                    download="ruang-3d-recap-doomsday-source.zip"
                    onClick={() => setOpenDropdown(null)}
                    className={dropdownItemClass}
                  >
                    <Download size={15} className="shrink-0 text-[var(--dim)]" />
                    Unduh ZIP Source
                    <span className="ml-auto text-[10px] font-semibold text-[var(--dim)]">±11 MB</span>
                  </a>
                </div>
              )}
            </div>

            {/* Dropdown Benang */}
            <div ref={threadRef} className="relative">
              <button
                type="button"
                aria-label={`Filter benang, terpilih ${activeThreadObj ? activeThreadObj.name : "Semua benang"}`}
                aria-haspopup="menu"
                aria-expanded={openDropdown === "benang"}
                onClick={() => setOpenDropdown(openDropdown === "benang" ? null : "benang")}
                className="font-display flex max-w-[44vw] items-center gap-1.5 rounded-full border border-white/10 bg-[#000000a6] px-3.5 py-2 text-xs font-bold text-[#e5e5e5] shadow-lg backdrop-blur-md transition hover:bg-white/10 sm:max-w-none"
              >
                <span
                  className="h-2 w-2 shrink-0 rounded-full"
                  style={{ background: activeThreadObj ? activeThreadObj.color : "#f5f5f5" }}
                />
                <span className="truncate sm:hidden">
                  Benang: {activeThreadNum ?? "Semua"}
                </span>
                <span className="hidden truncate sm:block">Benang: {activeThreadShort}</span>
                <ChevronDown
                  size={14}
                  className={`shrink-0 transition-transform ${openDropdown === "benang" ? "rotate-180" : ""}`}
                />
              </button>
              {openDropdown === "benang" && (
                <div
                  role="menu"
                  aria-label="Filter benang cerita"
                  className="rise-in absolute left-0 top-full z-40 mt-2 w-72 max-w-[calc(100vw-1.5rem)] rounded-xl border border-white/10 bg-[#0a0a0af2] p-1.5 shadow-2xl backdrop-blur-md max-sm:fixed max-sm:inset-x-3 max-sm:top-[calc(env(safe-area-inset-top)+3.5rem)] max-sm:mt-0 max-sm:w-auto max-sm:max-w-none"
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
                    <span className="h-2 w-2 shrink-0 rounded-full bg-[#f5f5f5]" />
                    <span className="min-w-0 flex-1">
                      <span className="block truncate">Semua benang</span>
                      <span className="block truncate text-[11px] font-semibold text-[var(--dim)]">
                        Tampilkan semua benang cerita
                      </span>
                    </span>
                    {activeThread === null && <Check size={15} className="shrink-0 text-[#8fbc9f]" />}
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
                        <span className="block truncate text-[11px] font-semibold text-[var(--dim)]">
                          {t.tagline}
                        </span>
                      </span>
                      {activeThread === t.id && <Check size={15} className="shrink-0 text-[#8fbc9f]" />}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Progres ringkas */}
          <div
            className="pointer-events-auto flex shrink-0 items-center gap-2 rounded-full border border-white/10 bg-[#000000a6] py-1.5 pl-3.5 pr-1.5 text-xs shadow-lg backdrop-blur-md"
            aria-label={`Judul terlewat dibuka ${missedDone} dari ${missedTotal}`}
          >
            <span className="hidden text-[var(--dim)] lg:inline">Terlewat dibuka</span>
            <span className="font-display font-bold text-[#8fbc9f]">
              {missedDone}/{missedTotal}
            </span>
            <span className="hidden h-1.5 w-16 overflow-hidden rounded-full bg-[#262626] sm:block">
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
              className="rounded-full p-1 text-[var(--dim)] transition hover:bg-white/10 hover:text-[var(--text)]"
            >
              <RotateCcw size={13} />
            </button>
          </div>
        </div>
      </header>

      {/* Kartu sambutan */}
      {showWelcome && (
        <section className="rise-in scroll-thin absolute left-3 top-20 z-20 max-h-[calc(100dvh-14rem)] w-[min(26rem,calc(100vw-1.5rem))] overflow-y-auto rounded-xl border border-[var(--border)] bg-[#0a0a0ae6] p-5 shadow-2xl backdrop-blur sm:left-5">
          <p className="font-display text-xs font-bold uppercase tracking-[0.18em] text-[var(--accent)]">
            Sabtu 19 Des 2026 · 17:55 · Ciplaz Garut
          </p>
          <h1 className="font-display mt-2 text-2xl font-black leading-tight">
            Semua yang terlewat, satu peta semesta.
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-[var(--dim)]">
            Sekarang seluruh MCU ada di sini dan urutannya KRONOLOGIS kejadian, bukan urutan
            rilis, mengikuti acuan roadtodoomsday.com/timeline: Captain America: The First
            Avenger (1943–45) paling kiri, lalu Captain Marvel (1995), Iron Man (~2010), dan
            seterusnya sampai Brand New Day (~2028) dan Doomsday paling kanan. Kejadian di
            waktu yang sama di semesta yang sama bukan branch: posternya ditumpuk vertikal di
            titik waktu yang sama bertanda “kejadian barengan” — Iron Man 2, Incredible Hulk
            dan Thor (~2011), Civil War dan Black Widow (2016), Ant-Man and the Wasp dan
            Infinity War (2018). Film rentang panjang titiknya di kejadian utamanya: Captain
            America di 1943–45, Eternals sesudah Falcon (2023), flashback-nya dijelaskan di
            panel. Label tahun di poster adalah tahun kejadian di dalam cerita. Sungai energi
            gemuk berpendar di tengah itu Sacred Timeline, posternya menempel menyatu di
            alirannya bergantian di atas dan di bawah, membentang keluar layar di kedua ujung
            seolah tak berujung. Branch sekarang cuma segmen lengkungan yang menyimpang lalu
            menyambung lagi — di luar segmen itu cuma ada satu garis utama, tidak ada lagi
            tiga garis sejajar seperti rel. X-Men mulai dari kiri sebagai semesta Fox
            terpisah (X-Men ’97, X-Men 2000, sekuelnya, Deadpool/Logan urut di branch-nya),
            lalu branch-nya melengkung turun menyambung di Deadpool &amp; Wolverine.
            Fantastic Four, Spider-Man Tobey/Andrew, Friendly Neighborhood, dan Zombies juga
            cuma segmen pendek di titik sambungnya; Loki dan What If...? cabang di luar waktu
            di luar waktu dari titik Endgame tempat Loki kabur. Tiap poster ada badge status
            kanonnya — Kanon MCU, Semesta lain, Di luar waktu, atau Animasi — dan penjelasan
            beda semestanya ada di panel tiap judul. Yang sudah lu tonton ditandai hijau; {missedTotal} judul
            yang belum, recap-nya lengkap dengan spoiler. Serial Marvel Television juga sekarang
            lengkap: Agent Carter (1946–47) sesudah Captain America, Agents of S.H.I.E.L.D.,
            Daredevil, Jessica Jones, Luke Cage, Iron Fist, The Defenders, dan The Punisher
            di era 2015–2017 — semuanya resmi kanon MCU — plus Inhumans, Runaways, dan
            Cloak &amp; Dagger berbadge Kanon Longgar, dan Helstrom di branch kecil berbadge
            Bukan MCU. Loki sekarang benar-benar memegang semua benang: semua untaian branch
            bermuara ke satu titik genggaman di bawah posternya yang diperbesar, seperti
            akhir serialnya. Jarak branch dari garis utama adalah tingkat penyimpangannya, dan garis
            merah putus-putus (red line) adalah batas incursion — branch yang menyentuhnya,
            Fox dan Fantastic Four, yang paling rawan tabrakan antar-semesta. Di titik reset
            ada sub-branch kecil: cabang lama Fox memudar sesudah Days of Future Past, Wade
            mengubah masa lalunya, What If...? bercabang per episode. Jarak antar-poster juga
            sekarang proporsional tahun kejadiannya, renggang di awal dan rapat di akhir,
            dengan penanda era di bawah garis. Penjelasan lengkapnya ada di Menu, lalu Legenda
            Benang. Klik poster mana pun buat membuka ceritanya.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => {
                setWelcomeGone(true);
                goTourStep(0);
              }}
              className="font-display flex items-center gap-2 rounded-full bg-[var(--accent)] px-4 py-2 text-sm font-bold text-[var(--on-accent)] transition hover:brightness-110"
            >
              <Play size={16} /> Mulai dari gambar besar
            </button>
            <button
              type="button"
              onClick={() => setWelcomeGone(true)}
              className="font-display rounded-full border border-[var(--border)] px-4 py-2 text-sm font-bold transition hover:border-white/40"
            >
              Jelajah bebas dulu
            </button>
          </div>
          <p className="mt-3 text-xs text-[var(--dim)]">
            Seret buat memutar peta, scroll buat zoom. Progres dan skor kuis tersimpan otomatis.
          </p>
        </section>
      )}

      {/* Kartu tur terpandu */}
      {tourStep !== null && (
        <section
          aria-label="Recap terpandu"
          className="rise-in absolute bottom-44 left-3 z-20 w-[min(30rem,calc(100vw-1.5rem))] rounded-xl border border-[var(--border)] bg-[#0a0a0af0] p-5 shadow-2xl backdrop-blur sm:left-5"
        >
          <div className="flex items-start justify-between gap-3">
            <p className="font-display text-xs font-bold uppercase tracking-[0.18em] text-[var(--accent)]">
              Recap terpandu · {tourStep + 1}/{TOUR.length}
            </p>
            <button
              type="button"
              aria-label="Tutup recap terpandu"
              onClick={() => endTour(false)}
              className="text-[var(--dim)] transition hover:text-[var(--text)]"
            >
              <X size={18} />
            </button>
          </div>
          <h2 className="font-display mt-1 text-xl font-black leading-tight">{TOUR[tourStep]!.title}</h2>
          <p className="mt-2 max-h-40 overflow-y-auto pr-1 text-sm leading-relaxed text-[#d4d4d4] scroll-thin">
            {TOUR[tourStep]!.body}
          </p>
          <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-[#262626]">
            <div
              className="h-full rounded-full bg-[var(--accent)] transition-all"
              style={{ width: `${((tourStep + 1) / TOUR.length) * 100}%` }}
            />
          </div>
          <div className="mt-4 flex items-center gap-2">
            <button
              type="button"
              disabled={tourStep === 0}
              onClick={() => goTourStep(tourStep - 1)}
              className="font-display flex items-center gap-1 rounded-full border border-[var(--border)] px-3 py-2 text-sm font-bold transition enabled:hover:border-white/40 disabled:opacity-40"
            >
              <ChevronLeft size={16} /> Sebelumnya
            </button>
            {tourStep < TOUR.length - 1 ? (
              <button
                type="button"
                onClick={() => goTourStep(tourStep + 1)}
                className="font-display ml-auto flex items-center gap-1 rounded-full bg-[var(--accent)] px-4 py-2 text-sm font-bold text-[var(--on-accent)] transition hover:brightness-110"
              >
                Lanjut <ChevronRight size={16} />
              </button>
            ) : (
              <>
                <button
                  type="button"
                  onClick={() => {
                    endTour(true);
                    setQuizOpen(true);
                  }}
                  className="font-display ml-auto flex items-center gap-2 rounded-full bg-[var(--accent)] px-4 py-2 text-sm font-bold text-[var(--on-accent)] transition hover:brightness-110"
                >
                  <Brain size={16} /> Uji di kuis
                </button>
                <button
                  type="button"
                  onClick={() => endTour(true)}
                  className="font-display rounded-full border border-[var(--border)] px-3 py-2 text-sm font-bold transition hover:border-white/40"
                >
                  Selesai
                </button>
              </>
            )}
          </div>
        </section>
      )}

      {/* Legenda logika benang */}
      {legendOpen && (
        <section
          aria-label="Legenda logika benang timeline"
          className="rise-in absolute bottom-44 left-3 z-30 w-[min(26rem,calc(100vw-1.5rem))] rounded-xl border border-[var(--border)] bg-[#0a0a0af0] p-5 shadow-2xl backdrop-blur sm:left-5"
        >
          <div className="flex items-start justify-between gap-3">
            <h2 className="font-display text-base font-black">Cara membaca benangnya</h2>
            <button
              type="button"
              aria-label="Tutup legenda benang"
              onClick={() => setLegendOpen(false)}
              className="text-[var(--dim)] transition hover:text-[var(--text)]"
            >
              <X size={18} />
            </button>
          </div>
          <ul className="mt-3 space-y-2.5 text-[13px] leading-relaxed text-[#d4d4d4]">
            <li>
              <strong className="text-[#ddd6fe]">Satu warna, satu aliran.</strong> Garis utama,
              branch, dan sub-branch semuanya sungai energi putih-ungu yang sama; status tiap
              judul dibaca dari badge kanon di posternya.
            </li>
            <li>
              <strong className="text-[#fde68a]">Loki memegang semua cabang.</strong> Semua
              untaian branch bermuara ke satu titik genggaman bercahaya di tepi bawah poster
              Loki yang diperbesar — seperti akhir serialnya, semua cabang tetap hidup karena
              digenggam Loki di ujung waktu.
            </li>
            <li>
              <strong className="text-[#fca5a5]">Red line = batas incursion.</strong> Makin jauh
              branch dari garis utama, makin besar penyimpangannya. Branch yang menyentuh garis
              merah putus-putus (Fox di atas, Fantastic Four di bawah) rawan incursion: tabrakan
              antar-semesta yang bisa menghancurkan keduanya.
            </li>
            <li>
              <strong className="text-[#ddd6fe]">Sub-branch di titik reset.</strong> Cabang lama
              Fox memudar sesudah Days of Future Past mereset timeline-nya, Wade mengubah masa
              lalunya jadi lengkungan kecil, dan What If...? bercabang kecil-kecil per episode.
            </li>
            <li>
              <strong className="text-[#ddd6fe]">Jarak = jarak tahun.</strong> Posisi poster
              proporsional tahun kejadiannya: renggang di awal (1943–1995–2010), rapat di akhir
              (2024–2028), ditandai label era di bawah garis.
            </li>
            <li>
              <strong className="text-[#ddd6fe]">Kejadian barengan bukan branch.</strong> Poster
              yang ditumpuk vertikal di satu titik waktu itu kejadian di semesta dan waktu yang
              sama, cuma tempatnya beda.
            </li>
          </ul>
        </section>
      )}

      {/* Panel detail node */}
      {selected && (
        <aside
          ref={panelRef}
          aria-label={`Detail ${selected.title}`}
          className="panel-in scroll-thin absolute inset-x-2 bottom-44 top-20 z-30 overflow-y-auto rounded-xl border border-[var(--border)] bg-[#0a0a0af5] shadow-2xl backdrop-blur sm:inset-x-auto sm:bottom-44 sm:right-4 sm:top-20 sm:w-[27rem]"
        >
          <NodePanel
            nodeId={selected.id}
            visited={visited.has(selected.id)}
            onClose={() => setSelectedId(null)}
            onJump={(id) => selectNode(id)}
          />
        </aside>
      )}

      {/* Strip poster bawah, bisa diturunkan buat memberi ruang penuh ke peta */}
      <div
        className={`absolute inset-x-0 bottom-0 z-20 transition-transform duration-500 ease-in-out motion-reduce:transition-none ${
          stripOpen ? "translate-y-0" : "translate-y-[calc(100%-3rem)]"
        }`}
      >
        <div className="flex justify-end px-3 pb-2 sm:px-5">
          <button
            type="button"
            onClick={() => setStripOpen((open) => !open)}
            aria-expanded={stripOpen}
            aria-controls="strip-poster"
            aria-label={stripOpen ? "Sembunyikan strip poster" : "Tampilkan strip poster"}
            className="font-display flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[#0a0a0ad9] px-3.5 py-2 text-xs font-bold backdrop-blur transition hover:border-white/40"
          >
            {stripOpen ? <ChevronDown size={15} /> : <ChevronUp size={15} />}
            {stripOpen ? "Sembunyikan poster" : "Tampilkan poster"}
          </button>
        </div>
        <nav
          id="strip-poster"
          aria-label="Urutan judul"
          aria-hidden={!stripOpen}
          className="scroll-thin flex gap-2 overflow-x-auto border-t border-[#262626] bg-[#000000d9] px-3 pb-safe pt-2 backdrop-blur"
        >
        {NODES.map((node, i) => {
          const isSel = node.id === selectedId;
          const isVisited = visited.has(node.id);
          const color =
            node.kind === "doomsday" ? "#c8ab72" : node.kind === "anchor" ? "#8fbc9f" : threadById(node.thread).color;
          return (
            <button
              key={node.id}
              type="button"
              onClick={() => selectNode(node.id)}
              tabIndex={stripOpen ? 0 : -1}
              aria-label={`${i + 1}. ${node.title}${node.kind === "anchor" ? " (sudah ditonton)" : isVisited ? " (sudah dibuka)" : ""}`}
              className={`group relative w-16 shrink-0 text-left transition ${isSel ? "-translate-y-1" : "hover:-translate-y-0.5"}`}
            >
              <span
                className="relative block overflow-hidden rounded-md border-2"
                style={{ borderColor: isSel ? color : isVisited || node.kind === "anchor" ? "#8fbc9f" : "#333333" }}
              >
                <img src={IMG[node.poster]} alt={`Poster ${node.title}`} className="h-20 w-full object-cover" loading="lazy" />
                {(isVisited || node.kind === "anchor") && (
                  <span className="absolute right-0.5 top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-[#8fbc9f] text-[#0c1710]">
                    <Check size={11} strokeWidth={3.5} />
                  </span>
                )}
              </span>
              <span className="mt-1 block truncate text-[10px] font-semibold leading-tight text-[#d4d4d4]">
                {node.title}
              </span>
              <span className="block truncate text-[10px] leading-tight text-[var(--dim)]">
                {node.kind === "doomsday" ? "tujuan akhir" : node.year}
              </span>
              <span
                className="block truncate text-[8.5px] font-bold leading-tight"
                style={{ color: canonOf(node.id).color }}
              >
                {canonOf(node.id).badge}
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

// Tanda logika timeline di panel: kejadian barengan berbagi satu titik
// waktu di garis utama (bukan branch), Loki/What If...? di luar waktu.
const CONCURRENT_IDS = new Set([
  "ironman2", "hulk2008", "thor1", "civilwar", "blackwidow", "antwasp", "infinitywar",
]);
const OUTSIDE_IDS = new Set(["loki", "whatif"]);

function badgeLabel(node: { id: string; kind: string }, threadName: string): string {
  const base =
    node.kind === "anchor" ? "Sudah lu tonton" : node.kind === "doomsday" ? "Tujuan akhir" : threadName;
  if (OUTSIDE_IDS.has(node.id)) return `${base} · di luar waktu`;
  if (CONCURRENT_IDS.has(node.id)) return `${base} · kejadian barengan, titik waktu sama`;
  return base;
}

// Catatan logika benang buat node yang jadi contoh aturannya di peta.
const LOGIC_NOTE: Record<string, string> = {
  loki: "Di peta, Loki adalah titik pegangan semua cabang: untaian tipis dari posternya mengalir ke branch Fox, Tobey, Andrew, Zombies, Friendly Neighborhood, dan Fantastic Four. Itu akhir serialnya — semua cabang timeline tetap hidup karena dipegang Loki di ujung waktu, bukan lagi dirapikan TVA dengan cara memangkasnya.",
  "xmen-sequels":
    "Di peta ada sub-branch kecil di titik ini: Days of Future Past mereset timeline Fox, jadi cabang lamanya digambar memudar menyeberangi red line lalu hilang, dan cabang barunya yang lanjut ke Deadpool & Wolverine. Branch Fox juga yang paling jauh dari garis utama sampai menyentuh red line, artinya penyimpangannya paling besar dan rawan incursion.",
  "deadpool-trilogy":
    "Lengkungan kecil di atas branch Fox di titik ini adalah Wade mengubah masa lalunya (post-credits Deadpool 2): sub-branch yang memisah sebentar lalu menyambung lagi. Branch Fox-nya sendiri menyentuh red line incursion karena semesta ini penyimpangannya paling jauh dari garis utama.",
  xmen2000:
    "Branch Fox adalah yang paling jauh dari garis utama sampai menyentuh red line incursion (garis merah putus-putus di atas): jarak branch dari garis utama menunjukkan tingkat penyimpangannya, dan yang menyentuh batas itu rawan tabrakan antar-semesta.",
  xmen97:
    "Branch Fox adalah yang paling jauh dari garis utama sampai menyentuh red line incursion (garis merah putus-putus di atas): jarak branch dari garis utama menunjukkan tingkat penyimpangannya, dan yang menyentuh batas itu rawan tabrakan antar-semesta.",
  ff: "Branch Fantastic Four melengkung paling dalam di bawah garis utama sampai menyentuh red line incursion (garis merah putus-putus di bawah): jarak branch dari garis utama adalah tingkat penyimpangannya, dan Bumi-828 termasuk yang paling rawan incursion — tabrakan dengan semesta Avengers yang jadi ancaman Doomsday.",
  whatif:
    "Sub-branch kecil-kecil yang mengintip dari poster ini adalah tiap episode/kelompok What If...?: satu pertanyaan 'bagaimana jika' melahirkan satu cabang semesta alternatif sendiri, semuanya diamati Watcher dari luar waktu.",
  zombies:
    "Branch Zombies cukup jauh dari garis utama, mendekati red line incursion di bawah: jarak branch menunjukkan tingkat penyimpangannya, dan semesta zombie ini termasuk yang menyimpang besar dari Sacred Timeline.",
  raimi:
    "Branch Tobey (dan Andrew di bawahnya) cuma segmen pendek yang tidak terlalu jauh dari garis utama, jauh dari red line incursion: penyimpangannya kecil dan cuma menyentuh Sacred Timeline sebentar di No Way Home.",
  yfnspidey:
    "Branch Friendly Neighborhood segmen pendek di era Homecoming, jaraknya dari garis utama sedang-sedang saja dan tidak menyentuh red line incursion: semesta alternatif yang penyimpangannya terbatas.",
};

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
  const [openChar, setOpenChar] = useState<string | null>(null);
  const accent = node.kind === "doomsday" ? "#c8ab72" : node.kind === "anchor" ? "#8fbc9f" : thread.color;

  return (
    <div className="p-5">
      <div className="flex gap-4">
        <img
          src={IMG[node.poster]}
          alt={`Poster ${node.title}`}
          className="h-44 w-[7.3rem] shrink-0 rounded-lg border-2 object-cover"
          style={{ borderColor: accent }}
        />
        <div className="min-w-0">
          <div className="flex items-start justify-between gap-2">
            <span className="flex flex-wrap gap-1.5">
              <span
                className="font-display rounded-full px-2.5 py-1 text-[11px] font-bold"
                style={{ background: accent + "26", color: accent }}
              >
                {badgeLabel(node, thread.name)}
              </span>
              <span
                className="font-display rounded-full border px-2.5 py-1 text-[11px] font-bold"
                style={{ borderColor: canon.color + "80", background: canon.color + "1f", color: canon.color }}
              >
                {canon.badge}
              </span>
            </span>
            <button
              type="button"
              aria-label="Tutup panel detail"
              onClick={onClose}
              className="shrink-0 text-[var(--dim)] transition hover:text-[var(--text)]"
            >
              <X size={20} />
            </button>
          </div>
          <h2 className="font-display mt-2 text-[1.55rem] font-black leading-[1.05]">{node.title}</h2>
          <p className="mt-1 text-sm font-semibold" style={{ color: accent }}>
            {node.kind === "doomsday" ? node.year : `Kejadian: ${node.year}`}
            {visited && node.kind === "missed" ? " · sudah dibuka ✓" : ""}
          </p>
          <p className="mt-2 text-sm leading-relaxed text-[#d4d4d4]">{node.hook}</p>
        </div>
      </div>

      <section
        aria-label="Status kanon dan semesta"
        className="mt-4 rounded-xl border border-[#262626] bg-[#111111] px-4 py-3"
      >
        <h3 className="font-display text-xs font-black uppercase tracking-[0.14em]" style={{ color: canon.color }}>
          Status kanon · {canon.badge}
        </h3>
        <p className="mt-1.5 text-[13px] leading-relaxed text-[#d4d4d4]">{canon.explain}</p>
      </section>

      {LOGIC_NOTE[node.id] && (
        <section
          aria-label="Logika benang di peta"
          className="mt-4 rounded-xl border border-[#262626] bg-[#111111] px-4 py-3"
        >
          <h3 className="font-display text-xs font-black uppercase tracking-[0.14em] text-[#ddd6fe]">
            Logika benangnya di peta
          </h3>
          <p className="mt-1.5 text-[13px] leading-relaxed text-[#d4d4d4]">{LOGIC_NOTE[node.id]}</p>
        </section>
      )}

      {node.subPosters && (
        <div className="mt-4 grid grid-cols-3 gap-2">
          {node.subPosters.map((sp) => (
            <figure key={sp.img}>
              <img src={IMG[sp.img]} alt={`Poster ${sp.label}`} className="h-32 w-full rounded-md border border-[var(--border)] object-cover" />
              <figcaption className="mt-1 text-center text-[11px] font-semibold text-[var(--dim)]">{sp.label}</figcaption>
            </figure>
          ))}
        </div>
      )}

      <section aria-label="Karakter" className="mt-6">
        <h3 className="font-display flex items-center gap-2 text-sm font-black uppercase tracking-[0.14em] text-[var(--accent)]">
          <Users size={15} /> Kenalan dulu
        </h3>
        <ul className="mt-3 space-y-3">
          {node.characters.map((nc) => {
            const ch = CHARACTERS[nc.id]!;
            const open = openChar === nc.id;
            return (
              <li key={nc.id} className="flex gap-3 rounded-xl border border-[#262626] bg-[#111111] p-3">
                <img
                  src={IMG[ch.img]}
                  alt={`Foto ${ch.name}`}
                  className="h-[4.5rem] w-[4.5rem] shrink-0 rounded-lg object-cover"
                  loading="lazy"
                />
                <div className="min-w-0">
                  <p className="font-display text-sm font-bold leading-tight">
                    {ch.name}
                    {nc.isNew && (
                      <span className="ml-2 rounded-full bg-[#c8ab7226] px-2 py-0.5 text-[10px] font-bold text-[var(--accent)]">
                        karakter baru
                      </span>
                    )}
                  </p>
                  <p className="text-xs text-[var(--dim)]">diperankan {ch.actor}</p>
                  <p className="mt-1 text-[13px] leading-relaxed text-[#d4d4d4]">{nc.note}</p>
                  <button
                    type="button"
                    onClick={() => setOpenChar(open ? null : nc.id)}
                    aria-expanded={open}
                    className="mt-1 text-xs font-bold text-[var(--accent)] hover:underline"
                  >
                    {open ? "Tutup" : "Dia siapa sih?"}
                  </button>
                  {open && <p className="mt-1 text-[13px] leading-relaxed text-[var(--dim)]">{ch.who}</p>}
                </div>
              </li>
            );
          })}
        </ul>
      </section>

      {node.terms.length > 0 && (
        <section aria-label="Istilah yang dijelaskan" className="mt-6">
          <h3 className="font-display flex items-center gap-2 text-sm font-black uppercase tracking-[0.14em] text-[var(--accent)]">
            <BookOpen size={15} /> Istilah, bahasa gampang
          </h3>
          <dl className="mt-3 space-y-2">
            {node.terms.map((t) => (
              <div key={t.term} className="rounded-xl bg-[#171717] px-3.5 py-2.5">
                <dt className="font-display text-sm font-bold" style={{ color: accent }}>
                  {t.term}
                </dt>
                <dd className="mt-0.5 text-[13px] leading-relaxed text-[#d4d4d4]">{t.plain}</dd>
              </div>
            ))}
          </dl>
        </section>
      )}

      <section aria-label="Isi film" className="mt-6">
        <h3 className="font-display flex items-center gap-2 text-sm font-black uppercase tracking-[0.14em] text-[var(--accent)]">
          <Clapperboard size={15} /> Isi ceritanya
        </h3>
        {node.story.map((para, i) => (
          <p key={i} className="mt-2.5 text-sm leading-[1.75] text-[#e5e5e5]">
            {para}
          </p>
        ))}
      </section>

      <section
        aria-label="Spoiler ending"
        className="mt-5 rounded-xl border p-4"
        style={{ borderColor: accent + "66", background: accent + "12" }}
      >
        <h3 className="font-display flex items-center gap-2 text-sm font-black uppercase tracking-[0.14em]" style={{ color: accent }}>
          <Sparkles size={15} /> {node.kind === "doomsday" ? "Yang perlu lu bawa ke bioskop" : "Ending + kenapa penting"}
        </h3>
        <p className="mt-2 text-sm leading-[1.75] text-[#f5f5f5]">{node.ending}</p>
      </section>

      {node.connects.length > 0 && (
        <section aria-label="Nyambung ke mana" className="mt-6 pb-2">
          <h3 className="font-display flex items-center gap-2 text-sm font-black uppercase tracking-[0.14em] text-[var(--accent)]">
            <Link2 size={15} /> Nyambungnya ke mana
          </h3>
          <div className="mt-3 space-y-2">
            {node.connects.map((c) => {
              const target = nodeById(c.to);
              if (!target) return null;
              return (
                <button
                  key={c.to + c.label}
                  type="button"
                  onClick={() => onJump(c.to)}
                  className="flex w-full items-center gap-3 rounded-xl border border-[#262626] bg-[#111111] p-2.5 text-left transition hover:border-white/40"
                >
                  <img src={IMG[target.poster]} alt="" className="h-14 w-10 shrink-0 rounded object-cover" loading="lazy" />
                  <span className="min-w-0">
                    <span className="font-display block truncate text-sm font-bold">{target.title}</span>
                    <span className="block text-xs leading-snug text-[var(--dim)]">{c.label}</span>
                  </span>
                  <ChevronRight size={16} className="ml-auto shrink-0 text-[var(--dim)]" />
                </button>
              );
            })}
          </div>
        </section>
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
    <div className="absolute inset-0 z-40 flex items-center justify-center bg-[#000000b3] p-3 backdrop-blur-sm" role="dialog" aria-modal="true" aria-label="Kuis cek paham">
      <section className="rise-in w-[min(34rem,100%)] rounded-xl border border-[var(--border)] bg-[#0a0a0a] p-6 shadow-2xl">
        <div className="flex items-start justify-between gap-3">
          <p className="font-display flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[var(--accent)]">
            <Brain size={15} /> Kuis cek paham
            {best !== null && <span className="normal-case tracking-normal text-[var(--dim)]">· skor terbaik {best}/{QUIZ.length}</span>}
          </p>
          <button type="button" aria-label="Tutup kuis" onClick={onClose} className="text-[var(--dim)] transition hover:text-[var(--text)]">
            <X size={20} />
          </button>
        </div>

        {done ? (
          <div className="py-6 text-center">
            <Trophy size={44} className="mx-auto text-[var(--accent)]" />
            <h2 className="font-display mt-3 text-3xl font-black">
              {score}/{QUIZ.length}
            </h2>
            <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-[var(--dim)]">
              {score >= 7
                ? "Udah kebayang gambar besarnya. Sabtu tinggal nonton dengan tenang, Ruby."
                : score >= 5
                  ? "Hampir nyambung semua. Buka lagi node yang tadi salah, terutama benang Doom."
                  : "Belum kebayang, tidak apa-apa. Jalan lagi recap terpandunya pelan-pelan, lalu coba kuisnya lagi."}
            </p>
            <div className="mt-5 flex justify-center gap-2">
              <button
                type="button"
                onClick={restart}
                className="font-display rounded-full border border-[var(--border)] px-4 py-2 text-sm font-bold transition hover:border-white/40"
              >
                Ulangi kuis
              </button>
              <button
                type="button"
                onClick={onClose}
                className="font-display rounded-full bg-[var(--accent)] px-4 py-2 text-sm font-bold text-[var(--on-accent)] transition hover:brightness-110"
              >
                Balik ke peta
              </button>
            </div>
          </div>
        ) : (
          <>
            <p className="mt-3 text-xs font-semibold text-[var(--dim)]">
              Soal {idx + 1} dari {QUIZ.length} · skor sementara {score}
            </p>
            <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-[#262626]">
              <div className="h-full rounded-full bg-[var(--accent)] transition-all" style={{ width: `${((idx + 1) / QUIZ.length) * 100}%` }} />
            </div>
            <h2 className="font-display mt-4 text-lg font-bold leading-snug">{q.q}</h2>
            <div className="mt-4 space-y-2">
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
                    className="w-full rounded-xl border px-4 py-3 text-left text-sm leading-relaxed transition"
                    style={{
                      borderColor: revealed && isAnswer ? "#8fbc9f" : revealed && isPicked ? "#c2848e" : "#333333",
                      background: revealed && isAnswer ? "#8fbc9f1f" : revealed && isPicked ? "#c2848e1f" : "#111111",
                    }}
                  >
                    <span className="font-display mr-2 font-black text-[var(--accent)]">{String.fromCharCode(65 + i)}.</span>
                    {opt}
                    {revealed && isAnswer && <Check size={15} className="ml-2 inline text-[#8fbc9f]" />}
                  </button>
                );
              })}
            </div>
            {picked !== null && (
              <div className="rise-in mt-4">
                <p className="rounded-xl bg-[#171717] px-4 py-3 text-sm leading-relaxed text-[#d4d4d4]">
                  <strong className={picked === q.answer ? "text-[#8fbc9f]" : "text-[#d3a3ab]"}>
                    {picked === q.answer ? "Bener. " : "Belum tepat. "}
                  </strong>
                  {q.explain}
                </p>
                <button
                  type="button"
                  onClick={next}
                  className="font-display mt-3 flex items-center gap-1 rounded-full bg-[var(--accent)] px-4 py-2 text-sm font-bold text-[var(--on-accent)] transition hover:brightness-110"
                >
                  {idx + 1 >= QUIZ.length ? "Lihat skor" : "Soal berikutnya"} <ChevronRight size={16} />
                </button>
              </div>
            )}
          </>
        )}
      </section>
    </div>
  );
}
