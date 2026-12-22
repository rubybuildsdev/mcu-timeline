import { useState } from "react";
import {
  AlertTriangle,
  BookOpen,
  Calendar,
  Check,
  ChevronLeft,
  ChevronRight,
  Clapperboard,
  Eye,
  EyeOff,
  Link2,
  Sparkles,
  Star,
  Users,
  X,
} from "lucide-react";
import {
  CHARACTERS,
  PRIORITY_EXPLAIN,
  PRIORITY_LABEL,
  canonOf,
  metaOf,
  nodeById,
  priorityOf,
  threadById,
} from "../data";
import { IMG } from "../assets/index";
import { LiquidGlass } from "./ui/apple-tahoe-liquid-glass-button";
import { LiquidGlassTabBar } from "./ui/liquid-glass-tab-bar";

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
  firstclass: "Pangkal live-action branch Fox: Xavier dan Magneto muda berpisah, lalu cabang mutan mengalir ke kanan sebagai semesta terpisah.",
  origins: "Di branch Fox sebelum X-Men (2000): Logan mendapat adamantium dan kehilangan ingatannya.",
  thewolverine: "Di branch Fox setelah The Last Stand: Logan di Jepang sebelum timeline lama diubah lewat Days of Future Past.",
  apocalypse: "Di branch Fox setelah reset Days of Future Past: X-Men muda melawan mutan pertama di timeline baru.",
  darkphoenix: "Di branch Fox setelah Apocalypse: Jean menyerap Phoenix Force dan saga utama X-Men Fox berakhir.",
  newmutants: "Di branch Fox era Wade: lima remaja mutan melawan Essex Corporation sebelum masa depan kelam Logan.",
  x2: "Branch Fox mengalir terbuka ke kanan sebagai semesta terpisah dari Sacred Timeline.",
  x3: "Timeline Fox lama sebelum diubah lewat Days of Future Past.",
  dofp: "Titik reset timeline Fox. Branch-nya menyentuh red line incursion di bagian atas karena penyimpangannya besar dari Sacred Timeline.",
  deadpool1: "Wade Wilson berasal dari branch Fox yang sama, terpisah dari Sacred Timeline.",
  deadpool2: "Wade mengubah masa lalu dengan mesin waktu Cable, mengacak branch Fox sebelum TVA menangkapnya.",
  logan: "Masa depan branch Fox tempat Wolverine asli gugur. Kematian anchor being ini membuat semestanya mulai membusuk.",
  xmen2000:
    "Branch Fox (Bumi-10005) adalah semesta terpisah yang mengalir sejajar di atas Sacred Timeline dan menyentuh red line incursion. Jembatan emas di kanan menandai titik crossover ke semesta Avengers.",
  xmen97:
    "Animasi X-Men '97 ditempatkan di pangkal branch mutan bagian atas karena sama-sama berdiri di dunia mutan terpisah dari Sacred Timeline.",
  ff: "Branch Fantastic Four (Bumi-828) bercabang di bagian bawah dan terus mengalir ke kanan menyentuh red line incursion. Jembatan emas di ujung kanan menandai kedatangan kapal mereka dan ancaman tabrakan menuju Doomsday.",
  whatif:
    "Ranting kecil yang muncul dari poster ini mewakili cabang-cabang episode What If...?. Setiap pilihan berbeda melahirkan semesta alternatif sendiri yang diamati Watcher dari luar waktu.",
  zombies:
    "Branch Zombies bercabang keluar dari era Infinity War dan mengalir terus ke kanan sebagai semesta alternatif gelap, tidak menyatu kembali ke Sacred Timeline.",
  spiderman1: "Branch Spider-Man Tobey mengalir terpisah di atas Sacred Timeline sebagai semesta sendiri.",
  spiderman2: "Branch Spider-Man Tobey tetap terpisah dari MCU sampai mantra Doctor Strange menarik Peter ke No Way Home.",
  spiderman3: "Akhir trilogi Tobey. Jembatan emas tipis di titik No Way Home menandai penyeberangannya ke MCU.",
  yfnspidey:
    "Branch Friendly Neighborhood bercabang dari era Homecoming dan mengalir terbuka ke kanan sebagai semesta animasi mandiri dengan mentor Norman Osborn.",
  dpw: "Jembatan emas tipis dari branch Fox turun ke titik ini untuk menandai penyeberangan resmi Wade dan Wolverine ke semesta utama tanpa melebur kedua timeline menjadi satu.",
  xmentas: "Di branch TV & animasi bagian atas: semesta terpisah dari Sacred Timeline, ditaruh sejajar supaya tidak mengganggu jalur utama.",
  legion: "Di branch TV & animasi bagian atas: semesta terpisah dari Sacred Timeline, ditaruh sejajar supaya tidak mengganggu jalur utama.",
  gifted: "Di branch TV & animasi bagian atas: semesta terpisah dari Sacred Timeline, ditaruh sejajar supaya tidak mengganggu jalur utama.",
  xmenevolution: "Di branch TV & animasi bagian atas: semesta terpisah dari Sacred Timeline, ditaruh sejajar supaya tidak mengganggu jalur utama.",
  wolverinexmen: "Di branch TV & animasi bagian atas: semesta terpisah dari Sacred Timeline, ditaruh sejajar supaya tidak mengganggu jalur utama.",
  animewolverine: "Di branch TV & animasi bagian atas: semesta terpisah dari Sacred Timeline, ditaruh sejajar supaya tidak mengganggu jalur utama.",
  animexmen: "Di branch TV & animasi bagian atas: semesta terpisah dari Sacred Timeline, ditaruh sejajar supaya tidak mengganggu jalur utama.",
  avengersemh: "Di branch TV & animasi bagian atas: semesta terpisah dari Sacred Timeline, ditaruh sejajar supaya tidak mengganggu jalur utama.",
  avengersassemble: "Di branch TV & animasi bagian atas: semesta terpisah dari Sacred Timeline, ditaruh sejajar supaya tidak mengganggu jalur utama.",
  modok: "Di branch TV & animasi bagian atas: semesta terpisah dari Sacred Timeline, ditaruh sejajar supaya tidak mengganggu jalur utama.",
  hitmonkey: "Di branch TV & animasi bagian atas: semesta terpisah dari Sacred Timeline, ditaruh sejajar supaya tidak mengganggu jalur utama.",
  howardduck: "Di branch legacy bagian atas: film Marvel pra-MCU/semesta lain, terpisah dari Sacred Timeline.",
  punisher1989: "Di branch legacy bagian atas: film Marvel pra-MCU/semesta lain, terpisah dari Sacred Timeline.",
  generationx: "Di branch legacy bagian atas: film Marvel pra-MCU/semesta lain, terpisah dari Sacred Timeline.",
  blade1: "Di branch legacy bagian atas: film Marvel pra-MCU/semesta lain, terpisah dari Sacred Timeline.",
  blade2: "Di branch legacy bagian atas: film Marvel pra-MCU/semesta lain, terpisah dari Sacred Timeline.",
  blade3: "Di branch legacy bagian atas: film Marvel pra-MCU/semesta lain, terpisah dari Sacred Timeline.",
  daredevil2003: "Di branch legacy bagian atas: film Marvel pra-MCU/semesta lain, terpisah dari Sacred Timeline.",
  elektra2005: "Di branch legacy bagian atas: film Marvel pra-MCU/semesta lain, terpisah dari Sacred Timeline.",
  hulk2003: "Di branch legacy bagian atas: film Marvel pra-MCU/semesta lain, terpisah dari Sacred Timeline.",
  punisher2004: "Di branch legacy bagian atas: film Marvel pra-MCU/semesta lain, terpisah dari Sacred Timeline.",
  punisherwarzone: "Di branch legacy bagian atas: film Marvel pra-MCU/semesta lain, terpisah dari Sacred Timeline.",
  manthing: "Di branch legacy bagian atas: film Marvel pra-MCU/semesta lain, terpisah dari Sacred Timeline.",
  ff2005: "Di branch legacy bagian atas: film Marvel pra-MCU/semesta lain, terpisah dari Sacred Timeline.",
  ff2007: "Di branch legacy bagian atas: film Marvel pra-MCU/semesta lain, terpisah dari Sacred Timeline.",
  ff2015: "Di branch legacy bagian atas: film Marvel pra-MCU/semesta lain, terpisah dari Sacred Timeline.",
  ghostrider1: "Di branch legacy bagian atas: film Marvel pra-MCU/semesta lain, terpisah dari Sacred Timeline.",
  ghostrider2: "Di branch legacy bagian atas: film Marvel pra-MCU/semesta lain, terpisah dari Sacred Timeline.",
  venom1: "Di branch Sony bagian bawah: semesta Spider-Man Sony/Spider-Verse, terpisah dari Sacred Timeline kecuali crossover Venom.",
  intospiderverse: "Di branch Sony bagian bawah: semesta Spider-Man Sony/Spider-Verse, terpisah dari Sacred Timeline kecuali crossover Venom.",
  venom2: "Di branch Sony bagian bawah: semesta Spider-Man Sony/Spider-Verse, terpisah dari Sacred Timeline kecuali crossover Venom.",
  morbius: "Di branch Sony bagian bawah: semesta Spider-Man Sony/Spider-Verse, terpisah dari Sacred Timeline kecuali crossover Venom.",
  acrossspiderverse: "Di branch Sony bagian bawah: semesta Spider-Man Sony/Spider-Verse, terpisah dari Sacred Timeline kecuali crossover Venom.",
  madameweb: "Di branch Sony bagian bawah: semesta Spider-Man Sony/Spider-Verse, terpisah dari Sacred Timeline kecuali crossover Venom.",
  venom3: "Di branch Sony bagian bawah: semesta Spider-Man Sony/Spider-Verse, terpisah dari Sacred Timeline kecuali crossover Venom.",
  kraven: "Di branch Sony bagian bawah: semesta Spider-Man Sony/Spider-Verse, terpisah dari Sacred Timeline kecuali crossover Venom.",
  spidernoir: "Di branch Sony bagian bawah: semesta Spider-Man Sony/Spider-Verse, terpisah dari Sacred Timeline kecuali crossover Venom.",
  tasm1: "Di branch Andrew bagian bawah: semesta Peter versi Andrew Garfield, menyeberang ke MCU di No Way Home.",
  tasm2: "Di branch Andrew bagian bawah: akhir kisah Peter Andrew sebelum No Way Home.",
  oneshots: "Cabang kecil dekat era Phase 1: delapan film pendek kanon MCU yang rentangnya menyebar 1946–2018.",
  doomsday:
    "Dua jembatan incursion berwarna emas menghubungkan branch Fox di atas dan Fantastic Four di bawah tepat ke titik ini: pertemuan tiga Bumi yang menjadi panggung Avengers: Doomsday.",
};

