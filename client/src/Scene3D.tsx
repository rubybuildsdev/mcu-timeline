import { useEffect, useRef } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { CHARACTERS, NODES, canonOf, type RecapNode, type ThreadId } from "./data";
import { IMG } from "./assets/index";

interface Props {
  selectedId: string | null;
  visited: Set<string>;
  activeThread: ThreadId | null;
  focus: { id: string | null; nonce: number };
  onSelect: (id: string) => void;
}

// Logika timeline persis aturan serial Loki:
// - SATU timeline utama (Sacred Timeline) berisi semua kejadian MCU urut
//   KRONOLOGIS waktu cerita (bukan urutan rilis; acuan
//   roadtodoomsday.com/timeline), dari Captain America: The First Avenger
//   (1943–45) paling kiri sampai Doomsday di ujung kanan. Poster film MCU
//   bergantian di atas dan di bawah garis utama supaya lega, tanpa titik
//   node di garisnya — posisi film ditandai poster yang menyatu ke aliran.
// - Kejadian di waktu yang sama di semesta yang sama BUKAN branch
//   (keputusan 1A): posternya ditumpuk vertikal berlapis di titik waktu
//   yang sama di garis utama, label tahun sama, bertanda "kejadian
//   barengan" — Iron Man 2/Incredible Hulk/Thor (~2011, minggu yang
//   sama), Civil War/Black Widow (2016), Ant-Man and the Wasp/Infinity
//   War (2018).
// - Film rentang panjang titiknya di kejadian utamanya (2A): Captain
//   America di 1943–45, Eternals di 2023 sesudah Falcon; flashback
//   ribuan tahunnya dijelaskan di panel, bukan digambar memanjang.
// - Loki dan What If...? di luar waktu (3A): cabang khusus melayang di
//   ATAS garis utama, menyambung ke titik Endgame tempat Loki kabur,
//   sewarna dengan semua benang; bedanya dibaca dari badge "Di luar waktu".
// - Branch BUKAN benang cerita dan BUKAN rel sejajar penuh (keputusan
//   1A): branch hanya SEGMENT lengkungan yang menyimpang lalu menyambung
//   kembali ke Sacred Timeline di titik masuknya. Di luar segmen itu
//   hanya ada satu garis utama yang dominan. X-Men mulai dari KIRI
//   sebagai semesta Fox terpisah (2A: X-Men '97, X-Men 2000, sekuel,
//   Deadpool/Logan urut di branch-nya), lalu branch-nya melengkung turun
//   menyambung di Deadpool & Wolverine — bukan ditaruh di kanan seolah
//   sesudah Endgame. Fantastic Four, Spider-Man Tobey/Andrew, Friendly
//   Neighborhood, dan Zombies juga segmen pendek di titik sambungnya.
// - Tiap poster membawa badge status kanon (3A): Kanon MCU, Semesta
//   lain, Di luar waktu, atau Animasi + status semestanya.
// - Empat benang cerita hanya jadi warna bingkai poster dan filter,
//   bukan garis. Garis korelasi hanya muncul saat node diklik.
// - Loki jadi titik pegangan semua branch (grill-me 1A): untaian tipis
//   sewarna mengalir dari poster Loki ke tiap branch (Fox, Tobey,
//   Andrew, Zombies, Friendly Neighborhood, Fantastic Four), seperti
//   akhir serialnya saat Loki duduk memegang semua cabang timeline.
// - Jarak branch dari garis utama = tingkat penyimpangan (2A): garis
//   batas merah tipis (red line) sejajar garis utama di y = +/-21;
//   branch yang menyentuh/melewatinya rawan incursion (Fox di atas,
//   Fantastic Four di bawah yang paling jauh).
// - Sub-branch kecil di titik reset (3A): cabang lama Fox memudar
//   sesudah Days of Future Past mereset timeline-nya, Wade mengubah
//   masa lalunya jadi lengkungan kecil yang menyambung lagi, dan
//   What If...? bercabang kecil-kecil per episode/kelompok.
// - Jarak antar-node proporsional jarak tahun kejadian (4A): awal
//   renggang (1943-1995-2010), akhir rapat (2024-2028), dengan
//   penanda era; jarak minimum dijaga supaya poster tidak bertabrakan.
export const TIMELINE_Y = 0; // garis utama di tengah layar

// Urutan KRONOLOGIS kejadian di timeline utama (waktu cerita MCU, bukan
// rilis), mengikuti roadtodoomsday.com/timeline: Cap 1943–45, Captain
// Marvel 1995, Iron Man ~2010, Iron Man 2/Hulk/Thor ~2011, Avengers 2012,
// Iron Man 3 2012, Thor 2 2013, Winter Soldier/Guardians 1–2/Groot 2014,
// Age of Ultron/Ant-Man 2015, Civil War/Black Widow/Black Panther/
// Homecoming 2016, Doctor Strange 2016–17, Ragnarok 2017, Ant-Man & Wasp/
// Infinity War 2018, Endgame 2018→2023, Loki di luar waktu, WandaVision/
// Falcon/Eternals 2023, Deadpool & Wolverine/Far From Home/Shang-Chi/
// No Way Home/Hawkeye 2024, Echo s.d. Wakanda Forever ~2025, Ironheart/
// Quantumania s.d. Born Again ~2026, Thunderbolts*/Eyes of Wakanda/
// Wonder Man/Punisher ~2027, VisionQuest/Brand New Day ~2028, Doomsday.
const MAIN_ORDER = [
  "cap1", "agentcarter", "captainmarvel", "ironman", "ironman2", "hulk2008", "thor1",
  "avengers1", "ironman3", "thor2", "agentsofshield", "cap2", "gotg1", "gotg2", "groot",
  "daredevil", "jessicajones", "aou", "antman1", "lukecage", "ironfist", "defenders",
  "civilwar", "blackwidow", "blackpanther", "homecoming", "punisher",
  "strange1", "ragnarok", "inhumans", "runaways", "cloakdagger", "antwasp", "infinitywar", "endgame", "loki",
  "wandavision", "falcon", "eternals", "dpw", "farfromhome", "shangchi",
  "nowayhome", "hawkeye", "echo", "moonknight", "strange2", "msmarvel",
  "thor4", "shehulk", "werewolf", "holiday", "wakanda", "ironheart",
  "quantumania", "gotg3", "secretinvasion", "marvels", "agatha", "bnw",
  "bornagain", "thunderbolts", "eyeswakanda", "wonderman", "punisherkill",
  "visionquest", "brandnewday", "doomsday",
];
// Kejadian barengan (1A): anggota kelompok berbagi SATU titik waktu di
// garis utama dan posternya ditumpuk vertikal berlapis di atas/bawah
// titik itu. Bukan branch — mereka semesta dan waktu yang sama, cuma
// tempatnya beda.
export const CONCURRENT_GROUPS: { ids: string[]; label: string }[] = [
  { ids: ["ironman2", "hulk2008", "thor1"], label: "KEJADIAN BARENGAN · ~2011" },
  { ids: ["civilwar", "blackwidow"], label: "KEJADIAN BARENGAN · 2016" },
  { ids: ["antwasp", "infinitywar"], label: "KEJADIAN BARENGAN · 2018" },
];

// Tahun kejadian tiap judul di garis utama (pecahan = urutan di dalam
// tahun yang sama). Posisi X proporsional jarak tahun (4A): skala
// tahun->x dikompresi di awal supaya lompatan 1943-1995-2010 terbaca
// renggang tanpa membuat era 2024-2028 mustahil diklik, lalu jarak
// minimum antar-slot dijaga supaya poster tidak bertabrakan/sumpek.
// Kelompok kejadian barengan berbagi satu slot x; Loki di luar waktu
// menempel di titik Endgame.
const EVENT_YEAR: Record<string, number> = {
  cap1: 1944, agentcarter: 1946.5, captainmarvel: 1995, ironman: 2010, ironman2: 2011,
  hulk2008: 2011, thor1: 2011, avengers1: 2012, ironman3: 2012.6,
  thor2: 2013.4, agentsofshield: 2013.7, cap2: 2014, gotg1: 2014.4, gotg2: 2014.7, groot: 2014.85,
  daredevil: 2014.95, jessicajones: 2015.1, aou: 2015.3, antman1: 2015.6,
  lukecage: 2015.75, ironfist: 2015.85, defenders: 2015.93, civilwar: 2016, blackwidow: 2016,
  blackpanther: 2016.4, homecoming: 2016.7, punisher: 2016.85, strange1: 2017, ragnarok: 2017.5,
  inhumans: 2017.65, runaways: 2017.78, cloakdagger: 2017.9,
  antwasp: 2018, infinitywar: 2018, endgame: 2023, loki: 2023,
  wandavision: 2023.15, falcon: 2023.3, eternals: 2023.45, dpw: 2024,
  farfromhome: 2024.15, shangchi: 2024.3, nowayhome: 2024.45, hawkeye: 2024.6,
  echo: 2025, moonknight: 2025.12, strange2: 2025.24, msmarvel: 2025.36,
  thor4: 2025.48, shehulk: 2025.6, werewolf: 2025.72, holiday: 2025.84,
  wakanda: 2025.96, ironheart: 2026.05, quantumania: 2026.17, gotg3: 2026.29,
  secretinvasion: 2026.41, marvels: 2026.53, agatha: 2026.65, bnw: 2026.77,
  bornagain: 2026.89, thunderbolts: 2027.05, eyeswakanda: 2027.2,
  wonderman: 2027.35, punisherkill: 2027.5, visionquest: 2028,
  brandnewday: 2028.3, doomsday: 2028.75,
};
const YEAR_ANCHORS: [number, number][] = [
  [1944, -168], [1995, -122], [2010, -86], [2012, -68], [2014, -46],
  [2016, -24], [2018, -2], [2023, 30], [2024, 46], [2025, 68],
  [2026, 90], [2027, 110], [2028, 130], [2029, 150],
];
export const yearToX = (year: number): number => {
  const first = YEAR_ANCHORS[0]!;
  const last = YEAR_ANCHORS[YEAR_ANCHORS.length - 1]!;
  if (year <= first[0]) return first[1];
  if (year >= last[0]) return last[1];
  for (let i = 1; i < YEAR_ANCHORS.length; i++) {
    const [y1, x1] = YEAR_ANCHORS[i]!;
    if (year <= y1) {
      const [y0, x0] = YEAR_ANCHORS[i - 1]!;
      return x0 + ((year - y0) / (y1 - y0)) * (x1 - x0);
    }
  }
  return last[1];
};

const SLOT_X = (() => {
  const groupOf = (id: string) => CONCURRENT_GROUPS.find((g) => g.ids.includes(id));
  const slots: { ids: string[]; x: number }[] = [];
  const seen = new Set<string>();
  for (const id of MAIN_ORDER) {
    if (id === "loki" || seen.has(id)) continue;
    const group = groupOf(id);
    const ids = group ? group.ids : [id];
    ids.forEach((g) => seen.add(g));
    slots.push({ ids, x: yearToX(EVENT_YEAR[id] ?? 2028) });
  }
  // Jaga jarak minimum antar-slot (poster bergantian atas-bawah, jadi
  // 3,35 cukup lega) sambil menahan ujung kiri/kanan di posisi tahunnya.
  const MIN_GAP = 3.35;
  const firstX = slots[0]!.x;
  const lastX = slots[slots.length - 1]!.x;
  for (let iter = 0; iter < 12; iter++) {
    slots[0]!.x = firstX;
    for (let i = 1; i < slots.length; i++) {
      slots[i]!.x = Math.max(slots[i]!.x, slots[i - 1]!.x + MIN_GAP);
    }
    slots[slots.length - 1]!.x = lastX;
    for (let i = slots.length - 2; i >= 0; i--) {
      slots[i]!.x = Math.min(slots[i]!.x, slots[i + 1]!.x - MIN_GAP);
    }
  }
  const map = new Map<string, number>();
  for (const slot of slots) for (const id of slot.ids) map.set(id, slot.x);
  map.set("loki", map.get("endgame") ?? 0);
  return map;
})();
export const mainX = (id: string) => SLOT_X.get(id) ?? 0;

// Red line incursion (2A): batas penyimpangan branch dari garis utama.
export const RED_LINE_Y = 21;
// Penanda era (4A) di bawah garis utama.
export const ERA_MARKERS: { label: string; x: number }[] = [
  { label: "ERA 1940-AN", x: yearToX(1944) },
  { label: "1995", x: yearToX(1995) },
  { label: "ERA 2010-AN", x: yearToX(2010) },
  { label: "ERA 2020-AN", x: yearToX(2020) },
];

// Titik acuan film semesta lain di segmen branch-nya (x, y), tidak
// digambar. Posternya digeser menjauhi garis utama dari titik ini.
// Blok Fox mulai dari KIRI sebagai semesta terpisah (X-Men '97 → X-Men
// 2000 → sekuel → Deadpool/Logan urut di lengkungannya) lalu branch-nya
// turun menyambung di Deadpool & Wolverine (x 0). Raimi duduk di puncak
// segmennya tepat di No Way Home (x 18,3), Fantastic Four di puncak
// segmen bawahnya menjelang Doomsday, Zombies branch alternatif era
// Infinity War, Friendly Neighborhood branch alternatif era Homecoming.
// Jarak titik branch dari garis utama = tingkat penyimpangannya (2A):
// Fox dan Fantastic Four paling jauh sampai menyentuh red line
// (y = +/-21, rawan incursion), Zombies berikutnya, Tobey/Andrew dan
// Friendly Neighborhood lebih dekat karena cuma segmen pendek.
const BRANCH_DOT: Record<string, [number, number]> = {
  xmen97: [-156, 19],
  xmen2000: [-138, 20.2],
  "xmen-sequels": [-120, 20.6],
  "deadpool-trilogy": [-102, 20.6],
  raimi: [mainX("nowayhome"), 14.5],
  yfnspidey: [mainX("homecoming"), -14],
  zombies: [mainX("infinitywar"), -17.5],
  ff: [126, -20.6],
  helstrom: [yearToX(2020), -13.5],
};

const CONCURRENT_PLACE: Record<string, { side: 1 | -1; offset: number }> = {
  ironman2: { side: 1, offset: 6.1 },
  hulk2008: { side: -1, offset: 6.1 },
  thor1: { side: 1, offset: 14 },
  civilwar: { side: 1, offset: 6.1 },
  blackwidow: { side: -1, offset: 6.1 },
  antwasp: { side: 1, offset: 6.1 },
  infinitywar: { side: -1, offset: 6.1 },
};
export const concurrentGroupOf = (id: string) =>
  CONCURRENT_GROUPS.find((g) => g.ids.includes(id));
