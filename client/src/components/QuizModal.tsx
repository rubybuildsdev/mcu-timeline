import { useMemo, useState } from "react";
import { Brain, Compass, Play, Trophy, X } from "lucide-react";
import { QUIZ, THREADS, nodeById, type ThreadId } from "../data";
import { LiquidGlass } from "./ui/apple-tahoe-liquid-glass-button";
import { BottomSheetHandle } from "./BottomSheetHandle";

export function QuizModal({
  best,
  onClose,
  onFinish,
  onInspectNode,
  onOpenThreadRecap,
}: {
  best: number | null;
  onClose: () => void;
  onFinish: (score: number, total: number) => void;
  onInspectNode: (id: string) => void;
  onOpenThreadRecap: (thread: ThreadId) => void;
}) {
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [results, setResults] = useState<{ thread: ThreadId; correct: boolean }[]>([]);
  const [done, setDone] = useState(false);
  const q = QUIZ[idx]!;
  const relatedNode = nodeById(q.nodeId);

  const pick = (i: number) => {
    if (picked !== null) return;
    setPicked(i);
    const correct = i === q.answer;
    if (correct) setScore((s) => s + 1);
    setResults((prev) => [...prev, { thread: q.thread, correct }]);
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
    setResults([]);
    setDone(false);
  };

  const diagnosis = useMemo(() => {
    const stats = THREADS.map((t) => {
      const items = results.filter((r) => r.thread === t.id);
      const correct = items.filter((r) => r.correct).length;
      const total = items.length;
      return {
        thread: t,
        correct,
        total,
        ratio: total > 0 ? correct / total : 1,
      };
    });
    const weakest = [...stats]
      .filter((s) => s.total > 0 && s.correct < s.total)
      .sort((a, b) => a.ratio - b.ratio)[0];
    return { stats, weakest };
  }, [results]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/25 md:items-center md:p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Kuis cek paham"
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
        className="rise-in scroll-thin flex max-h-[88dvh] w-full flex-col overflow-hidden rounded-b-none rounded-t-3xl md:max-w-[32rem] md:rounded-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <BottomSheetHandle onClose={onClose} label="Geser ke bawah untuk menutup kuis" />
        <div className="flex shrink-0 items-start justify-between gap-3 px-5 pt-4 md:px-6 md:pt-5">
          <p className="font-display flex flex-wrap items-center gap-1.5 text-xs font-bold uppercase tracking-[0.16em] text-[var(--accent)]">
            <Brain size={15} aria-hidden="true" /> Kuis cek paham
            {best !== null && (
              <span className="normal-case tracking-normal text-[var(--dim)]">
                · terbaik {best}/{QUIZ.length}
              </span>
            )}
          </p>
          <button
            type="button"
            aria-label="Tutup kuis"
            onClick={onClose}
            className="flex h-9 w-9 items-center justify-center rounded-full text-[var(--dim)] transition hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        <div className="scroll-thin min-h-0 flex-1 overflow-y-auto px-5 pb-safe pt-2 md:px-6 md:pb-6">
          {done ? (
            <div className="py-3 text-center">
              <Trophy size={38} className="mx-auto text-[var(--accent)]" aria-hidden="true" />
              <h2 className="font-display mt-2.5 text-3xl font-black tabular-nums">
                {score}/{QUIZ.length}
              </h2>
              <p className="mx-auto mt-1.5 max-w-sm text-[13px] leading-relaxed text-[var(--dim)]">
                {score >= 7
                  ? "Gambar besarnya sudah nyambung semua. Siap menonton Doomsday dengan tenang."
                  : score >= 5
                    ? "Hampir nyambung semua. Cek benang yang masih kurang di bawah biar makin mantap."
                    : "Santai, ikuti recap benang yang perlu diulang lalu coba lagi."}
              </p>

              <div className="mt-4 space-y-1.5 rounded-2xl border border-white/[0.08] bg-white/[0.03] p-3 text-left">
                <p className="font-display text-[10px] font-extrabold uppercase tracking-[0.16em] text-[var(--dim)]">
                  Diagnosa per benang cerita
                </p>
                {diagnosis.stats.map((s) => (
                  <div key={s.thread.id} className="flex items-center justify-between gap-2 text-xs">
                    <span className="flex min-w-0 items-center gap-2">
                      <span className="h-2 w-2 shrink-0 rounded-full" style={{ background: s.thread.color }} />
                      <span className="truncate font-semibold text-white/90">{s.thread.name}</span>
                    </span>
                    <span
                      className={`font-display shrink-0 font-bold tabular-nums ${
                        s.correct === s.total ? "text-[var(--ok)]" : "text-[var(--gold)]"
                      }`}
                    >
                      {s.correct}/{s.total}
                    </span>
                  </div>
                ))}
              </div>

              {diagnosis.weakest && (
                <button
                  type="button"
                  onClick={() => onOpenThreadRecap(diagnosis.weakest!.thread.id)}
                  className="font-display mt-3 flex min-h-10 w-full items-center justify-center gap-2 rounded-xl border border-[var(--gold)]/35 bg-[var(--gold)]/10 px-4 py-2 text-xs font-bold text-[var(--gold-soft)] transition hover:bg-[var(--gold)]/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--gold)]"
                >
                  <Play size={13} aria-hidden="true" />
                  Ulang Recap: {diagnosis.weakest.thread.name}
                </button>
              )}

              <div className="mt-4 flex justify-center gap-2">
                <button
                  type="button"
                  onClick={restart}
                  className="font-display min-h-10 flex-1 rounded-full border border-white/15 px-4 py-2 text-xs font-semibold transition hover:border-white/35 hover:bg-white/[0.06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                >
                  Ulangi kuis
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="font-display min-h-10 flex-1 rounded-full bg-[var(--accent)] px-4 py-2 text-xs font-bold text-[var(--on-accent)] transition hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  Balik ke peta
                </button>
              </div>
            </div>
          ) : (
            <div className="pb-4">
              <p className="mt-1 text-xs font-medium text-[var(--dim)]">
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
                  let cls =
                    "border-white/15 bg-white/[0.03] text-white/90 hover:border-white/35 hover:bg-white/[0.07]";
                  if (picked !== null) {
                    if (isAnswer) cls = "border-[var(--ok)] bg-[var(--ok)]/20 text-white";
                    else if (isPicked) cls = "border-[var(--danger)] bg-[var(--danger)]/15 text-white/85";
                    else cls = "border-white/[0.07] bg-white/[0.02] text-white/45";
                  }
                  return (
                    <button
                      key={opt}
                      type="button"
                      disabled={picked !== null}
                      onClick={() => pick(i)}
                      className={`flex min-h-11 w-full items-center rounded-xl border px-3.5 py-2.5 text-left text-[13px] leading-snug transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] ${cls}`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>

              {picked !== null && (
                <div className="mt-4 rounded-xl border border-white/10 bg-white/[0.04] p-3.5">
                  <p className="text-[12.5px] leading-relaxed text-white/85">{q.explain}</p>
                  <div className="mt-3 flex flex-wrap items-center gap-2">
                    {relatedNode && (
                      <button
                        type="button"
                        onClick={() => onInspectNode(relatedNode.id)}
                        className="font-display inline-flex min-h-9 items-center gap-1.5 rounded-full border border-white/20 px-3 py-1.5 text-[11.5px] font-semibold text-white/90 transition hover:border-white/40 hover:bg-white/[0.08] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                      >
                        <Compass size={13} aria-hidden="true" />
                        Lihat {relatedNode.title} di 3D
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={next}
                      className="font-display ml-auto min-h-9 rounded-full bg-[var(--accent)] px-4 py-1.5 text-xs font-bold text-[var(--on-accent)] transition hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                    >
                      {idx + 1 >= QUIZ.length ? "Lihat skor" : "Soal berikutnya"}
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </LiquidGlass>
    </div>
  );
}
