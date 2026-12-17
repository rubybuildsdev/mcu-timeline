// Stub lokal @hatch/space-sdk/client (bukan SDK resmi Muse).
// Di dalam Muse, createActionClient mengirim POST ./actions ke server
// artifact. Di lokal tidak ada server itu, jadi stub ini menjalankan
// logika progres yang sama persis dengan server/src/actions.ts, tapi
// disimpan di localStorage browser.
import { QueryClient } from "@tanstack/react-query";

export const spaceQueryClient = new QueryClient();

const STORAGE_KEY = "ruang-3d-recap-doomsday-progress";
const EMPTY = { visited: [], tourStep: 0, tourDone: false, quizBest: null, quizTotal: null };

function load() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...EMPTY, visited: [] };
    const parsed = JSON.parse(raw);
    return {
      visited: Array.isArray(parsed.visited) ? parsed.visited.filter((v) => typeof v === "string") : [],
      tourStep: typeof parsed.tourStep === "number" ? parsed.tourStep : 0,
      tourDone: parsed.tourDone === true,
      quizBest: typeof parsed.quizBest === "number" ? parsed.quizBest : null,
      quizTotal: typeof parsed.quizTotal === "number" ? parsed.quizTotal : null,
    };
  } catch {
    return { ...EMPTY, visited: [] };
  }
}

function store(next) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // localStorage penuh/diblokir: progres tetap jalan selama sesi ini saja.
  }
  return next;
}

const localActions = {
  async getProgress() {
    return load();
  },
  async markVisited({ nodeId }) {
    const current = load();
    if (!current.visited.includes(nodeId)) current.visited.push(nodeId);
    return store(current);
  },
  async saveTour({ step, done }) {
    const current = load();
    current.tourStep = step;
    current.tourDone = done;
    return store(current);
  },
  async saveQuiz({ score, total }) {
    const current = load();
    if (current.quizBest === null || score > current.quizBest) {
      current.quizBest = score;
      current.quizTotal = total;
    }
    return store(current);
  },
  async resetProgress() {
    return store({ ...EMPTY, visited: [] });
  },
};

export function createActionClient() {
  return new Proxy(
    {},
    {
      get(_target, prop) {
        const fn = localActions[prop];
        if (!fn) {
          return async () => {
            throw new Error(`Action "${String(prop)}" tidak ada di stub lokal.`);
          };
        }
        return fn;
      },
    },
  );
}