export const concurrentX = (ids: string[]) => mainX(ids[0] ?? "");

// Di luar waktu (3A): titik acuan Loki/What If di cabang khusus yang
// melayang di atas garis utama. Loki tepat di atas titik Endgame
// (tempat dia kabur membawa Tesseract), What If...? di sebelahnya
// mengintip cabang-cabang dari luar waktu.
const OUTSIDE_DOT: Record<string, [number, number]> = {
  loki: [mainX("endgame"), 12.5],
  whatif: [mainX("endgame") + 12.2, 12.5],
};
export const isOutsideTime = (id: string) => id in OUTSIDE_DOT;

// Sisi poster terhadap garis/cabangnya: +1 di atas, -1 di bawah.
export function nodeSide(id: string): 1 | -1 {
  const concurrent = CONCURRENT_PLACE[id];
  if (concurrent) return concurrent.side;
  if (isOutsideTime(id)) return 1;
  if (["ff", "yfnspidey", "zombies", "helstrom"].includes(id)) return -1;
  if (id === "doomsday") return 1;
  if (id in BRANCH_DOT) return 1;
  return MAIN_ORDER.indexOf(id) % 2 === 0 ? 1 : -1;
}

// Titik acuan (tidak digambar): di garis utama / di cabang.
export function dotPosition(id: string): THREE.Vector3 {
  const outside = OUTSIDE_DOT[id];
  if (outside) return new THREE.Vector3(outside[0], outside[1], -1.1);
  const group = concurrentGroupOf(id);
  if (group) return new THREE.Vector3(concurrentX(group.ids), TIMELINE_Y, -0.9);
  const branch = BRANCH_DOT[id];
  if (branch) return new THREE.Vector3(branch[0], branch[1], -1.1);
  return new THREE.Vector3(mainX(id), TIMELINE_Y, -0.9);
}

export function nodePosition(node: RecapNode): THREE.Vector3 {
  const dot = dotPosition(node.id);
  // Poster menempel dekat aliran: tepi poster masuk ke dalam glow sungai
  // energi, jadi poster dan benang terasa satu kesatuan, bukan tempelan
  // yang melayang jauh dari garisnya.
  const offset =
    CONCURRENT_PLACE[node.id]?.offset ??
    (node.id in BRANCH_DOT || isOutsideTime(node.id) ? 5.4 : 6.1);
  // Poster Doomsday digeser sedikit ke kanan titiknya supaya tidak
  // menabrak poster Brand New Day di sebelahnya.
  const dx = node.id === "doomsday" ? 2.4 : 0;
  return new THREE.Vector3(dot.x + dx, dot.y + nodeSide(node.id) * offset, 0);
}

// Judul pendek buat label di timeline: satu baris huruf besar yang terbaca
// dari tampilan penuh. Judul lengkapnya tetap ada di panel detail dan
// strip poster bawah.
const SHORT_LABEL: Record<string, string> = {
  loki: "Loki",
  wandavision: "WandaVision",
  falcon: "Falcon",
  blackwidow: "Black Widow",
  nowayhome: "No Way Home",
  xmen2000: "X-Men (2000)",
  shangchi: "Shang-Chi",
  eternals: "Eternals",
  hawkeye: "Hawkeye",
  strange2: "Doctor Strange 2",
  msmarvel: "Ms. Marvel",
  thor4: "Thor 4",
  wakanda: "Wakanda Forever",
  quantumania: "Quantumania",
  gotg3: "Guardians 3",
  marvels: "The Marvels",
  "xmen-sequels": "X-Men Sequels",
  "deadpool-trilogy": "Deadpool · Logan",
  dpw: "Deadpool & Wolverine",
  agatha: "Agatha",
  bnw: "Brave New World",
  thunderbolts: "Thunderbolts*",
  ff: "Fantastic Four",
  brandnewday: "Brand New Day",
  visionquest: "VisionQuest",
  doomsday: "DOOMSDAY",
  ironman: "Iron Man", hulk2008: "Incredible Hulk", ironman2: "Iron Man 2",
  thor1: "Thor", cap1: "Captain America", avengers1: "The Avengers",
  ironman3: "Iron Man 3", thor2: "Thor: Dark World", cap2: "Winter Soldier",
  gotg1: "Guardians 1", aou: "Age of Ultron", antman1: "Ant-Man",
  civilwar: "Civil War", strange1: "Doctor Strange", gotg2: "Guardians 2",
  homecoming: "Homecoming", ragnarok: "Thor: Ragnarok", blackpanther: "Black Panther",
  infinitywar: "Infinity War", antwasp: "Ant-Man & Wasp", captainmarvel: "Captain Marvel",
  endgame: "Endgame", farfromhome: "Far From Home", whatif: "What If...?",
  moonknight: "Moon Knight", shehulk: "She-Hulk", werewolf: "Werewolf by Night",
  holiday: "Holiday Special", secretinvasion: "Secret Invasion", echo: "Echo",
  yfnspidey: "Friendly Neighborhood", bornagain: "Born Again", ironheart: "Ironheart",
  eyeswakanda: "Eyes of Wakanda", zombies: "Marvel Zombies", wonderman: "Wonder Man",
  punisherkill: "Punisher: One Last Kill", groot: "I Am Groot", raimi: "Spider-Man Raimi",
  xmen97: "X-Men '97", agentcarter: "Agent Carter", agentsofshield: "Agents of S.H.I.E.L.D.",
  daredevil: "Daredevil", jessicajones: "Jessica Jones", lukecage: "Luke Cage",
  ironfist: "Iron Fist", defenders: "The Defenders", punisher: "The Punisher",
  inhumans: "Inhumans", runaways: "Runaways", cloakdagger: "Cloak & Dagger",
  helstrom: "Helstrom",
};

function makeLabelTexture(node: RecapNode, visited: boolean): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 600;
  canvas.height = 248;
  const g = canvas.getContext("2d")!;
  // Latar hitam tipis supaya judul tetap terbaca di atas busur benang.
  g.fillStyle = "rgba(0,0,0,0.45)";
  g.beginPath();
  g.roundRect(6, 6, canvas.width - 12, canvas.height - 12, 20);
  g.fill();
  g.textAlign = "center";
  // Badge status kanon (3A) di baris paling atas label poster: Kanon
  // MCU / Semesta lain / Di luar waktu / Animasi + status semestanya.
  const canon = canonOf(node.id);
  g.font = "800 33px Archivo, system-ui, sans-serif";
  const badgeW = g.measureText(canon.badge).width + 44;
  g.globalAlpha = 0.22;
  g.fillStyle = canon.color;
  g.beginPath();
  g.roundRect(300 - badgeW / 2, 16, badgeW, 46, 23);
  g.fill();
  g.globalAlpha = 1;
  g.fillStyle = canon.color;
  g.fillText(canon.badge, 300, 50);
  const title = SHORT_LABEL[node.id] ?? node.title;
  g.fillStyle = "rgba(245,245,245,0.98)";
  g.font = `800 ${title.length > 15 ? 54 : 66}px Archivo, system-ui, sans-serif`;
  g.fillText(title, 300, 142);
  g.font = "600 40px Archivo, system-ui, sans-serif";
  g.fillStyle = visited || node.kind === "anchor" ? "#8fbc9f" : "rgba(176,176,176,0.98)";
  // Label tahun = tahun KEJADIAN di dalam cerita (kronologis), bukan rilis.
  const tag = node.kind === "doomsday" ? "tujuan akhir" : visited && node.kind === "missed" ? `✓ ${node.year}` : node.year;
  g.fillText(tag, 300, 204);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

function makeLabel(node: RecapNode, visited: boolean): THREE.Sprite {
  const tex = makeLabelTexture(node, visited);
  const mat = new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false });
  const sprite = new THREE.Sprite(mat);
  // Lebar label pas di bawah poster, tidak menabrak label tetangganya.
  sprite.scale.set(4.1, 1.69, 1);
  return sprite;
}