type PanelTab = "cerita" | "karakter" | "koneksi";

export function NodePanel({
  nodeId,
  isWatched,
  hideSpoiler,
  hasPrev,
  hasNext,
  onPrev,
  onNext,
  onToggleWatched,
  onClose,
  onJump,
  onOpenComingSoon,
}: {
  nodeId: string;
  isWatched: boolean;
  hideSpoiler: boolean;
  hasPrev: boolean;
  hasNext: boolean;
  onPrev: () => void;
  onNext: () => void;
  onToggleWatched: () => void;
  onClose: () => void;
  onJump: (id: string) => void;
  onOpenComingSoon: () => void;
}) {
  const node = nodeById(nodeId)!;
  const thread = threadById(node.thread);
  const canon = canonOf(node.id);
  const meta = metaOf(node.id);
  const priority = priorityOf(node.id);
  const [tab, setTab] = useState<PanelTab>("cerita");
  const [openChar, setOpenChar] = useState<string | null>(null);
  const [spoilerRevealed, setSpoilerRevealed] = useState(false);
  const [confirmSpoiler, setConfirmSpoiler] = useState(false);

  const isBlurred = hideSpoiler && !spoilerRevealed;
  const accent = node.kind === "doomsday" ? "var(--gold)" : isWatched ? "var(--ok)" : thread.color;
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
            <div className="flex items-start justify-between gap-1.5">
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
              <div className="flex shrink-0 items-center gap-0.5">
                <button
                  type="button"
                  disabled={!hasPrev}
                  aria-label="Poster sebelumnya"
                  title="Poster sebelumnya (Panah Kiri)"
                  onClick={onPrev}
                  className="flex h-8 w-8 items-center justify-center rounded-full text-[var(--dim)] transition hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] disabled:opacity-25"
                >
                  <ChevronLeft size={16} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  disabled={!hasNext}
                  aria-label="Poster berikutnya"
                  title="Poster berikutnya (Panah Kanan)"
                  onClick={onNext}
                  className="flex h-8 w-8 items-center justify-center rounded-full text-[var(--dim)] transition hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] disabled:opacity-25"
                >
                  <ChevronRight size={16} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  aria-label="Tutup panel detail"
                  onClick={onClose}
                  className="flex h-9 w-9 items-center justify-center rounded-full text-[var(--dim)] transition hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                >
                  <X size={18} aria-hidden="true" />
                </button>
              </div>
            </div>
            <h2 className="font-display mt-1 text-[1.06rem] font-extrabold leading-tight tracking-tight sm:mt-1.5 sm:text-[1.2rem]">
              {node.title}
            </h2>
            <div className="mt-0.5 flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-[11px] font-semibold text-white/80 sm:mt-1 sm:gap-x-2 sm:text-[11.5px]">
              <span style={{ color: accent }}>
                {node.kind === "doomsday" ? node.year : `Timeline: ${node.year}`}
              </span>
              <span className="text-white/35">·</span>
              <span>
                {mediaLabel} {meta.releaseYear}
              </span>
              <span className="text-white/35">·</span>
              <span className="inline-flex items-center gap-0.5 text-[var(--gold)]">
                <Star size={11} className="fill-[var(--gold)] text-[var(--gold)]" aria-hidden="true" />
                {meta.imdb !== null ? meta.imdb.toFixed(1) : "TBA"}
              </span>
            </div>
            <div className="mt-1.5 flex flex-wrap items-center gap-1.5 sm:mt-2">
              <button
                type="button"
                aria-pressed={isWatched}
                onClick={onToggleWatched}
                className={`font-display inline-flex min-h-8 items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-bold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] ${
                  isWatched
                    ? "border-[var(--ok)] bg-[var(--ok)]/20 text-[var(--ok)] hover:bg-[var(--ok)]/30"
                    : "border-white/20 bg-white/[0.05] text-white/90 hover:border-white/40 hover:bg-white/[0.1]"
                }`}
              >
                <Check size={12} strokeWidth={3} aria-hidden="true" />
                {isWatched ? "Sudah ditonton" : "Tandai sudah ditonton"}
              </button>
              {meta.fastTrack && (
                <span className="rounded-full bg-[var(--gold)]/15 px-2 py-0.5 text-[9.5px] font-bold text-[var(--gold-soft)] sm:text-[10px]">
                  Fast Track
                </span>
              )}
              <span className="rounded-full bg-white/10 px-2 py-0.5 text-[9.5px] font-semibold text-white/70 sm:text-[10px]">
                {PRIORITY_LABEL[priority]}
              </span>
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
                className="font-display inline-flex min-h-8 items-center gap-1.5 rounded-full border border-white/20 bg-[#0b0f1c]/90 px-3 py-1 text-[11px] font-bold text-white transition hover:border-white/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
              >
                <Eye size={12} aria-hidden="true" /> Intip spoiler judul ini
              </button>
            </div>
          )}
        </div>

        <div className="mt-2 sm:mt-3">
          <LiquidGlassTabBar
            ariaLabel="Bagian detail poster"
            appearance="dark"
            size="xs"
            layout="inline"
            fullWidth
            nested
            value={tab}
            onChange={(id) => setTab(id as PanelTab)}
            items={[
              { id: "cerita", label: "Cerita & Ending" },
              { id: "karakter", label: `Karakter (${charAndTermsCount})` },
              { id: "koneksi", label: `Koneksi (${node.connects.length})` },
            ]}
          />
        </div>
      </div>

      <div className="scroll-thin min-h-0 flex-1 overflow-y-auto p-4 pb-safe">
        {tab === "cerita" && (
          <div className="space-y-4">
            <div className="relative space-y-4">
              <div className={`space-y-4 transition ${isBlurred ? "pointer-events-none select-none blur-md" : ""}`}>
                <section aria-label="Isi film">
                  <h3 className="font-display flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-[0.14em] text-[var(--accent)]">
                    <Clapperboard size={14} aria-hidden="true" /> Ringkasan cerita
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
                    <Sparkles size={14} aria-hidden="true" />{" "}
                    {node.kind === "doomsday" ? "Modal penting ke bioskop" : "Ending & kenapa penting"}
                  </h3>
                  <p className="mt-1.5 text-[13.5px] leading-[1.7] text-white/95">{node.ending}</p>
                </section>
              </div>

              {isBlurred && (
                <div className="absolute inset-0 flex flex-col items-center justify-center rounded-xl bg-black/45 p-5 text-center backdrop-blur-[2px]">
                  <EyeOff size={24} className="text-[var(--accent)]" aria-hidden="true" />
                  <p className="font-display mt-2 text-sm font-bold text-white">Mode Hide Spoiler aktif</p>
                  <p className="mt-1 max-w-[18rem] text-xs leading-relaxed text-[var(--dim)]">
                    Ringkasan cerita dan ending disembunyikan agar tontonanmu tetap aman.
                  </p>
                  <button
                    type="button"
                    onClick={() => setConfirmSpoiler(true)}
                    className="font-display mt-3 inline-flex min-h-9 items-center gap-1.5 rounded-full bg-[var(--accent)] px-4 py-1.5 text-xs font-bold text-[var(--on-accent)] transition hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  >
                    <Eye size={13} aria-hidden="true" /> Intip spoiler judul ini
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
                <Users size={14} aria-hidden="true" /> Tokoh kunci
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
                            <span className="ml-1.5 rounded-full bg-[var(--gold)]/15 px-1.5 py-0.5 text-[9.5px] font-bold text-[var(--gold-soft)]">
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
                          className="mt-1 min-h-7 text-[11.5px] font-semibold text-[var(--accent)] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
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
                  <BookOpen size={14} aria-hidden="true" /> Istilah penting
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
              <p className="mt-2 border-t border-white/[0.07] pt-2 text-[12.5px] leading-relaxed text-white/80">
                <strong className="text-white/90">
                  Prioritas nonton · {PRIORITY_LABEL[priority]}.
                </strong>{" "}
                {PRIORITY_EXPLAIN[priority]}
              </p>
            </section>

            {LOGIC_NOTE[node.id] && (
              <section
                aria-label="Logika benang di peta"
                className="rounded-xl border border-white/[0.08] bg-white/[0.03] px-3.5 py-3"
              >
                <h3 className="font-display text-[11px] font-extrabold uppercase tracking-[0.14em] text-[var(--accent)]">
                  Posisi benang di peta 3D
                </h3>
                <p className="mt-1.5 text-[12.5px] leading-relaxed text-white/80">{LOGIC_NOTE[node.id]}</p>
              </section>
            )}

            {node.kind === "doomsday" && (
              <button
                type="button"
                onClick={onOpenComingSoon}
                className="flex w-full items-center gap-3 rounded-xl border border-[var(--gold)]/35 bg-[var(--gold)]/10 p-3 text-left transition hover:bg-[var(--gold)]/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--gold)]"
              >
                <Calendar size={18} className="shrink-0 text-[var(--gold)]" aria-hidden="true" />
                <span className="min-w-0 flex-1">
                  <span className="font-display block text-[13px] font-bold text-[var(--gold-soft)]">
                    Lanjut ke Avengers: Secret Wars (2027)
                  </span>
                  <span className="block text-[11px] text-white/75">
                    Lihat jadwal resmi 2027 &amp; Phase 7 (2028)
                  </span>
                </span>
                <ChevronRight size={15} className="shrink-0 text-[var(--gold)]" aria-hidden="true" />
              </button>
            )}

            {node.connects.length > 0 && (
              <section aria-label="Nyambung ke mana">
                <h3 className="font-display flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-[0.14em] text-[var(--accent)]">
                  <Link2 size={14} aria-hidden="true" /> Terhubung ke
                </h3>
                <div className="mt-2.5 space-y-2">
                  {node.connects.map((c) => {
                    const target = nodeById(c.to);
                    if (!target) return null;
                    return (
                      <button
                        key={c.to + c.label}
                        type="button"
                        onClick={() => onJump(target.id)}
                        className="flex w-full items-center gap-3 rounded-xl border border-white/[0.08] bg-white/[0.03] p-2.5 text-left transition hover:border-white/25 hover:bg-white/[0.07] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                      >
                        <img
                          src={IMG[target.poster]}
                          alt={`Poster ${target.title}`}
                          className="h-12 w-9 shrink-0 rounded-md object-cover"
                          loading="lazy"
                        />
                        <span className="min-w-0 flex-1">
                          <span className="font-display block truncate text-[13px] font-bold text-white">
                            {target.title}
                          </span>
                          <span className="block text-[11.5px] leading-snug text-[var(--dim)]">{c.label}</span>
                        </span>
                        <ChevronRight size={15} className="shrink-0 text-[var(--dim)]" aria-hidden="true" />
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
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/25 p-4"
          onClick={() => setConfirmSpoiler(false)}
        >
          <LiquidGlass
            appearance="dark"
            material="regular"
            refraction={48}
            bezel={40}
            blur={0.6}
            dispersion={0.4}
            className="rise-in w-full max-w-sm rounded-2xl p-5 text-center"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-[var(--gold)]/15 text-[var(--gold)]">
              <AlertTriangle size={22} aria-hidden="true" />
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
                className="font-display min-h-10 flex-1 rounded-full border border-white/20 px-4 py-2 text-xs font-semibold text-white/85 transition hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={() => {
                  setSpoilerRevealed(true);
                  setConfirmSpoiler(false);
                }}
                className="font-display min-h-10 flex-1 rounded-full bg-[var(--gold)] px-4 py-2 text-xs font-bold text-[var(--gold-ink)] transition hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                Ya, buka spoiler
              </button>
            </div>
          </LiquidGlass>
        </div>
      )}
    </div>
  );
}