// Titik putih lembut buat bintang/partikel — kecil dan kalem, bukan glow neon.
function dotTexture(): THREE.Texture {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 64;
  const g = canvas.getContext("2d")!;
  const grad = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  grad.addColorStop(0, "rgba(255,255,255,1)");
  grad.addColorStop(0.4, "rgba(255,255,255,0.55)");
  grad.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = grad;
  g.fillRect(0, 0, 64, 64);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// Garis korelasi sewarna dengan benang: putih-ungu lembut.

const gauss = () => (Math.random() + Math.random() + Math.random() - 1.5) / 1.5;

// Warna bintang asli di langit: putih, biru-putih, kuning hangat, pink, cyan.
const STAR_PALETTE = ["#ffffff", "#ffffff", "#bfdbfe", "#93c5fd", "#fde68a", "#fcd34d", "#fbcfe8", "#a5f3fc"];

// Pasangan warna galaksi multiverse: [bagian dalam, tepi lengan spiral].
const GALAXY_PALETTE: [string, string][] = [
  ["#fde68a", "#60a5fa"], // inti emas, lengan biru
  ["#fbcfe8", "#a78bfa"], // pink ke violet
  ["#a5f3fc", "#2dd4bf"], // cyan ke teal
  ["#fed7aa", "#fb7185"], // oranye lembut ke rose
  ["#e0e7ff", "#818cf8"], // lavender ke indigo
  ["#fef3c7", "#f97316"], // krem ke oranye
  ["#cffafe", "#38bdf8"], // es ke langit
  ["#fae8ff", "#c084fc"], // lilac ke ungu
  ["#d1fae5", "#34d399"], // mint ke zamrud
  ["#ffe4e6", "#f43f5e"], // mawar ke merah muda gelap
];

// Satu galaksi spiral berwarna: inti putih-emas padat, lengan spiral
// bergradasi dua warna, plus percik bintang muda terang di lengannya.
function makeGalaxy(
  dot: THREE.Texture,
  count: number,
  radius: number,
  inner: string,
  outer: string,
  arms: number,
  opacity = 0.85,
): THREE.Points {
  const pos = new Float32Array(count * 3);
  const col = new Float32Array(count * 3);
  const core = new THREE.Color("#ffffff");
  const mid = new THREE.Color(inner);
  const edge = new THREE.Color(outer);
  const speckles = ["#f9a8d4", "#93c5fd", "#fde68a", "#6ee7b7", "#ffffff"].map((c) => new THREE.Color(c));
  const mixed = new THREE.Color();
  for (let i = 0; i < count; i++) {
    // Sebagian partikel jadi inti galaksi yang padat dan terang di tengah,
    // sisanya menyebar mengikuti lengan spiral.
    const isCore = Math.random() < 0.32;
    const r = isCore
      ? radius * 0.24 * Math.pow(Math.random(), 0.55)
      : radius * Math.pow(Math.random(), 1.35);
    const branch = ((i % arms) / arms) * Math.PI * 2;
    const angle = isCore ? Math.random() * Math.PI * 2 : branch + r * 0.17;
    const spread = isCore ? 0.3 + r * 0.35 : 0.55 + r * 0.17;
    pos[i * 3] = Math.cos(angle) * r + gauss() * spread;
    pos[i * 3 + 1] = gauss() * spread * (isCore ? 0.5 : 0.3);
    pos[i * 3 + 2] = Math.sin(angle) * r + gauss() * spread;
    const k = Math.min(1, r / radius);
    if (k < 0.35) mixed.copy(core).lerp(mid, k / 0.35);
    else mixed.copy(mid).lerp(edge, (k - 0.35) / 0.65);
    // Percik daerah pembentukan bintang yang lebih terang di lengan.
    if (!isCore && Math.random() < 0.1) {
      mixed.copy(speckles[Math.floor(Math.random() * speckles.length)]!);
    }
    const dim = (1 - k * 0.4) * (0.75 + Math.random() * 0.45);
    col[i * 3] = mixed.r * dim;
    col[i * 3 + 1] = mixed.g * dim;
    col[i * 3 + 2] = mixed.b * dim;
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  geo.setAttribute("color", new THREE.BufferAttribute(col, 3));
  const mat = new THREE.PointsMaterial({
    size: radius > 15 ? 0.5 : 0.38,
    map: dot,
    transparent: true,
    depthWrite: false,
    opacity,
    vertexColors: true,
    blending: THREE.AdditiveBlending,
    fog: false,
  });
  return new THREE.Points(geo, mat);
}

// Awan nebula: banyak gumpalan radial lembut satu keluarga warna, dengan
// sedikit "debu gelap" yang menggerus alpha supaya bentuknya tidak bulat rata.
function nebulaTexture(hue: number): THREE.Texture {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 256;
  const g = canvas.getContext("2d")!;
  g.globalCompositeOperation = "lighter";
  for (let i = 0; i < 52; i++) {
    const x = 128 + gauss() * 78;
    const y = 128 + gauss() * 62;
    const r = 22 + Math.random() * 74;
    const h = hue + gauss() * 36;
    const light = 46 + Math.random() * 22;
    const grad = g.createRadialGradient(x, y, 0, x, y, r);
    grad.addColorStop(0, `hsla(${h}, 88%, ${light}%, ${0.05 + Math.random() * 0.075})`);
    grad.addColorStop(1, `hsla(${h}, 88%, ${light}%, 0)`);
    g.fillStyle = grad;
    g.fillRect(0, 0, 256, 256);
  }
  // Inti nebula yang lebih terang.
  for (let i = 0; i < 7; i++) {
    const x = 128 + gauss() * 34;
    const y = 128 + gauss() * 28;
    const r = 14 + Math.random() * 30;
    const grad = g.createRadialGradient(x, y, 0, x, y, r);
    grad.addColorStop(0, `hsla(${hue + gauss() * 24}, 92%, 72%, 0.13)`);
    grad.addColorStop(1, "hsla(0, 0%, 100%, 0)");
    g.fillStyle = grad;
    g.fillRect(0, 0, 256, 256);
  }
  g.globalCompositeOperation = "destination-out";
  for (let i = 0; i < 14; i++) {
    const x = 128 + gauss() * 86;
    const y = 128 + gauss() * 70;
    const r = 16 + Math.random() * 44;
    const grad = g.createRadialGradient(x, y, 0, x, y, r);
    grad.addColorStop(0, "rgba(0,0,0,0.16)");
    grad.addColorStop(1, "rgba(0,0,0,0)");
    g.fillStyle = grad;
    g.fillRect(0, 0, 256, 256);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// Tekstur permukaan planet jauh: pita-pita warna bergelombang + badai oval.
function planetTexture(bands: string[], storm: string): THREE.Texture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 256;
  const g = canvas.getContext("2d")!;
  const stripH = 256 / bands.length;
  bands.forEach((color, i) => {
    g.fillStyle = color;
    g.beginPath();
    g.moveTo(0, i * stripH);
    for (let x = 0; x <= 512; x += 16) {
      g.lineTo(x, i * stripH + Math.sin(x * 0.03 + i * 1.7) * 3.2);
    }
    g.lineTo(512, (i + 1) * stripH + 4);
    g.lineTo(0, (i + 1) * stripH + 4);
    g.closePath();
    g.fill();
  });
  // Pusaran awan acak supaya tidak terlihat seperti garis lurus.
  for (let i = 0; i < 90; i++) {
    const x = Math.random() * 512;
    const y = Math.random() * 256;
    const w = 18 + Math.random() * 70;
    g.fillStyle = `rgba(255,255,255,${0.03 + Math.random() * 0.07})`;
    g.beginPath();
    g.ellipse(x, y, w, w * 0.16, 0, 0, Math.PI * 2);
    g.fill();
  }
  // Satu badai besar khas planet gas.
  const grad = g.createRadialGradient(340, 158, 2, 340, 158, 42);
  grad.addColorStop(0, storm);
  grad.addColorStop(1, "rgba(0,0,0,0)");
  g.fillStyle = grad;
  g.beginPath();
  g.ellipse(340, 158, 46, 20, 0, 0, Math.PI * 2);
  g.fill();
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// Gradasi alpha cincin planet: pita-pita terang-redup dari dalam ke luar.
function ringTexture(): THREE.Texture {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 8;
  const g = canvas.getContext("2d")!;
  for (let x = 0; x < 256; x++) {
    const k = x / 256;
    const a = Math.sin(k * Math.PI) * (0.35 + 0.4 * Math.abs(Math.sin(k * 22)));
    g.fillStyle = `rgba(226, 214, 190, ${a.toFixed(3)})`;
    g.fillRect(x, 0, 1, 8);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// Ekor bintang jatuh: gradasi putih terang di kepala, hilang ke belakang.
function cometTailTexture(): THREE.Texture {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 32;
  const g = canvas.getContext("2d")!;
  const grad = g.createLinearGradient(0, 0, 256, 0);
  grad.addColorStop(0, "rgba(255,255,255,0)");
  grad.addColorStop(0.75, "rgba(191,219,254,0.35)");
  grad.addColorStop(1, "rgba(255,255,255,0.95)");
  g.fillStyle = grad;
  // Bentuk meruncing: tebal di kepala (kanan), tipis di ujung ekor (kiri).
  g.beginPath();
  g.moveTo(0, 16);
  g.quadraticCurveTo(180, 4, 256, 10);
  g.lineTo(256, 22);
  g.quadraticCurveTo(180, 28, 0, 16);
  g.fill();
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

interface NodeGroup {
  node: RecapNode;
  group: THREE.Group;
  // Child khusus poster/label/avatar yang billboard menghadap kamera,
  // terpisah dari konektor energi yang tetap menempel ke aliran di world space.
  billboard: THREE.Group;
  // Opacity dasar tiap material, supaya peredupan benang tetap proporsional.
  mats: { mat: THREE.Material & { opacity: number }; base: number }[];
  frameMat: THREE.MeshBasicMaterial;
  defaultFrameColor: string;
  visitedRendered: boolean;
  label: THREE.Sprite;
  labelBase: [number, number];
  baseScale: number;
  phase: number;
  // Material shader konektor energi poster<->aliran; opacity-nya hidup di
  // uniform uOpacity, jadi peredupannya diatur terpisah di tick.
  connectorMats: { mat: THREE.ShaderMaterial; base: number }[];
}

export function Scene3D({ selectedId, visited, activeThread, focus, onSelect }: Props) {
  const mountRef = useRef<HTMLDivElement>(null);
  const stateRef = useRef({ selectedId, visited, activeThread, onSelect });
  stateRef.current = { selectedId, visited, activeThread, onSelect };
  const flyRef = useRef<((id: string | null) => void) | null>(null);

  useEffect(() => {
    if (focus.nonce > 0) flyRef.current?.(focus.id);
  }, [focus]);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.setClearColor(0x000000, 1);
    mount.appendChild(renderer.domElement);
    renderer.domElement.style.display = "block";
    renderer.domElement.style.touchAction = "none";

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x000000);
    scene.fog = new THREE.FogExp2(0x000000, 0.0016);
    const camera = new THREE.PerspectiveCamera(52, 1, 0.1, 700);
    // Kamera awal menghadap lurus timeline: seluruh garis utama muat dari
    // ujung ke ujung dan poster di tengah tetap besar. Layar sempit mundur
    // lebih jauh (dibatasi supaya timeline tidak jadi kecil sekali di HP).
    const startAspect = (mount.clientWidth || 16) / (mount.clientHeight || 9);
    // Muat seluruh pohon timeline: lebar ~150 unit, tinggi ~58 unit.
    const homeDist = Math.min(430, Math.max(192 / (0.488 * startAspect), 120));
    const HOME = new THREE.Vector3(0, 0, homeDist);
    camera.position.copy(HOME);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.minDistance = 6;
    controls.maxDistance = 430;
    // Tanpa auto-rotate: timeline Loki harus tetap menghadap depan dan
    // rapih; kamera hanya bergerak kalau Ruby yang memutarnya.
    controls.autoRotate = false;
    controls.target.set(0, 0, 0);

    scene.add(new THREE.AmbientLight(0xffffff, 0.55));
    // Cahaya matahari jauh buat planet-planet latar (node memakai material
    // basic, jadi tidak ikut berubah).
    const sun = new THREE.DirectionalLight(0xfff2dd, 2.4);
    sun.position.set(70, 45, 60);
    scene.add(sun);

    const dot = dotTexture();

    // Lapisan langit jauh: semua background (nebula, bintang, galaksi,
    // planet) tinggal di grup ini yang mengikuti posisi kamera, jadi
    // berperilaku seperti langit sungguhan — menyebar merata dan clean
    // di zoom berapa pun, tidak pernah menggumpal jadi blob di tengah
    // saat kamera dijauhkan.
    const sky = new THREE.Group();
    scene.add(sky);

    // Arah menyebar merata di bola (fibonacci sphere) supaya angkasa
    // mengelilingi 360 derajat: belakang, depan, kiri, kanan, atas, bawah.
    const sphereDir = (i: number, total: number): THREE.Vector3 => {
      const golden = Math.PI * (3 - Math.sqrt(5));
      const y = 1 - (i / Math.max(total - 1, 1)) * 2;
      const r = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = golden * i;
      return new THREE.Vector3(Math.cos(theta) * r, y, Math.sin(theta) * r);
    };

    // --- Lapisan 1: awan nebula mengelilingi segala arah, tapi kalem ---
    // Hanya dua nebula yang agak besar sebagai focal point di belakang
    // kiri-kanan atas; sisanya jauh lebih kecil, lebih jauh, dan redup
    // supaya background tetap clean dan timeline yang jadi fokus.
    const nebulas: { mat: THREE.SpriteMaterial; spin: number }[] = [];
    const nebulaHues = [222, 318, 262, 186, 282, 200, 340, 248, 296, 174, 232, 210, 270, 308];
    nebulaHues.forEach((hue, i) => {
      const focal = i < 2;
      const mat = new THREE.SpriteMaterial({
        map: nebulaTexture(hue),
        transparent: true,
        depthWrite: false,
        opacity: focal ? 0.24 : 0.11 + (i % 3) * 0.03,
        blending: THREE.AdditiveBlending,
        fog: false,
        rotation: Math.random() * Math.PI * 2,
      });
      const sprite = new THREE.Sprite(mat);
      const w = focal ? 80 - i * 10 : 46 + ((i * 29) % 32);
      sprite.scale.set(w, w * (0.55 + (i % 3) * 0.13), 1);
      if (focal) {
        sprite.position.set(i === 0 ? -128 : 130, 78, -195);
      } else {
        const dir = sphereDir(i, nebulaHues.length);
        sprite.position.copy(dir.multiplyScalar(185 + (i % 4) * 12));
      }
      sprite.renderOrder = -10;
      sky.add(sprite);
      nebulas.push({ mat, spin: (Math.random() - 0.5) * 0.006 });
    });

    // --- Lapisan 2: dua pita Bima Sakti yang bersilangan mengelilingi peta ---
    const makeMilkyWay = (rotY: number, rotZ: number, opacity: number, count: number) => {
      const pos = new Float32Array(count * 3);
      const col = new Float32Array(count * 3);
      const palette = ["#ffffff", "#dbeafe", "#fde68a", "#fbcfe8", "#bfdbfe"].map((c) => new THREE.Color(c));
      for (let i = 0; i < count; i++) {
        // Bintang mengelilingi lingkaran penuh, bukan cuma di belakang:
        // sudut acak mengelilingi sumbu pita, menyebar tipis dari bidangnya.
        const angle = Math.random() * Math.PI * 2;
        const radius = 150 + gauss() * 14;
        pos[i * 3] = Math.cos(angle) * radius;
        pos[i * 3 + 1] = gauss() * 13;
        pos[i * 3 + 2] = Math.sin(angle) * radius;
        const c = palette[Math.floor(Math.random() * palette.length)]!;
        const b = 0.3 + Math.random() * 0.65;
        col[i * 3] = c.r * b;
        col[i * 3 + 1] = c.g * b;
        col[i * 3 + 2] = c.b * b;
      }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
      geo.setAttribute("color", new THREE.BufferAttribute(col, 3));
      const mat = new THREE.PointsMaterial({
        size: 0.85,
        map: dot,
        transparent: true,
        depthWrite: false,
        opacity,
        vertexColors: true,
        blending: THREE.AdditiveBlending,
        fog: false,
      });
      const points = new THREE.Points(geo, mat);
      points.rotation.set(0, rotY, rotZ);
      points.renderOrder = -9;
      sky.add(points);
      return points;
    };
    const milkyWay = makeMilkyWay(0, -0.42, 0.36, 6000);
    const milkyWay2 = makeMilkyWay(1.15, 0.55, 0.24, 4200);

    // --- Lapisan 3: bintang berwarna berlapis, berkelip pelan ---
    const starLayers: { points: THREE.Points; base: number; phase: number; rotSpeed: number }[] = [];
    const makeStars = (count: number, size: number, opacity: number, rMin: number, rMax: number) => {
      const pos = new Float32Array(count * 3);
      const col = new Float32Array(count * 3);
      const palette = STAR_PALETTE.map((c) => new THREE.Color(c));
      for (let i = 0; i < count; i++) {
        const r = rMin + Math.random() * (rMax - rMin);
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos(2 * Math.random() - 1);
        // Bola penuh mengelilingi peta, termasuk di belakang kamera awal,
        // supaya dari sudut putar mana pun langitnya tetap penuh bintang.
        pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
        pos[i * 3 + 1] = r * Math.cos(phi);
        pos[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
        const c = palette[Math.floor(Math.random() * palette.length)]!;
        const b = 0.4 + Math.random() * 0.6;
        col[i * 3] = c.r * b;
        col[i * 3 + 1] = c.g * b;
        col[i * 3 + 2] = c.b * b;
      }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
      geo.setAttribute("color", new THREE.BufferAttribute(col, 3));
      const mat = new THREE.PointsMaterial({
        size,
        map: dot,
        transparent: true,
        depthWrite: false,
        opacity,
        vertexColors: true,
        blending: THREE.AdditiveBlending,
        fog: false,
      });
      const points = new THREE.Points(geo, mat);
      sky.add(points);
      starLayers.push({
        points,
        base: opacity,
        phase: Math.random() * Math.PI * 2,
        rotSpeed: 0.0012 + starLayers.length * 0.0007,
      });
    };
    makeStars(6500, 0.7, 0.7, 120, 215);
    makeStars(3400, 1.0, 0.8, 105, 190);
    makeStars(1300, 1.45, 0.85, 92, 170);
    makeStars(300, 2.1, 0.85, 88, 160);

    // --- Lapisan 4: galaksi multiverse, seimbang dan clean ---
    // Hanya tiga galaksi yang agak besar sebagai focal point (belakang
    // kiri, belakang kanan, dan satu di depan buat saat kamera diputar).
    // Sisanya kecil, jauh, dan redup: tetap terasa multiverse 360 derajat
    // tanpa menyaingi timeline dan poster.
    const galaxies: { points: THREE.Points; speed: number }[] = [];
    const galaxySpecs: { pos: [number, number, number]; radius: number; focal?: boolean }[] = [
      { pos: [-112, 58, -178], radius: 13, focal: true },
      { pos: [116, 54, -185], radius: 14, focal: true },
      { pos: [6, 40, 195], radius: 13, focal: true },
      { pos: [-38, 66, -160], radius: 8 },
      { pos: [44, -62, -158], radius: 9 },
      { pos: [-128, -30, -110], radius: 8 },
      { pos: [132, -24, -116], radius: 9 },
      { pos: [-152, 22, -36], radius: 9 },
      { pos: [154, -16, -30], radius: 8 },
      { pos: [-140, -52, 48], radius: 8 },
      { pos: [142, 54, 42], radius: 9 },
      { pos: [-22, 138, -48], radius: 8 },
      { pos: [30, -134, -42], radius: 9 },
      { pos: [-84, 76, 122], radius: 8 },
      { pos: [88, -70, 126], radius: 9 },
      { pos: [-4, -78, -168], radius: 8 },
    ];
    galaxySpecs.forEach((spec, i) => {
      const [inner, outer] = GALAXY_PALETTE[i % GALAXY_PALETTE.length]!;
      const holder = new THREE.Group();
      holder.position.set(...spec.pos);
      holder.lookAt(0, 0, 0);
      // Cakram galaksi dimiringkan bervariasi menghadap pusat peta.
      const tilt = new THREE.Group();
      tilt.rotation.set(-Math.PI / 2 + ((i * 29) % 10) / 10 - 0.45, 0, ((i * 37) % 10) / 10 - 0.5);
      holder.add(tilt);
      const count = Math.min(3800, Math.round(spec.radius * 170));
      const points = makeGalaxy(dot, count, spec.radius, inner, outer, 2 + (i % 3), spec.focal ? 0.62 : 0.32);
      tilt.add(points);
      // Cahaya inti galaksi, halus saja.
      const coreMat = new THREE.SpriteMaterial({
        map: dot,
        color: new THREE.Color(inner),
        transparent: true,
        depthWrite: false,
        opacity: spec.focal ? 0.18 : 0.08,
        blending: THREE.AdditiveBlending,
        fog: false,
      });
      const core = new THREE.Sprite(coreMat);
      core.scale.setScalar(spec.radius * 0.9);
      holder.add(core);
      sky.add(holder);
      galaxies.push({ points, speed: (0.006 + Math.random() * 0.012) * (i % 4 === 0 ? -1 : 1) });
    });

    // Bola-bola semesta kecil yang melayang jauh — multiverse mini berwarna.
    const orbs: { mat: THREE.SpriteMaterial; phase: number; base: number }[] = [];
    const orbColors = ["#60a5fa", "#f472b6", "#2dd4bf", "#fbbf24", "#a78bfa", "#fb7185", "#38bdf8", "#34d399"];
    for (let i = 0; i < 16; i++) {
      const base = 0.16 + Math.random() * 0.16;
      const mat = new THREE.SpriteMaterial({
        map: dot,
        color: new THREE.Color(orbColors[i % orbColors.length]!),
        transparent: true,
        depthWrite: false,
        opacity: base,
        blending: THREE.AdditiveBlending,
        fog: false,
      });
      const sprite = new THREE.Sprite(mat);
      sprite.scale.setScalar(1.6 + Math.random() * 2.2);
      // Menyebar di kulit bola segala arah, bukan cuma di belakang.
      sprite.position.copy(sphereDir(i, 16).multiplyScalar(95 + Math.random() * 70));
      sky.add(sprite);
      orbs.push({ mat, phase: Math.random() * Math.PI * 2, base });
    }

    // --- Lapisan 5: planet-planet jauh di sudut pandang ---
    const planets: { mesh: THREE.Mesh; speed: number }[] = [];
    const makePlanet = (
      pos: [number, number, number],
      radius: number,
      bands: string[],
      storm: string,
      glow: string,
      ringed: boolean,
    ) => {
      // Planet dibuat lebih kecil dan lebih jauh dari versi sebelumnya
      // supaya tidak ada lagi bola raksasa yang mendominasi background.
      radius *= 0.4;
      const holder = new THREE.Group();
      holder.position.set(pos[0] * 1.22, pos[1] * 1.22, pos[2] * 1.22);
      const glowMat = new THREE.SpriteMaterial({
        map: dot,
        color: new THREE.Color(glow),
        transparent: true,
        depthWrite: false,
        opacity: 0.16,
        blending: THREE.AdditiveBlending,
        fog: false,
      });
      const glowSprite = new THREE.Sprite(glowMat);
      glowSprite.scale.setScalar(radius * 2.7);
      holder.add(glowSprite);
      const mat = new THREE.MeshLambertMaterial({
        map: planetTexture(bands, storm),
        emissive: new THREE.Color(glow),
        emissiveIntensity: 0.14,
        fog: false,
      });
      const mesh = new THREE.Mesh(new THREE.SphereGeometry(radius, 48, 32), mat);
      mesh.rotation.z = 0.18;
      holder.add(mesh);
      if (ringed) {
        const inner = radius * 1.4;
        const outer = radius * 2.0;
        const ringGeo = new THREE.RingGeometry(inner, outer, 96, 1);
        // UV cincin dibuat radial supaya gradasi teksturnya melingkar benar.
        const posAttr = ringGeo.attributes.position as THREE.BufferAttribute;
        const uvAttr = ringGeo.attributes.uv as THREE.BufferAttribute;
        for (let i = 0; i < posAttr.count; i++) {
          const d = Math.hypot(posAttr.getX(i), posAttr.getY(i));
          uvAttr.setXY(i, (d - inner) / (outer - inner), 0.5);
        }
        const ringMat = new THREE.MeshBasicMaterial({
          map: ringTexture(),
          transparent: true,
          side: THREE.DoubleSide,
          depthWrite: false,
          fog: false,
        });
        const ring = new THREE.Mesh(ringGeo, ringMat);
        ring.rotation.set(1.18, 0, 0.32);
        holder.add(ring);
      }
      sky.add(holder);
      planets.push({ mesh, speed: 0.008 + Math.random() * 0.012 });
    };
    makePlanet(
      [-82, 35, -112], 6.5,
      ["#8a6d4f", "#c9a877", "#e8d5b0", "#b98d5e", "#e2c491", "#a37c52", "#d9bd8f"],
      "rgba(217,119,87,0.55)", "#d9a05b", true,
    );
    makePlanet(
      [86, 33, -122], 9,
      ["#7c4a2d", "#c47b4a", "#eac39a", "#b5651d", "#f0d7b6", "#a85b32", "#d99a63", "#8a5a36"],
      "rgba(220,80,50,0.65)", "#e08a4c", false,
    );
    makePlanet(
      [74, -40, -106], 5,
      ["#1e40af", "#2563eb", "#38bdf8", "#1d4ed8", "#60a5fa", "#1e3a8a", "#3b82f6"],
      "rgba(186,230,253,0.5)", "#3b82f6", false,
    );
    makePlanet(
      [-88, -34, -116], 5.8,
      ["#4c1d95", "#7c3aed", "#c084fc", "#6d28d9", "#a855f7", "#581c87", "#8b5cf6"],
      "rgba(240,171,252,0.5)", "#a855f7", true,
    );
    // Planet di samping dan depan, ketemu saat kamera diputar.
    makePlanet(
      [-108, 30, 18], 7,
      ["#134e4a", "#0f766e", "#2dd4bf", "#115e59", "#5eead4", "#042f2e", "#14b8a6"],
      "rgba(153,246,228,0.5)", "#2dd4bf", true,
    );
    makePlanet(
      [110, -28, 22], 6.2,
      ["#831843", "#be185d", "#f472b6", "#9d174d", "#f9a8d4", "#500724", "#ec4899"],
      "rgba(251,207,232,0.5)", "#f472b6", false,
    );
    makePlanet(
      [-58, -64, 88], 5.4,
      ["#713f12", "#ca8a04", "#facc15", "#a16207", "#fde047", "#422006", "#eab308"],
      "rgba(254,240,138,0.5)", "#facc15", true,
    );
    makePlanet(
      [64, 68, 84], 6.8,
      ["#172554", "#1e3a8a", "#6366f1", "#312e81", "#818cf8", "#0f172a", "#4f46e5"],
      "rgba(199,210,254,0.5)", "#818cf8", false,
    );

    // Bintang jatuh yang sesekali melintas di latar.
    const cometTex = cometTailTexture();
    interface Comet {
      group: THREE.Group;
      mats: { opacity: number }[];
      active: boolean;
      wait: number;
      t: number;
      dur: number;
      vel: THREE.Vector3;
    }
    const comets: Comet[] = [];
    for (let i = 0; i < 3; i++) {
      const group = new THREE.Group();
      const tailMat = new THREE.MeshBasicMaterial({
        map: cometTex,
        transparent: true,
        depthWrite: false,
        opacity: 0,
        blending: THREE.AdditiveBlending,
        fog: false,
        side: THREE.DoubleSide,
      });
      const tail = new THREE.Mesh(new THREE.PlaneGeometry(10, 0.5), tailMat);
      tail.position.x = -5;
      const headMat = new THREE.SpriteMaterial({
        map: dot,
        transparent: true,
        depthWrite: false,
        opacity: 0,
        blending: THREE.AdditiveBlending,
        fog: false,
      });
      const head = new THREE.Sprite(headMat);
      head.scale.setScalar(1.1);
      group.add(tail, head);
      group.visible = false;
      sky.add(group);
      comets.push({
        group,
        mats: [tailMat, headMat],
        active: false,
        wait: 1.2 + i * 2.6,
        t: 0,
        dur: 2,
        vel: new THREE.Vector3(),
      });
    }
    const launchComet = (comet: Comet) => {
      const fromLeft = Math.random() < 0.5;
      const angle = fromLeft ? -0.42 - Math.random() * 0.25 : Math.PI + 0.42 + Math.random() * 0.25;
      const speed = 52 + Math.random() * 26;
      comet.vel.set(Math.cos(angle) * speed, Math.sin(angle) * speed, 0);
      comet.group.position.set(
        (fromLeft ? -1 : 1) * (55 + Math.random() * 45),
        22 + Math.random() * 26,
        -70 + Math.random() * 95,
      );
      comet.group.rotation.z = angle;
      comet.dur = 1.7 + Math.random() * 0.9;
      comet.t = 0;
      comet.active = true;
      comet.group.visible = true;
    };

    // Debu antariksa berwarna pastel yang melayang mengelilingi peta,
    // termasuk di depan dan sampingnya, buat kedalaman parallax.
    const dust = (() => {
      const count = 1300;
      const pos = new Float32Array(count * 3);
      const col = new Float32Array(count * 3);
      const palette = ["#ffffff", "#bfdbfe", "#fbcfe8", "#fde68a", "#a5f3fc", "#ddd6fe"].map(
        (c) => new THREE.Color(c),
      );
      for (let i = 0; i < count; i++) {
        pos[i * 3] = (Math.random() - 0.5) * 400;
        pos[i * 3 + 1] = (Math.random() - 0.5) * 84;
        pos[i * 3 + 2] = -42 + Math.random() * 68;
        const c = palette[Math.floor(Math.random() * palette.length)]!;
        const b = 0.5 + Math.random() * 0.5;
        col[i * 3] = c.r * b;
        col[i * 3 + 1] = c.g * b;
        col[i * 3 + 2] = c.b * b;
      }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
      geo.setAttribute("color", new THREE.BufferAttribute(col, 3));
      const mat = new THREE.PointsMaterial({
        size: 0.16,
        map: dot,
        transparent: true,
        depthWrite: false,
        opacity: 0.3,
        vertexColors: true,
        blending: THREE.AdditiveBlending,
        fog: false,
      });
      const points = new THREE.Points(geo, mat);
      scene.add(points);
      return { points, mat };
    })();

    // Partikel foreground sangat halus di antara kamera dan peta:
    // terasa melayang di depan mata saat kamera bergerak (parallax),
    // tapi cukup kecil dan transparan untuk tidak menutupi node.
    const foreground = (() => {
      const count = 280;
      const pos = new Float32Array(count * 3);
      const col = new Float32Array(count * 3);
      const palette = ["#ffffff", "#bfdbfe", "#fbcfe8", "#fde68a", "#a5f3fc"].map(
        (c) => new THREE.Color(c),
      );
      for (let i = 0; i < count; i++) {
        pos[i * 3] = (Math.random() - 0.5) * 130;
        pos[i * 3 + 1] = (Math.random() - 0.5) * 62;
        pos[i * 3 + 2] = 6 + Math.random() * 30;
        const c = palette[Math.floor(Math.random() * palette.length)]!;
        const b = 0.45 + Math.random() * 0.55;
        col[i * 3] = c.r * b;
        col[i * 3 + 1] = c.g * b;
        col[i * 3 + 2] = c.b * b;
      }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
      geo.setAttribute("color", new THREE.BufferAttribute(col, 3));
      const mat = new THREE.PointsMaterial({
        size: 0.09,
        map: dot,
        transparent: true,
        depthWrite: false,
        opacity: 0.18,
        vertexColors: true,
        blending: THREE.AdditiveBlending,
        fog: false,
      });
      const points = new THREE.Points(geo, mat);
      scene.add(points);
      return { points, mat };
    })();

    // Muat tekstur poster/foto lewat fetch -> blob -> object URL.
    // TextureLoader bawaan Three.js meminta gambar dengan mode CORS
    // "anonymous"; kalau aset ruang disajikan tanpa header CORS, muatannya
    // gagal dan node tampil sebagai blok warna bingkai saja (poster kosong),
    // padahal <img> biasa di panel tetap bisa menampilkannya. Blob URL
    // selalu same-origin, jadi aman dipakai sebagai tekstur WebGL.
    const texCache = new Map<string, THREE.Texture>();
    const loadTex = (keyName: string): THREE.Texture => {
      const cached = texCache.get(keyName);
      if (cached) return cached;
      const url = IMG[keyName] ?? "";
      const tex = new THREE.Texture();
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
      texCache.set(keyName, tex);
      const applyImage = (src: string, isBlob = false) => {
        const img = new Image();
        img.onload = () => {
          tex.image = img;
          tex.needsUpdate = true;
          if (isBlob) URL.revokeObjectURL(src);
        };
        img.onerror = () => {
          if (isBlob) URL.revokeObjectURL(src);
        };
        img.src = src;
      };
      fetch(url)
        .then((res) => {
          if (!res.ok) throw new Error(`HTTP ${res.status}`);
          return res.blob();
        })
        .then((blob) => applyImage(URL.createObjectURL(blob), true))
        .catch(() => applyImage(url));
      return tex;
    };

    const positions = new Map<string, THREE.Vector3>();
    NODES.forEach((node) => positions.set(node.id, nodePosition(node)));

    // --- Sungai energi timeline ala referensi Loki, beranimasi ---
    // BUKAN kepang/tali datar: tiap garis adalah aliran energi tebal
    // berpendar — inti putih menyala, lapisan glow putih-ungu lembut
    // di sekelilingnya (shader fresnel supaya tepinya memudar seperti
    // kabut, bukan siluet tabung keras), serat petir tipis bercabang
    // kecil di sepanjang aliran yang berkelip, filamen energi yang
    // mengalir sejajar inti, kabut cahaya halus, dan partikel yang
    // mengalir mengikuti kurva. Aliran energinya bergerak dan berdenyut.
    const energyMats: THREE.ShaderMaterial[] = [];
    const flickerMats: { mat: THREE.MeshBasicMaterial; base: number; phase: number; speed: number }[] = [];
    const mistSprites: { mat: THREE.SpriteMaterial; base: number; phase: number }[] = [];
    const flowParticles: {
      sprite: THREE.Sprite;
      mat: THREE.SpriteMaterial;
      curve: THREE.Curve<THREE.Vector3>;
      uMin: number;
      uSpan: number;
      offset: number;
      speed: number;
      dy: number;
      dz: number;
      base: number;
      phase: number;
    }[] = [];

    interface EnergyPalette {
      a: string; // biru
      b: string; // ungu/violet
      c: string; // pink
    }

    const energyVertex = /* glsl */ `
      varying vec2 vUv;
      varying vec3 vNormal;
      varying vec3 vView;
      varying float vDepth;
      void main() {
        vUv = uv;
        vNormal = normalMatrix * normal;
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vView = -mv.xyz;
        vDepth = -mv.z;
        gl_Position = projectionMatrix * mv;
      }
    `;
    const energyFragment = /* glsl */ `
      uniform float uTime;
      uniform float uOpacity;
      uniform float uFlow;
      uniform float uPhase;
      uniform float uCore;
      uniform vec3 uColA;
      uniform vec3 uColB;
      uniform vec3 uColC;
      varying vec2 vUv;
      varying vec3 vNormal;
      varying vec3 vView;
      varying float vDepth;
      void main() {
        float fres = abs(dot(normalize(vNormal), normalize(vView)));
        // Glow memudar di tepi siluet seperti kabut; inti tetap padat.
        float soft = pow(fres, mix(1.7, 0.55, uCore));
        // Warna bergeser biru -> ungu -> pink sepanjang aliran.
        float cyc = 0.5 + 0.5 * sin(vUv.x * 0.075 + uPhase + uTime * 0.05);
        vec3 col = mix(uColA, uColB, cyc);
        float pinkBand = pow(0.5 + 0.5 * sin(vUv.x * 0.043 - 1.7 + uPhase), 2.0);
        col = mix(col, uColC, pinkBand * 0.55);
        // Inti memutih menyala, paling terang di tengah aliran.
        col = mix(col, vec3(1.0), uCore * (0.42 + 0.52 * fres));
        // Pita energi yang mengalir sepanjang garis + riak halus melingkar.
        float flow = pow(0.5 + 0.5 * sin((vUv.x - uTime * uFlow) * 1.3 + uPhase), 3.0);
        float ripple = pow(
          0.5 + 0.5 * sin(vUv.x * 2.9 - uTime * uFlow * 2.1 + sin(vUv.y * 6.2831) * 1.4),
          4.0
        );
        float pulse = 0.92 + 0.08 * sin(uTime * 1.4 + uPhase + vUv.x * 0.06);
        float brightness = (0.85 + 0.32 * flow * (0.35 + 0.65 * uCore) + 0.1 * ripple) * pulse;
        float alpha = uOpacity * soft * pulse * (0.82 + 0.28 * flow);
        // Aliran memudar halus ke kejauhan angkasa, tidak pernah
        // terlihat berhenti/menipis jadi ujung di dalam frame.
        alpha *= 1.0 - smoothstep(230.0, 430.0, vDepth);
        gl_FragColor = vec4(col * brightness, alpha);
      }
    `;

    const makeEnergyMaterial = (
      palette: EnergyPalette,
      opacity: number,
      core: number,
      flowSpeed: number,
    ): THREE.ShaderMaterial => {
      const mat = new THREE.ShaderMaterial({
        vertexShader: energyVertex,
        fragmentShader: energyFragment,
        uniforms: {
          uTime: { value: 0 },
          uOpacity: { value: opacity },
          uFlow: { value: flowSpeed },
          uPhase: { value: Math.random() * Math.PI * 2 },
          uCore: { value: core },
          uColA: { value: new THREE.Color(palette.a) },
          uColB: { value: new THREE.Color(palette.b) },
          uColC: { value: new THREE.Color(palette.c) },
        },
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      });
      energyMats.push(mat);
      return mat;
    };

    // Tabung dengan radius organik: menipis memudar di kedua ujung
    // (ujung branch menyatu ke garis utama seperti akar petir) dan
    // berdenyut halus sepanjang aliran, bukan pipa kaku berdiameter tetap.
    const energyTubeGeometry = (
      curve: THREE.CatmullRomCurve3,
      radius: number,
      tubular = 260,
      radial = 14,
      taperStart = true,
      taperEnd = true,
    ): THREE.BufferGeometry => {
      const length = curve.getLength();
      const frames = curve.computeFrenetFrames(tubular, false);
      const phase = Math.random() * Math.PI * 2;
      const positions: number[] = [];
      const normals: number[] = [];
      const uvs: number[] = [];
      const indices: number[] = [];
      const smooth = (x: number) => {
        const t = THREE.MathUtils.clamp(x, 0, 1);
        return t * t * (3 - 2 * t);
      };
      for (let i = 0; i <= tubular; i++) {
        const u = i / tubular;
        const p = curve.getPointAt(u);
        const normal = frames.normals[Math.min(i, tubular)]!;
        const binormal = frames.binormals[Math.min(i, tubular)]!;
        // Garis utama tidak menipis di ujung: alirannya membentang keluar
        // frame di kedua sisi seolah tak berujung. Branch tetap menipis
        // supaya menyatu ke garis utama seperti akar petir.
        const taper = Math.max(
          0.015,
          (taperStart ? smooth(u / 0.1) : 1) * (taperEnd ? smooth((1 - u) / 0.1) : 1),
        );
        const wobble =
          1 + 0.06 * Math.sin(u * length * 0.5 + phase) + 0.03 * Math.sin(u * length * 1.6 + phase * 2);
        const r = radius * taper * wobble;
        for (let j = 0; j <= radial; j++) {
          const theta = (j / radial) * Math.PI * 2;
          const dir = normal
            .clone()
            .multiplyScalar(Math.cos(theta))
            .addScaledVector(binormal, Math.sin(theta));
          positions.push(p.x + dir.x * r, p.y + dir.y * r, p.z + dir.z * r);
          normals.push(dir.x, dir.y, dir.z);
          uvs.push(u * length, j / radial);
        }
      }
      for (let i = 0; i < tubular; i++) {
        for (let j = 0; j < radial; j++) {
          const a = i * (radial + 1) + j;
          const b = a + radial + 1;
          indices.push(a, b, a + 1, b, b + 1, a + 1);
        }
      }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
      geo.setAttribute("normal", new THREE.Float32BufferAttribute(normals, 3));
      geo.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
      geo.setIndex(indices);
      return geo;
    };

    const addEnergyStream = (
      curve: THREE.CatmullRomCurve3,
      radius: number,
      palette: EnergyPalette,
      opts: {
        particles?: number;
        tendrils?: number;
        flowSpeed?: number;
        intensity?: number;
        noTaper?: boolean;
        noTaperStart?: boolean;
        focusU?: number;
        particleSpan?: [number, number];
      } = {},
    ) => {
      const flowSpeed = opts.flowSpeed ?? 2.6;
      const intensity = opts.intensity ?? 1;
      const length = curve.getLength();
      // Skala serat/partikel mengikuti ketebalan aliran, dibatasi supaya
      // sungai yang gemuk tidak menelan poster dengan petir raksasa.
      const fatScale = Math.min(radius / 0.52, 1.5);

      // Lapisan sungai energi yang gemuk seperti referensi Loki: kabut
      // luar lebar -> glow tengah -> glow dalam -> inti putih lebar
      // menyala. Semua additive, tepinya memudar seperti kabut.
      const layers: { r: number; opacity: number; core: number; order: number }[] = [
        { r: radius * 3.6, opacity: 0.08 * intensity, core: 0, order: 1 },
        { r: radius * 2.4, opacity: 0.14 * intensity, core: 0.12, order: 2 },
        { r: radius * 1.5, opacity: 0.27 * intensity, core: 0.35, order: 3 },
        { r: radius * 0.85, opacity: 0.98 * intensity, core: 1, order: 4 },
      ];
      const tubular = Math.round(THREE.MathUtils.clamp(length * 0.9, 260, 560));
      for (const layer of layers) {
        const mesh = new THREE.Mesh(
          energyTubeGeometry(curve, layer.r, tubular, 14, !opts.noTaper && !opts.noTaperStart, !opts.noTaper),
          makeEnergyMaterial(palette, layer.opacity, layer.core, flowSpeed),
        );
        mesh.renderOrder = layer.order;
        scene.add(mesh);
      }

      // Material serat/filamen dalam 3 ember fase supaya kelipnya tidak
      // serentak; warnanya pucat kebiruan-ungu-pink seperti petir referensi.
      const tendrilColors = ["#e0e7ff", "#c4b5fd", "#ddd6fe"];
      const tendrilMats = tendrilColors.map((color, i) => {
        const mat = new THREE.MeshBasicMaterial({
          color: new THREE.Color(color),
          transparent: true,
          opacity: 0.15,
          depthWrite: false,
          blending: THREE.AdditiveBlending,
          fog: true,
        });
        flickerMats.push({ mat, base: 0.15 * intensity, phase: i * 2.1 + Math.random() * 2, speed: 1.6 + i * 0.5 });
        return mat;
      });

      // Serat petir: cabang tipis bergerigi yang menyebar keluar dari
      // aliran lalu memudar, sebagian bercabang lagi seperti akar.
      const tendrilCount = opts.tendrils ?? 8;
      const addTendril = (start: THREE.Vector3, dir: THREE.Vector3, len: number, thick: number, bucket: number, depth: number) => {
        const steps = 7;
        const pts: THREE.Vector3[] = [start.clone()];
        const pos = start.clone();
        const heading = dir.clone();
        for (let s = 1; s <= steps; s++) {
          heading.x += gauss() * 0.34;
          heading.y += gauss() * 0.34;
          heading.z += gauss() * 0.18;
          heading.normalize();
          pos.addScaledVector(heading, (len / steps) * (1 - s / (steps * 2.4)));
          pts.push(pos.clone());
        }
        const tendrilCurve = new THREE.CatmullRomCurve3(pts);
        const mesh = new THREE.Mesh(
          energyTubeGeometry(tendrilCurve, thick, 28, 5),
          tendrilMats[bucket % tendrilMats.length]!,
        );
        mesh.renderOrder = 3;
        scene.add(mesh);
        if (depth === 0 && Math.random() < 0.12) {
          const forkAt = pts[3]!;
          const forkDir = heading
            .clone()
            .add(new THREE.Vector3(gauss() * 0.9, gauss() * 0.9, gauss() * 0.3))
            .normalize();
          addTendril(forkAt, forkDir, len * 0.45, thick * 0.6, bucket + 1, 1);
        }
      };
      for (let i = 0; i < tendrilCount; i++) {
        // Aliran yang sangat panjang (garis utama tak berujung) seratnya
        // dipadatkan di wilayah tengah yang terlihat, sisanya menyebar
        // sampai keluar frame supaya ujungnya tetap hidup.
        const focusU = opts.focusU ?? 0.5;
        const sigma = THREE.MathUtils.clamp(95 / length, 0.03, 0.2);
        const u =
          length > 240 && Math.random() < 0.85
            ? THREE.MathUtils.clamp(focusU + gauss() * sigma, 0.01, 0.99)
            : 0.03 + Math.random() * 0.94;
        const p = curve.getPointAt(u);
        const tangent = curve.getTangentAt(u);
        const perp = new THREE.Vector3(-tangent.y, tangent.x, 0).normalize();
        const side = Math.random() < 0.5 ? 1 : -1;
        const dir = perp
          .multiplyScalar(side)
          .addScaledVector(tangent, gauss() * 0.55)
          .add(new THREE.Vector3(0, 0, gauss() * 0.35))
          .normalize();
        const len = (0.9 + Math.random() * 1.3) * fatScale;
        addTendril(p, dir, len, 0.022 * fatScale + 0.008, i, 0);
      }

      // Filamen energi yang mengalir sejajar inti, melilit longgar dan
      // tidak beraturan — bukan kepang rapi.
      const filamentCount = radius > 0.8 ? 2 : 1;
      for (let f = 0; f < filamentCount; f++) {
        const phase = Math.random() * Math.PI * 2;
        const ampPhase = Math.random() * Math.PI * 2;
        const pts: THREE.Vector3[] = [];
        const samples = Math.round(THREE.MathUtils.clamp(length * 0.55, 110, 340));
        const frames = curve.computeFrenetFrames(samples, false);
        for (let i = 0; i <= samples; i++) {
          const u = i / samples;
          const p = curve.getPointAt(u);
          const normal = frames.normals[Math.min(i, samples)]!;
          const binormal = frames.binormals[Math.min(i, samples)]!;
          const theta = u * length * 0.32 + phase + Math.sin(u * 22 + phase) * 0.7;
          const taper = Math.min(1, Math.min(u, 1 - u) * 16);
          const amp = radius * (0.72 + 0.34 * Math.sin(u * length * 0.21 + ampPhase)) * taper;
          pts.push(
            p
              .clone()
              .addScaledVector(normal, Math.cos(theta) * amp)
              .addScaledVector(binormal, Math.sin(theta) * amp),
          );
        }
        const filamentCurve = new THREE.CatmullRomCurve3(pts);
        const mesh = new THREE.Mesh(
          energyTubeGeometry(
            filamentCurve,
            0.026 * fatScale + 0.01,
            Math.round(THREE.MathUtils.clamp(length * 0.8, 200, 560)),
            5,
          ),
          tendrilMats[f % tendrilMats.length]!,
        );
        mesh.renderOrder = 3;
        scene.add(mesh);
      }

      // Kabut cahaya halus di sepanjang aliran, satu warna putih-ungu.
      const mistColors = [palette.a, palette.b, palette.c];
      // Kabut tetap rapat walau alirannya membentang jauh keluar frame.
      const mistStep = THREE.MathUtils.clamp(length / 14, 9, 18);
      for (let d = mistStep * 0.5; d < length; d += mistStep) {
        if (Math.abs(curve.getPointAt(d / length).x) > 215) continue;
        const base = (0.028 + Math.random() * 0.025) * intensity;
        const mat = new THREE.SpriteMaterial({
          map: dot,
          color: new THREE.Color(mistColors[Math.floor(d / mistStep) % mistColors.length]!),
          transparent: true,
          depthWrite: false,
          opacity: base,
          blending: THREE.AdditiveBlending,
          fog: false,
        });
        const sprite = new THREE.Sprite(mat);
        sprite.scale.set(radius * (7 + Math.random() * 3), radius * (4 + Math.random() * 2), 1);
        sprite.position.copy(curve.getPointAt(d / length));
        sprite.renderOrder = 1;
        scene.add(sprite);
        mistSprites.push({ mat, base, phase: Math.random() * Math.PI * 2 });
      }

      // Partikel cahaya yang mengalir mengikuti aliran, sedikit menyebar
      // di dalam sungai energinya.
      const particleColors = ["#ffffff", "#e0e7ff", "#ddd6fe", "#c4b5fd"];
      const count = opts.particles ?? 8;
      for (let i = 0; i < count; i++) {
        const base = 0.35 + Math.random() * 0.3;
        const mat = new THREE.SpriteMaterial({
          map: dot,
          color: new THREE.Color(particleColors[i % particleColors.length]!),
          transparent: true,
          depthWrite: false,
          opacity: base,
          blending: THREE.AdditiveBlending,
          fog: false,
        });
        const sprite = new THREE.Sprite(mat);
        sprite.scale.setScalar((0.16 + Math.random() * 0.32) * fatScale + 0.08);
        const [uMin, uMax] = opts.particleSpan ?? [0, 1];
        const offset = Math.random() * (uMax - uMin);
        sprite.position.copy(curve.getPointAt(uMin + offset));
        sprite.renderOrder = 5;
        scene.add(sprite);
        flowParticles.push({
          sprite,
          mat,
          curve,
          uMin,
          uSpan: uMax - uMin,
          offset,
          speed: (2.6 + Math.random() * 1.8) / Math.max(length, 1),
          dy: gauss() * radius * 1.15,
          dz: gauss() * radius * 0.9,
          base,
          phase: Math.random() * Math.PI * 2,
        });
      }
    };

    // Palet sungai energi tiap aliran, dipakai juga konektor poster
    // supaya cahaya poster menyatu dengan cahaya alirannya.
    // SATU warna untuk semua benang (permintaan Ruby): garis utama,
    // branch semesta lain, cabang luar waktu, dan konektor poster semua
    // sungai energi putih-ungu lembut yang sama persis, jadi seluruh
    // timeline terasa satu aliran yang menyatu. Perbedaan kanon/benang
    // dibaca dari badge poster dan filter UI, bukan dari warna garis.
    const STREAM_PALETTE: EnergyPalette = { a: "#93a5f5", b: "#a78bfa", c: "#c4b5fd" };
    const MAIN_PALETTE = STREAM_PALETTE;
    const FOX_PALETTE = STREAM_PALETTE;
    const FF_PALETTE = STREAM_PALETTE;
    const OUTSIDE_PALETTE = STREAM_PALETTE;

    // --- Garis utama: Sacred Timeline ---
    // Satu sungai energi GEMUK berpendar yang membentang dari ujung ke
    // ujung dan melampaui tepi viewport di kedua sisi (x -800..800, memudar ke angkasa,
    // jauh di luar jangkauan kamera terjauh), seolah tak berujung dan
    // tidak terbatas panjangnya. Sedikit bergelombang hidup seperti
    // referensi, dan tidak menipis di ujung mana pun.
    const mainCurve = new THREE.CatmullRomCurve3(
      Array.from({ length: 201 }, (_, i) => {
        const x = -800 + (1600 * i) / 200;
        return new THREE.Vector3(x, TIMELINE_Y + Math.sin(i * 0.3) * 0.24, -0.9);
      }),
    );
    addEnergyStream(mainCurve, 1.05, MAIN_PALETTE, {
      particles: 46,
      tendrils: 6,
      flowSpeed: 3.0,
      noTaper: true,
      focusU: 0.5,
      particleSpan: [0.36, 0.64],
    });

    // --- Branch: hanya SEGMENT lengkungan, bukan rel sejajar (1A) ---
    // Di luar segmen branch hanya ada satu garis utama yang dominan.
    // Tiap branch menyimpang dari garis utama (atau masuk dari kiri
    // sebagai semesta sendiri), melengkung membawa posternya, lalu
    // menyambung kembali di titik karakternya menyeberang; kedua
    // ujungnya menipis menyatu seperti akar petir.
    const curveOf = (pts: [number, number][], z = -1.1) =>
      new THREE.CatmullRomCurve3(pts.map(([x, y]) => new THREE.Vector3(x, y, z)), false, "catmullrom", 0.35);

    // Branch Fox (2A): semesta X-Men mulai dari KIRI sebagai dunia
    // terpisah — lengkungannya masuk memudar dari tepi kiri, melewati
    // X-Men '97, X-Men (2000), sekuelnya, dan Deadpool/Logan urut di
    // branch-nya, lalu melengkung turun menyambung ke garis utama tepat
    // di Deadpool & Wolverine. Puncaknya menyentuh red line incursion
    // (y = 21) karena semesta Fox penyimpangannya paling jauh.
    // Tingginya berubah-ubah membentuk
    // busur, bukan garis sejajar di atas garis utama.
    const dpwX = mainX("dpw");
    const foxCurve = curveOf([
      [-196, 10], [-178, 16], [-156, 19], [-138, 20.2], [-120, 20.6],
      [-102, 20.6], [-78, 19.6], [-52, 18], [-26, 15.5], [-6, 12],
      [14, 8], [30, 4.2], [dpwX - 4, 1.3], [dpwX + 3, 0.15],
    ]);
    addEnergyStream(foxCurve, 0.55, FOX_PALETTE, {
      particles: 16,
      tendrils: 2,
      intensity: 0.9,
    });

    // Segmen Wade: untaian kedua yang memisah dari lengkungan Fox saat
    // turun, lalu menyatu ke garis utama di Deadpool & Wolverine —
    // Wade menyeberang membawa Wolverine varian bersamanya.
    const wadeCurve = curveOf([
      [-14, 10], [-2, 6], [14, 3.2], [32, 1.2], [dpwX + 3, 0.1],
    ]);
    addEnergyStream(wadeCurve, 0.4, STREAM_PALETTE, {
      particles: 5,
      tendrils: 2,
      intensity: 0.88,
    });

    // Branch Fantastic Four: segmen pendek di bawah garis utama saja.
    // Menyimpang sesudah era Brave New World/Born Again, melengkung
    // turun dalam sampai menyentuh red line incursion (y = -21) karena
    // Bumi-828 penyimpangannya jauh, membawa posternya, lalu menyambung
    // lagi menjelang Doomsday saat kapal mereka masuk ke MCU. Tidak ada
    // lagi garis bawah yang berjalan sejajar sepanjang peta.
    const ffCurve = curveOf([
      [98, -0.1], [104, -2], [108, -8], [114, -15], [120, -19.5],
      [126, -20.6], [132, -19], [137, -13], [140, -6], [143, -1.5],
      [147, -0.15],
    ]);
    addEnergyStream(ffCurve, 0.55, FF_PALETTE, {
      particles: 10,
      tendrils: 3,
      intensity: 0.9,
    });

    // Branch Spider-Man Tobey (atas, membawa poster Raimi di puncaknya)
    // dan Andrew (bawah): dua segmen pendek yang menyimpang dari garis
    // utama lalu menyentuhnya lagi tepat di No Way Home.
    const spideyX = mainX("nowayhome");
    const tobeyCurve = curveOf(
      [
        [spideyX - 14, 0.1], [spideyX - 8, 2.2], [spideyX - 4, 9], [spideyX, 14.5],
        [spideyX + 4, 9], [spideyX + 8, 2.2], [spideyX + 14, 0.1],
      ],
      -1.0,
    );
    addEnergyStream(tobeyCurve, 0.42, STREAM_PALETTE, {
      particles: 6,
      tendrils: 2,
      intensity: 0.88,
    });
    const andrewCurve = curveOf(
      [
        [spideyX - 13, -0.1], [spideyX - 7.5, -2.4], [spideyX - 4, -8.5], [spideyX, -13.5],
        [spideyX + 4, -8.5], [spideyX + 7.5, -2.4], [spideyX + 13, -0.1],
      ],
      -1.0,
    );
    addEnergyStream(andrewCurve, 0.42, STREAM_PALETTE, {
      particles: 6,
      tendrils: 2,
      intensity: 0.88,
    });

    // Branch animasi/semesta lain di era asal cabangnya: Friendly
    // Neighborhood (era Homecoming) dan Zombies (era Infinity War),
    // keduanya segmen pendek yang menyimpang lalu menyambung lagi.
    const branchArc = (cx: number, depth: number, palette: EnergyPalette) => {
      const arc = curveOf([
        [cx - 11, -0.1], [cx - 6.5, depth * 0.28], [cx - 3.5, depth * 0.78], [cx, depth],
        [cx + 3.5, depth * 0.78], [cx + 6.5, depth * 0.28], [cx + 11, -0.1],
      ], -1.05);
      addEnergyStream(arc, 0.44, palette, { particles: 6, tendrils: 2, intensity: 0.88 });
    };
    branchArc(mainX("homecoming"), -14, STREAM_PALETTE);
    branchArc(mainX("infinitywar"), -17.5, STREAM_PALETTE);
    // Helstrom: bukan MCU, kontinuitas sendiri — segmen kecil terpisah
    // di era blip (~2020) yang tidak menyambung ke mana pun.
    addEnergyStream(
      curveOf([
        [yearToX(2020) - 10, -5.5], [yearToX(2020) - 5, -10.5],
        [yearToX(2020), -13.5], [yearToX(2020) + 5, -10.5],
        [yearToX(2020) + 10, -5.5],
      ], -1.05),
      0.4, STREAM_PALETTE, { particles: 5, tendrils: 2, intensity: 0.8 },
    );

    // Cabang khusus DI LUAR WAKTU: segmen sewarna yang berangkat
    // dari titik Endgame tempat Loki kabur, melengkung melewati poster
    // Loki dan What If...?, lalu memudar ke angkasa — tidak menyambung
    // balik ke garis utama dan bukan branch semesta lain, karena
    // TVA/Watcher memang berada di luar waktu.
    const endgameX = mainX("endgame");
    const outsideCurve = curveOf([
      [endgameX - 7, 0.1], [endgameX - 3, 1.6], [endgameX - 0.8, 5.5],
      [endgameX, 12.5], [endgameX + 6.1, 13.2], [endgameX + 12.2, 12.5],
      [endgameX + 17, 13.8], [endgameX + 22, 16.5],
    ], -1.05);
    addEnergyStream(outsideCurve, 0.5, OUTSIDE_PALETTE, {
      particles: 8,
      tendrils: 3,
      intensity: 0.95,
    });

    // Label garis utama dan tiap branch, supaya logikanya kebaca di peta.
    const addStrandLabel = (text: string, color: string, x: number, y: number, scale = 1, z = -0.6, opacity = 0.72) => {
      const canvas = document.createElement("canvas");
      canvas.width = 1100;
      canvas.height = 110;
      const g = canvas.getContext("2d")!;
      g.fillStyle = "rgba(0,0,0,0.32)";
      g.beginPath();
      g.roundRect(6, 6, canvas.width - 12, canvas.height - 12, 24);
      g.fill();
      g.textAlign = "center";
      g.fillStyle = color;
      g.font = "800 44px Archivo, system-ui, sans-serif";
      g.fillText(text, 550, 72);
      const tex = new THREE.CanvasTexture(canvas);
      tex.colorSpace = THREE.SRGBColorSpace;
      const sprite = new THREE.Sprite(
        new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false, opacity }),
      );
      sprite.scale.set(24 * scale, 2.4 * scale, 1);
      sprite.position.set(x, y, z);
      // Di atas glow aliran, supaya teksnya tidak tenggelam cahaya.
      sprite.renderOrder = 9;
      scene.add(sprite);
    };
    // Label garis utama duduk di atas aliran gemuknya di segmen kiri
    // sebelum Captain America, tempat alirannya membentang keluar frame.
    addStrandLabel("SACRED TIMELINE · KRONOLOGIS 1943—2028", "#ddd6fe", -182, 3.6, 0.58, 1.6);
    // Label tiap segmen branch duduk di dekat lengkungannya sendiri:
    // Fox di atas busur kirinya, Fantastic Four di bawah segmennya,
    // Tobey/Andrew di bawah segmen No Way Home, luar waktu di bawah
    // lengkungannya.
    addStrandLabel("BRANCH FOX · SEMESTA X-MEN & WADE", "#ddd6fe", -129, 34.5, 0.66);
    addStrandLabel("BRANCH FANTASTIC FOUR · BUMI-828", "#ddd6fe", 126, -31.5, 0.62);
    addStrandLabel("SPIDER-MAN TOBEY · ANDREW", "#ddd6fe", spideyX, -17.8, 0.5);
    addStrandLabel("DI LUAR WAKTU · LOKI & WHAT IF...?", "#ddd6fe", endgameX + 6.1, 8.6, 0.52);
    // Tanda kejadian barengan duduk di titik waktu bersamanya di garis
    // utama, di antara poster yang ditumpuk di atas dan bawahnya.
    for (const group of CONCURRENT_GROUPS) {
      addStrandLabel(group.label, "#ddd6fe", concurrentX(group.ids), 0, 0.5, 1.8);
    }

    // --- Red line incursion (2A) ---
    // Garis batas merah tipis putus-putus sejajar garis utama di kedua
    // sisi: jarak branch dari garis utama = tingkat penyimpangannya,
    // dan branch yang menyentuh/melewati garis ini (Fox di atas,
    // Fantastic Four di bawah) rawan incursion — tabrakan antar-semesta.
    for (const sideSign of [1, -1]) {
      for (const [opacity, z] of [[0.55, -1.2], [0.16, -1.25]] as const) {
        const geo = new THREE.BufferGeometry().setFromPoints([
          new THREE.Vector3(-800, sideSign * RED_LINE_Y, z),
          new THREE.Vector3(800, sideSign * RED_LINE_Y, z),
        ]);
        const line = new THREE.Line(
          geo,
          new THREE.LineDashedMaterial({
            color: new THREE.Color("#f87171"),
            transparent: true,
            opacity,
            dashSize: 3,
            gapSize: 2,
            depthWrite: false,
          }),
        );
        line.computeLineDistances();
        line.renderOrder = 2;
        scene.add(line);
      }
    }
    addStrandLabel("RED LINE · BATAS INCURSION", "#fca5a5", -160, RED_LINE_Y + 2.4, 0.5);
    addStrandLabel("RED LINE · BATAS INCURSION", "#fca5a5", 105, -RED_LINE_Y - 2.4, 0.5);

    // --- Penanda era (4A) ---
    // Tanda vertikal samar dari red line bawah ke garis utama plus label
    // era, supaya jarak proporsional tahunnya kebaca: renggang di awal
    // (1943-1995-2010), rapat di akhir (2024-2028).
    for (const era of ERA_MARKERS) {
      const geo = new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(era.x, -RED_LINE_Y, -1.3),
        new THREE.Vector3(era.x, -1.6, -1.3),
      ]);
      const tick = new THREE.Line(
        geo,
        new THREE.LineDashedMaterial({
          color: new THREE.Color("#c4b5fd"),
          transparent: true,
          opacity: 0.16,
          dashSize: 1.6,
          gapSize: 1.4,
          depthWrite: false,
        }),
      );
      tick.computeLineDistances();
      tick.renderOrder = 1;
      scene.add(tick);
      addStrandLabel(era.label, "#c4b5fd", era.x, -RED_LINE_Y - 3.6, 0.5, -0.6, 0.55);
    }

    // --- Sub-branch di titik reset (3A), tetap satu warna, lebih tipis ---
    // Days of Future Past mereset timeline Fox: cabang lamanya memudar
    // menyeberangi red line lalu hilang, cabang barunya yang lanjut.
    addEnergyStream(
      curveOf([[-120, 20.6], [-110, 23.5], [-98, 25.5], [-86, 26]]),
      0.26, STREAM_PALETTE,
      { particles: 3, tendrils: 0, intensity: 0.4, noTaperStart: true },
    );
    addStrandLabel("CABANG LAMA MEMUDAR · RESET DOFP", "#ddd6fe", -112, 28.8, 0.42, -0.6, 0.6);
    // Wade mengubah masa lalunya (post-credits Deadpool 2): lengkungan
    // kecil yang memisah dari branch Fox lalu menyambung lagi.
    addEnergyStream(
      curveOf([[-102, 20.6], [-96, 23.8], [-89, 24.2], [-82, 19.8]]),
      0.24, STREAM_PALETTE,
      { particles: 3, tendrils: 0, intensity: 0.7 },
    );
    addStrandLabel("WADE MENGUBAH MASA LALU", "#ddd6fe", -88, 27.2, 0.42, -0.6, 0.6);
    // What If...? tiap episode/kelompok adalah sub-branch sendiri yang
    // mengintip dari luar waktu.
    const whatifDot = dotPosition("whatif");
    for (const [ex, ey] of [[33, 19.5], [40, 20.8], [48, 19.8]] as const) {
      addEnergyStream(
        curveOf([
          [whatifDot.x, whatifDot.y],
          [(whatifDot.x + ex) / 2, (whatifDot.y + ey) / 2 + 1.6],
          [ex, ey],
        ]),
        0.2, STREAM_PALETTE,
        { particles: 2, tendrils: 0, intensity: 0.65, noTaperStart: true },
      );
    }

    // --- Loki memegang semua cabang ---
    // Semua untaian branch BERMUARA ke satu titik pegangan di tepi bawah
    // poster Loki — seperti tangannya menggenggam semua benang di akhir
    // serialnya. Untaian lebih tebal, mengalir masuk ke titik itu, ada
    // bola cahaya di genggamannya dan halo besar di belakang posternya
    // yang diperbesar, jadi Loki terbaca sebagai titik fokus peta.
    const lokiPos = positions.get("loki")!;
    const lokiHaloMat = new THREE.SpriteMaterial({
      map: dot,
      color: new THREE.Color("#fde68a"),
      transparent: true,
      depthWrite: false,
      opacity: 0.3,
      blending: THREE.AdditiveBlending,
      fog: false,
    });
    const lokiHalo = new THREE.Sprite(lokiHaloMat);
    lokiHalo.scale.set(23, 23, 1);
    lokiHalo.position.set(lokiPos.x, lokiPos.y, -0.5);
    lokiHalo.renderOrder = 2;
    scene.add(lokiHalo);
    mistSprites.push({ mat: lokiHaloMat, base: 0.3, phase: 0 });
    // Titik genggaman: tepat di tepi bawah poster Loki yang diperbesar
    // (poster w 5,6 x h 8,4, jadi tepi bawahnya di lokiPos.y - 4,2).
    const grip = { x: lokiPos.x, y: lokiPos.y - 4.0 };
    const gripStrand = (pts: [number, number][], finger = 0) => {
      // Semua untaian berangkat dari titik genggaman yang sama, digeser
      // sedikit seperti jari-jari yang memegang benang berbeda.
      addEnergyStream(
        curveOf([[grip.x + finger, grip.y], ...pts], -0.55),
        0.3, STREAM_PALETTE,
        { particles: 7, tendrils: 2, intensity: 1.05, noTaperStart: true },
      );
    };
    const foxDot = dotPosition("xmen-sequels");
    const raimiDot = dotPosition("raimi");
    const zombiesDot = dotPosition("zombies");
    const yfnDot = dotPosition("yfnspidey");
    const ffDot = dotPosition("ff");
    const helstromDot = dotPosition("helstrom");
    // Ke branch Fox (jauh di kiri atas, menyentuh red line).
    gripStrand([[grip.x - 16, grip.y + 3.5], [-30, 19], [-70, 20.4], [foxDot.x, foxDot.y]], -1.1);
    // Ke branch Tobey di No Way Home.
    gripStrand([[grip.x + 9, grip.y + 1.5], [raimiDot.x - 4, raimiDot.y + 1.5], [raimiDot.x, raimiDot.y]], 1.1);
    // Ke branch Andrew di bawah No Way Home.
    gripStrand([[grip.x + 5, grip.y - 5], [raimiDot.x - 6, -8], [raimiDot.x, -13.5]], 0.55);
    // Ke branch Zombies dan Friendly Neighborhood di bawah garis utama.
    gripStrand([[grip.x - 6, grip.y - 6], [zombiesDot.x + 8, -10], [zombiesDot.x, zombiesDot.y]], -0.55);
    gripStrand([[grip.x - 10, grip.y - 4], [yfnDot.x + 14, -9], [yfnDot.x, yfnDot.y]], -0.85);
    // Ke branch Fantastic Four (jauh di kanan bawah, menyentuh red line).
    gripStrand([[grip.x + 22, grip.y + 6], [80, 17], [112, 2], [ffDot.x, ffDot.y + 6], [ffDot.x, ffDot.y]], 1.4);
    // Ke segmen Helstrom dan turun ke Sacred Timeline sendiri, jadi
    // garis utama pun kelihatan ikut dipegang Loki.
    gripStrand([[grip.x - 3, grip.y - 5.5], [helstromDot.x + 4, -9], [helstromDot.x, helstromDot.y]], -0.25);
    gripStrand([[grip.x, grip.y - 4.5], [grip.x, 4], [grip.x, 0.4]], 0);
    // Bola cahaya di titik genggaman, tempat semua benang bertemu.
    const gripGlowMat = new THREE.SpriteMaterial({
      map: dot,
      color: new THREE.Color("#fef3c7"),
      transparent: true,
      depthWrite: false,
      opacity: 0.85,
      blending: THREE.AdditiveBlending,
      fog: false,
    });
    const gripGlow = new THREE.Sprite(gripGlowMat);
    gripGlow.scale.set(6.2, 6.2, 1);
    gripGlow.position.set(grip.x, grip.y, 0.4);
    gripGlow.renderOrder = 7;
    scene.add(gripGlow);
    mistSprites.push({ mat: gripGlowMat, base: 0.85, phase: 1.3 });
    addStrandLabel("LOKI MEMEGANG SEMUA CABANG", "#fde68a", grip.x, lokiPos.y + 7.6, 0.68, 1.2, 0.95);

    // --- Garis korelasi antar-film: hanya muncul saat node dipilih ---
    const edgeMats: { from: string; to: string; mat: THREE.MeshBasicMaterial }[] = [];
    const connectedTo = new Map<string, Set<string>>();
    for (const node of NODES) {
      for (const c of node.connects) {
        if (!positions.has(c.to)) continue;
        if (!connectedTo.has(node.id)) connectedTo.set(node.id, new Set());
        if (!connectedTo.has(c.to)) connectedTo.set(c.to, new Set());
        connectedTo.get(node.id)!.add(c.to);
        connectedTo.get(c.to)!.add(node.id);
        const a = positions.get(node.id)!.clone().add(new THREE.Vector3(0, 0, 0.8));
        const b = positions.get(c.to)!.clone().add(new THREE.Vector3(0, 0, 0.8));
        const mid = a.clone().add(b).multiplyScalar(0.5);
        mid.y += (mid.y >= 0 ? 1 : -1) * (3.5 + Math.abs(b.x - a.x) * 0.1);
        const curve = new THREE.QuadraticBezierCurve3(a, mid, b);
        const geo = new THREE.TubeGeometry(curve, 56, 0.045, 6, false);
        const mat = new THREE.MeshBasicMaterial({
          color: new THREE.Color("#c4b5fd"),
          transparent: true,
          opacity: 0,
          depthWrite: false,
        });
        const mesh = new THREE.Mesh(geo, mat);
        mesh.visible = false;
        mesh.renderOrder = 8;
        scene.add(mesh);
        edgeMats.push({ from: node.id, to: c.to, mat });
        // Simpan mesh-nya di material supaya tick bisa menyalakan/mematikan.
        mat.userData.mesh = mesh;
      }
    }

    // --- Node: poster tegak menyatu ke aliran, tanpa titik node ---
    const groups: NodeGroup[] = [];
    const pickables: THREE.Object3D[] = [];
    NODES.forEach((node) => {
      const group = new THREE.Group();
      group.position.copy(positions.get(node.id)!);
      const billboard = new THREE.Group();
      group.add(billboard);
      const big = node.kind === "doomsday";
      const w = big ? 5.4 : node.id === "loki" ? 5.6 : 4.1;
      const h = w * 1.5;
      const posterY = 0;
      const side = nodeSide(node.id);
      const isFox = ["xmen2000", "xmen-sequels", "deadpool-trilogy", "raimi", "xmen97", "yfnspidey", "zombies"].includes(node.id);
      const isOutside = isOutsideTime(node.id);
      const accent =
        node.kind === "anchor" ? "#8fbc9f" : node.kind === "doomsday" ? "#e0e7ff" : "#b3bdf0";

      // Poster menyatu dengan aliran: glow lembut di belakang poster
      // berwarna campuran aksen benang dan cahaya sungai, bingkai rim
      // yang lebih terasa, dan percik cahaya di tepi poster yang
      // menghadap aliran. Poster terasa lahir dari benangnya, bukan
      // tempelan terpisah.
      const palette = isOutside
        ? OUTSIDE_PALETTE
        : isFox
          ? FOX_PALETTE
          : node.id === "ff"
            ? FF_PALETTE
            : MAIN_PALETTE;
      const glowMat = new THREE.SpriteMaterial({
        map: dot,
        color: new THREE.Color(accent).lerp(new THREE.Color("#a78bfa"), 0.45),
        transparent: true,
        depthWrite: false,
        opacity: 0.18,
        blending: THREE.AdditiveBlending,
        fog: false,
      });
      const glow = new THREE.Sprite(glowMat);
      glow.scale.set(w * 1.9, h * 1.55, 1);
      glow.position.set(0, posterY, -0.28);
      glow.renderOrder = 2;
      billboard.add(glow);

      const frameMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(accent), transparent: true, opacity: 0.92 });
      const frame = new THREE.Mesh(new THREE.PlaneGeometry(w + 0.24, h + 0.24), frameMat);
      frame.position.set(0, posterY, -0.03);
      frame.renderOrder = 5;
      billboard.add(frame);

      const posterMat = new THREE.MeshBasicMaterial({ map: loadTex(node.poster), transparent: true });
      const poster = new THREE.Mesh(new THREE.PlaneGeometry(w, h), posterMat);
      poster.position.set(0, posterY, 0);
      poster.renderOrder = 6;
      poster.userData.nodeId = node.id;
      billboard.add(poster);
      pickables.push(poster);

      const mats: NodeGroup["mats"] = [
        { mat: posterMat, base: 1 },
        { mat: frameMat, base: 0.92 },
        { mat: glowMat, base: 0.18 },
      ];
      const connectorMats: NodeGroup["connectorMats"] = [];

      // Konektor serat energi halus dari aliran ke tepi poster:
      // tabung energi melengkung (inti putih + glow) sepalet dengan
      // alirannya, plus dua filamen tipis di sisinya. Bukan garis
      // penghubung kurus — poster dan benang benar-benar menyatu.
      const nodePos = positions.get(node.id)!;
      const dotPos = dotPosition(node.id);
      const stemEnd = dotPos.y - nodePos.y; // relatif ke pusat poster
      const stemStart = posterY - side * (h / 2);
      const startX = dotPos.x - nodePos.x;
      const sway = groups.length % 2 === 0 ? 0.16 : -0.16;
      const connectorCurve = (xOff: number) =>
        new THREE.CatmullRomCurve3([
          new THREE.Vector3(startX + xOff * 0.4, stemEnd, -0.55),
          new THREE.Vector3(
            startX * 0.6 + sway * 0.4 + xOff,
            stemEnd + (stemStart - stemEnd) * 0.35,
            -0.38,
          ),
          new THREE.Vector3(
            sway * -0.35 + xOff * 0.8,
            stemEnd + (stemStart - stemEnd) * 0.7,
            -0.2,
          ),
          new THREE.Vector3(xOff * 0.35, stemStart + side * 0.32, -0.04),
        ]);
      const connectorLayers: { r: number; opacity: number; core: number }[] = [
        { r: 0.24, opacity: 0.16, core: 0.2 },
        { r: 0.1, opacity: 0.72, core: 0.9 },
      ];
      for (const layer of connectorLayers) {
        const mat = makeEnergyMaterial(palette, layer.opacity, layer.core, 2.2);
        const tube = new THREE.Mesh(
          energyTubeGeometry(connectorCurve(0), layer.r, 40, 10, false, false),
          mat,
        );
        tube.renderOrder = 4;
        group.add(tube);
        connectorMats.push({ mat, base: layer.opacity });
      }
      // Percik cahaya di tepi poster yang menghadap aliran, menjahit
      // poster ke glow sungai energinya.
      const splashMat = new THREE.SpriteMaterial({
        map: dot,
        color: new THREE.Color("#e0e7ff").lerp(new THREE.Color(accent), 0.35),
        transparent: true,
        depthWrite: false,
        opacity: 0.2,
        blending: THREE.AdditiveBlending,
        fog: false,
      });
      const splash = new THREE.Sprite(splashMat);
      splash.scale.set(2.5, 1.15, 1);
      splash.position.set(0, stemStart, 0.06);
      splash.renderOrder = 7;
      billboard.add(splash);
      mats.push({ mat: splashMat, base: 0.2 });

      // Foto karakter utama di dalam sudut poster, supaya tidak menabrak
      // poster tetangga di timeline yang rapih ini.
      node.characters.slice(0, 2).forEach((nc, ci) => {
        const ch = CHARACTERS[nc.id];
        if (!ch) return;
        const r = big ? 0.62 : 0.54;
        const ringMat = new THREE.MeshBasicMaterial({ color: new THREE.Color("#f5f5f5"), transparent: true, opacity: 0.9 });
        const ring = new THREE.Mesh(new THREE.CircleGeometry(r + 0.04, 40), ringMat);
        const faceMat = new THREE.MeshBasicMaterial({ map: loadTex(ch.img), transparent: true });
        const face = new THREE.Mesh(new THREE.CircleGeometry(r, 40), faceMat);
        const ox = ci === 0 ? -w / 2 + 0.52 : w / 2 - 0.52;
        const oy = posterY + (ci === 0 ? h / 2 - 0.52 : -h / 2 + 0.52);
        ring.position.set(ox, oy, 0.06);
        ring.renderOrder = 7;
        face.position.set(ox, oy, 0.09);
        face.renderOrder = 8;
        face.userData.nodeId = node.id;
        billboard.add(ring, face);
        pickables.push(face);
        mats.push({ mat: ringMat, base: 0.9 }, { mat: faceMat, base: 1 });
      });

      const initialVisited = stateRef.current.visited.has(node.id);
      const label = makeLabel(node, initialVisited);
      if (initialVisited && node.kind === "missed") {
        frameMat.color.set("#8fbc9f");
      }
      const labelBase: [number, number] = big ? [5.0, 2.07] : [4.1, 1.69];
      label.scale.set(labelBase[0], labelBase[1], 1);
      // Label di sisi luar poster (menjauhi garis) supaya tidak menabrak garis.
      // Poster dalam tumpukan barengan yang punya lapisan lagi di sisi
      // yang sama (Iron Man 2 di bawah Thor) labelnya lebih rapat ke
      // poster supaya tidak menabrak lapisan di atasnya.
      label.position.y = side * (big ? 5.5 : node.id === "ironman2" ? 3.9 : 4.85);
      label.renderOrder = 9;
      billboard.add(label);
      mats.push({ mat: label.material as THREE.SpriteMaterial, base: 1 });

      scene.add(group);

      groups.push({
        node,
        group,
        billboard,
        mats,
        frameMat,
        defaultFrameColor: accent,
        visitedRendered: initialVisited,
        label,
        labelBase,
        baseScale: 1,
        phase: groups.length * 0.83,
        connectorMats,
      });
    });

    // Kamera terbang
    let fly: { t: number; dur: number; fromP: THREE.Vector3; toP: THREE.Vector3; fromT: THREE.Vector3; toT: THREE.Vector3 } | null = null;
    flyRef.current = (id: string | null) => {
      const target = id ? positions.get(id) : undefined;
      const toT = target ? target.clone() : new THREE.Vector3(0, 0, 0);
      const toP = target
        ? target.clone().add(new THREE.Vector3(2.4, 1.2, 16))
        : HOME.clone();
      fly = {
        t: 0,
        dur: reduced ? 0.01 : 1.5,
        fromP: camera.position.clone(),
        toP,
        fromT: controls.target.clone(),
        toT,
      };
      controls.autoRotate = false;
    };

    // Interaksi klik (bedakan dari drag)
    const ray = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let downAt: { x: number; y: number } | null = null;
    let hoverId: string | null = null;

    const pick = (ev: PointerEvent): string | null => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((ev.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((ev.clientY - rect.top) / rect.height) * 2 + 1;
      ray.setFromCamera(pointer, camera);
      const hits = ray.intersectObjects(pickables, false);
      const hit = hits[0];
      return hit ? ((hit.object.userData.nodeId as string) ?? null) : null;
    };

    const onControlStart = () => {
      fly = null;
      controls.autoRotate = false;
    };
    controls.addEventListener("start", onControlStart);
    const onDown = (ev: PointerEvent) => {
      downAt = { x: ev.clientX, y: ev.clientY };
      fly = null;
      controls.autoRotate = false;
    };
    const onUp = (ev: PointerEvent) => {
      if (!downAt) return;
      const moved = Math.hypot(ev.clientX - downAt.x, ev.clientY - downAt.y);
      downAt = null;
      if (moved > 6) return;
      const id = pick(ev);
      if (id) stateRef.current.onSelect(id);
    };
    const onMove = (ev: PointerEvent) => {
      hoverId = pick(ev);
      renderer.domElement.style.cursor = hoverId ? "pointer" : "grab";
    };
    renderer.domElement.addEventListener("pointerdown", onDown);
    renderer.domElement.addEventListener("pointerup", onUp);
    renderer.domElement.addEventListener("pointermove", onMove);

    const resize = () => {
      const w = mount.clientWidth || 1;
      const h = mount.clientHeight || 1;
      renderer.setSize(w, h);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(mount);

    const clock = new THREE.Clock();
    let raf = 0;
    const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

    const tick = () => {
      raf = requestAnimationFrame(tick);
      const dt = Math.min(clock.getDelta(), 0.05);
      const t = clock.elapsedTime;
      const { selectedId: sel, visited: vis, activeThread: thread } = stateRef.current;

      if (fly) {
        fly.t += dt / fly.dur;
        const k = easeInOut(Math.min(fly.t, 1));
        camera.position.lerpVectors(fly.fromP, fly.toP, k);
        controls.target.lerpVectors(fly.fromT, fly.toT, k);
        if (fly.t >= 1) fly = null;
      }

      if (!reduced) {
        for (const galaxy of galaxies) galaxy.points.rotation.y += dt * galaxy.speed;
        for (const nebula of nebulas) nebula.mat.rotation += dt * nebula.spin;
        for (const orb of orbs) {
          orb.mat.opacity = orb.base * (0.72 + 0.28 * Math.sin(t * 0.7 + orb.phase));
        }
        for (const planet of planets) planet.mesh.rotation.y += dt * planet.speed;
        milkyWay.rotation.y += dt * 0.0022;
        milkyWay2.rotation.y += dt * 0.0016;
        dust.points.rotation.y += dt * 0.004;
        dust.points.position.y = Math.sin(t * 0.08) * 0.6;
        foreground.points.rotation.y -= dt * 0.006;
        foreground.points.position.y = Math.cos(t * 0.06) * 0.8;
        for (const layer of starLayers) {
          layer.points.rotation.y += dt * layer.rotSpeed;
          // Kelip bintang yang sangat pelan, tiap lapisan beda fase.
          (layer.points.material as THREE.PointsMaterial).opacity =
            layer.base * (0.88 + 0.12 * Math.sin(t * 0.9 + layer.phase));
        }
        // Sungai energi beranimasi: shader aliran bergerak + berdenyut,
        // serat petir berkelip tidak serentak, kabut cahaya bernapas,
        // dan partikel mengalir mengikuti kurva garis utama maupun branch.
        for (const mat of energyMats) {
          mat.uniforms.uTime!.value = t;
        }
        for (const f of flickerMats) {
          const flicker =
            0.45 +
            0.35 * Math.sin(t * f.speed * 2.3 + f.phase) +
            0.2 * Math.sin(t * f.speed * 5.7 + f.phase * 1.7);
          f.mat.opacity = f.base * THREE.MathUtils.clamp(flicker, 0.12, 1);
        }
        for (const mist of mistSprites) {
          mist.mat.opacity = mist.base * (0.78 + 0.22 * Math.sin(t * 0.6 + mist.phase));
        }
        for (const fp of flowParticles) {
          const p = fp.curve.getPointAt(fp.uMin + ((fp.offset + t * fp.speed) % fp.uSpan));
          fp.sprite.position.set(p.x, p.y + fp.dy, p.z + fp.dz);
          fp.mat.opacity = fp.base * (0.65 + 0.35 * Math.sin(t * 2.4 + fp.phase));
        }
        for (const comet of comets) {
          if (!comet.active) {
            comet.wait -= dt;
            if (comet.wait <= 0) launchComet(comet);
            continue;
          }
          comet.t += dt;
          comet.group.position.addScaledVector(comet.vel, dt);
          const k = comet.t / comet.dur;
          const fade = Math.sin(Math.min(k, 1) * Math.PI);
          for (const mat of comet.mats) mat.opacity = fade * 0.9;
          if (k >= 1) {
            comet.active = false;
            comet.group.visible = false;
            comet.wait = 2.5 + Math.random() * 6;
          }
        }
      }

      // Partikel dekat timeline memudar saat kamera jauh, supaya tidak
      // menumpuk jadi gumpalan di tengah saat zoom out.
      const camDist = camera.position.distanceTo(controls.target);
      const nearFade = THREE.MathUtils.clamp(1.35 - camDist / 55, 0.12, 1);
      dust.mat.opacity = 0.3 * nearFade;
      foreground.mat.opacity = 0.18 * nearFade;

      for (const g of groups) {
        const isSel = g.node.id === sel;
        const threadDimmed = thread !== null && g.node.thread !== thread && g.node.kind !== "doomsday";
        // Saat satu node dipilih, node yang tidak terhubung ikut meredup
        // supaya garis korelasinya yang bicara.
        const focusDimmed =
          sel !== null && !isSel && !(connectedTo.get(sel)?.has(g.node.id) ?? false);
        const targetScale = isSel ? 1.18 : hoverId === g.node.id ? 1.08 : 1;
        const s = g.billboard.scale.x + (targetScale - g.billboard.scale.x) * Math.min(1, dt * 8);
        g.billboard.scale.setScalar(s);
        // Hanya child poster/label yang menghadap kamera dan melayang halus;
        // konektor energi di parent group tetap menempel ke aliran world space.
        g.billboard.quaternion.copy(camera.quaternion);
        if (!reduced) {
          g.billboard.position.y = Math.sin(t * 0.55 + g.phase) * 0.16;
          g.billboard.position.x = Math.sin(t * 0.38 + g.phase * 1.3) * 0.08;
          g.billboard.rotateZ(Math.sin(t * 0.45 + g.phase) * 0.025);
        }
        // Label membesar adaptif saat kamera jauh, dibatasi 1.28x supaya
        // tidak saling bertabrakan di era padat (2024–2028).
        const labelFactor = THREE.MathUtils.clamp(camDist / 45, 1, 1.28);
        g.label.scale.set(g.labelBase[0] * labelFactor, g.labelBase[1] * labelFactor, 1);
        const opacity = threadDimmed ? 0.16 : focusDimmed ? 0.42 : 1;
        for (const { mat, base } of g.mats) {
          mat.opacity += (opacity * base - mat.opacity) * Math.min(1, dt * 6);
        }
        // Konektor energi ikut meredup bersama posternya.
        for (const { mat, base } of g.connectorMats) {
          const uniform = mat.uniforms.uOpacity!;
          uniform.value += (opacity * base - uniform.value) * Math.min(1, dt * 6);
        }
        if (g.node.kind === "missed") {
          const isVisited = vis.has(g.node.id);
          if (isVisited !== g.visitedRendered) {
            g.visitedRendered = isVisited;
            g.frameMat.color.set(isVisited ? "#8fbc9f" : g.defaultFrameColor);
            const labelMat = g.label.material as THREE.SpriteMaterial;
            labelMat.map?.dispose();
            labelMat.map = makeLabelTexture(g.node, isVisited);
            labelMat.needsUpdate = true;
          }
        }
      }

      // Korelasi hanya menyala untuk node yang sedang dipilih.
      for (const e of edgeMats) {
        const active = sel !== null && (e.from === sel || e.to === sel);
        const target = active ? 0.95 : 0;
        e.mat.opacity += (target - e.mat.opacity) * Math.min(1, dt * 7);
        (e.mat.userData.mesh as THREE.Mesh).visible = e.mat.opacity > 0.02;
      }

      controls.update();
      // Pan dibatasi di wilayah peta: kamera tidak bisa mengejar ujung
      // aliran, jadi benang selalu keluar frame seolah tak berujung.
      controls.target.x = THREE.MathUtils.clamp(controls.target.x, -190, 190);
      controls.target.y = THREE.MathUtils.clamp(controls.target.y, -30, 30);
      controls.target.z = THREE.MathUtils.clamp(controls.target.z, -12, 12);
      // Langit jauh mengikuti kamera: background tidak pernah didekati,
      // jadi tidak menggumpal di zoom berapa pun.
      sky.position.copy(camera.position);
      renderer.render(scene, camera);
    };
    tick();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      controls.removeEventListener("start", onControlStart);
      renderer.domElement.removeEventListener("pointerdown", onDown);
      renderer.domElement.removeEventListener("pointerup", onUp);
      renderer.domElement.removeEventListener("pointermove", onMove);
      controls.dispose();
      const disposedTextures = new Set<THREE.Texture>();
      const disposeMat = (m: THREE.Material) => {
        const map = (m as { map?: THREE.Texture | null }).map;
        if (map && !disposedTextures.has(map)) {
          disposedTextures.add(map);
          map.dispose();
        }
        m.dispose();
      };
      scene.traverse((obj) => {
        const mesh = obj as THREE.Mesh;
        if (mesh.geometry) mesh.geometry.dispose();
        const mat = (mesh as THREE.Mesh).material as THREE.Material | THREE.Material[] | undefined;
        if (Array.isArray(mat)) mat.forEach(disposeMat);
        else if (mat) disposeMat(mat);
      });
      texCache.forEach((tex) => {
        if (!disposedTextures.has(tex)) tex.dispose();
      });
      texCache.clear();
      if (!disposedTextures.has(dot)) dot.dispose();
      if (!disposedTextures.has(cometTex)) cometTex.dispose();
      renderer.dispose();
      mount.removeChild(renderer.domElement);
      flyRef.current = null;
    };
  }, []);

  return <div ref={mountRef} className="absolute inset-0" aria-label="Peta semesta 3D recap Doomsday" role="img" />;
}
