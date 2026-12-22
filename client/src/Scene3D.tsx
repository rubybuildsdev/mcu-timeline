import { memo, useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { NODES, RELEASE_ORDER, canonOf, metaOf, type RecapNode, type ThreadId } from "./data";
import { IMG } from "./assets/index";

interface Props {
  selectedId: string | null;
  watched: Set<string>;
  visibleIds: Set<string>;
  orderMode: "timeline" | "release";
  activeThread: ThreadId | null;
  focus: { id: string | null; nonce: number };
  onSelect: (id: string) => void;
  onToggleWatched: (id: string) => void;
  onOpenComingSoon?: () => void;
  onReady?: () => void;
}

export const TIMELINE_Y = 0;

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
export const CONCURRENT_GROUPS: { ids: string[]; label: string }[] = [
  { ids: ["ironman2", "hulk2008", "thor1"], label: "KEJADIAN BARENGAN · ~2011" },
  { ids: ["civilwar", "blackwidow"], label: "KEJADIAN BARENGAN · 2016" },
  { ids: ["antwasp", "infinitywar"], label: "KEJADIAN BARENGAN · 2018" },
];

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
  const sidesOf = (ids: string[]): (1 | -1)[] =>
    ids.length > 1
      ? [1, -1]
      : [ids[0] === "doomsday" ? 1 : MAIN_ORDER.indexOf(ids[0]!) % 2 === 0 ? 1 : -1];
  const slots: { ids: string[]; sides: (1 | -1)[]; x: number }[] = [];
  const seen = new Set<string>();
  for (const id of MAIN_ORDER) {
    if (id === "loki" || seen.has(id)) continue;
    const group = groupOf(id);
    const ids = group ? group.ids : [id];
    ids.forEach((g) => seen.add(g));
    slots.push({ ids, sides: sidesOf(ids), x: yearToX(EVENT_YEAR[id] ?? 2028) });
  }
  const gapBetween = (i: number) => {
    const prev = slots[i - 1]!;
    const next = slots[i]!;
    if (prev.ids.length > 1 || next.ids.length > 1) return 9.4;
    return prev.sides.some((s) => next.sides.includes(s)) ? 5.15 : 3.45;
  };
  const firstX = slots[0]!.x;
  const targetLastX = slots[slots.length - 1]!.x;
  for (let iter = 0; iter < 12; iter++) {
    slots[0]!.x = firstX;
    for (let i = 1; i < slots.length; i++) {
      slots[i]!.x = Math.max(slots[i]!.x, slots[i - 1]!.x + gapBetween(i));
    }
    const endX = Math.max(targetLastX, slots[slots.length - 1]!.x);
    slots[slots.length - 1]!.x = endX;
    for (let i = slots.length - 2; i >= 0; i--) {
      slots[i]!.x = Math.min(slots[i]!.x, slots[i + 1]!.x - gapBetween(i + 1));
    }
  }
  for (let i = 1; i < slots.length; i++) {
    slots[i]!.x = Math.max(slots[i]!.x, slots[i - 1]!.x + gapBetween(i));
  }
  const map = new Map<string, number>();
  for (const slot of slots) for (const id of slot.ids) map.set(id, slot.x);
  map.set("loki", map.get("endgame") ?? 0);
  return map;
})();
export const mainX = (id: string) => SLOT_X.get(id) ?? 0;

export const RED_LINE_Y = 21;
export const ERA_MARKERS: { label: string; x: number }[] = [
  { label: "ERA 1940-AN", x: yearToX(1944) },
  { label: "1995", x: yearToX(1995) },
  { label: "ERA 2010-AN", x: yearToX(2010) },
  { label: "ERA 2020-AN", x: yearToX(2020) },
];

const TOP_TV_ORDER = ["xmentas", "legion", "gifted", "xmenevolution", "wolverinexmen", "animewolverine", "animexmen", "avengersemh", "avengersassemble", "modok", "hitmonkey"];
const TOP_LEGACY_ORDER = ["howardduck", "punisher1989", "generationx", "blade1", "blade2", "blade3", "daredevil2003", "elektra2005", "hulk2003", "punisher2004", "punisherwarzone", "manthing", "ff2005", "ff2007", "ff2015", "ghostrider1", "ghostrider2"];
const SONY_ORDER = ["venom1", "intospiderverse", "venom2", "morbius", "acrossspiderverse", "madameweb", "venom3", "kraven", "spidernoir"];
const rowDots = (ids: string[], startX: number, y: number): Record<string, [number, number]> =>
  Object.fromEntries(ids.map((id, i) => [id, [startX + i * 7, y] as [number, number]]));

const BRANCH_DOT: Record<string, [number, number]> = {
  xmen97: [-184, 19],
  firstclass: [-174.5, 20.2],
  origins: [-165, 20.6],
  xmen2000: [-155.5, 20.6],
  x2: [-146, 20.6],
  x3: [-136.5, 20.6],
  thewolverine: [-127, 20.6],
  dofp: [-117.5, 20.6],
  apocalypse: [-108, 20.6],
  darkphoenix: [-98.5, 20.6],
  deadpool1: [-89, 20.6],
  deadpool2: [-79.5, 20.6],
  newmutants: [-70, 20.6],
  logan: [-60.5, 20.6],
  spiderman1: [mainX("nowayhome") - 12, 14.5],
  spiderman2: [mainX("nowayhome"), 14.5],
  spiderman3: [mainX("nowayhome") + 12, 14.5],
  yfnspidey: [mainX("homecoming"), -14],
  zombies: [mainX("infinitywar"), -17.5],
  ff: [126, -20.6],
  helstrom: [yearToX(2020), -13.5],
  tasm1: [mainX("nowayhome") - 7, -13.5],
  tasm2: [mainX("nowayhome") + 7, -13.5],
  oneshots: [mainX("avengers1") + 3, -13.5],
  ...rowDots(TOP_TV_ORDER, -182, 34),
  ...rowDots(TOP_LEGACY_ORDER, -84, 34),
  ...rowDots(SONY_ORDER, 49, -34),
};

const CONCURRENT_PLACE: Record<string, { side: 1 | -1; offset: number; dx: number; rotation: number; z: number; labelX: number }> = {
  ironman2: { side: 1, offset: 6.4, dx: -2.5, rotation: 0.30, z: 0.08, labelX: -4.15 },
  hulk2008: { side: 1, offset: 6.4, dx: 0, rotation: 0, z: 0.24, labelX: 0 },
  thor1: { side: 1, offset: 6.4, dx: 2.5, rotation: -0.34, z: 0.08, labelX: 4.15 },
  civilwar: { side: 1, offset: 6.4, dx: -1.7, rotation: 0.24, z: 0.08, labelX: -2.85 },
  blackwidow: { side: 1, offset: 6.4, dx: 1.7, rotation: -0.28, z: 0.2, labelX: 2.85 },
  antwasp: { side: 1, offset: 6.4, dx: -1.7, rotation: 0.24, z: 0.08, labelX: -2.85 },
  infinitywar: { side: 1, offset: 6.4, dx: 1.7, rotation: -0.28, z: 0.2, labelX: 2.85 },
};
export const concurrentGroupOf = (id: string) =>
  CONCURRENT_GROUPS.find((g) => g.ids.includes(id));
export const concurrentX = (ids: string[]) => mainX(ids[0] ?? "");

const OUTSIDE_DOT: Record<string, [number, number]> = {
  loki: [mainX("endgame"), 13.4],
  whatif: [mainX("endgame") + 12.2, 13.4],
};
export const isOutsideTime = (id: string) => id in OUTSIDE_DOT;

export function nodeSide(id: string): 1 | -1 {
  const concurrent = CONCURRENT_PLACE[id];
  if (concurrent) return concurrent.side;
  if (isOutsideTime(id)) return 1;
  if (["ff", "yfnspidey", "zombies", "helstrom", "tasm1", "tasm2", "oneshots", ...SONY_ORDER].includes(id)) return -1;
  if (id === "doomsday") return 1;
  if (id in BRANCH_DOT) return 1;
  return MAIN_ORDER.indexOf(id) % 2 === 0 ? 1 : -1;
}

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
  const offset =
    CONCURRENT_PLACE[node.id]?.offset ??
    (node.id in BRANCH_DOT || isOutsideTime(node.id) ? 5.4 : 6.1);
  const dx = node.id === "doomsday" ? 2.4 : 0;
  return new THREE.Vector3(dot.x + dx, dot.y + nodeSide(node.id) * offset, 0);
}

const SHORT_LABEL: Record<string, string> = {
  loki: "Loki",
  wandavision: "WandaVision",
  falcon: "Falcon",
  blackwidow: "Black Widow",
  nowayhome: "No Way Home",
  firstclass: "First Class",
  origins: "Origins: Wolverine",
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
  x2: "X2",
  x3: "The Last Stand",
  thewolverine: "The Wolverine",
  dofp: "Days of Future Past",
  apocalypse: "Apocalypse",
  darkphoenix: "Dark Phoenix",
  deadpool1: "Deadpool",
  deadpool2: "Deadpool 2",
  newmutants: "New Mutants",
  logan: "Logan",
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
  punisherkill: "Punisher: One Last Kill", groot: "I Am Groot", spiderman1: "Spider-Man (2002)", spiderman2: "Spider-Man 2", spiderman3: "Spider-Man 3",
  xmen97: "X-Men '97", agentcarter: "Agent Carter", agentsofshield: "Agents of S.H.I.E.L.D.",
  daredevil: "Daredevil", jessicajones: "Jessica Jones", lukecage: "Luke Cage",
  ironfist: "Iron Fist", defenders: "The Defenders", punisher: "The Punisher",
  inhumans: "Inhumans", runaways: "Runaways", cloakdagger: "Cloak & Dagger",
  helstrom: "Helstrom",
  tasm1: "Amazing Spider-Man",
  tasm2: "Amazing Spider-Man 2",
  venom1: "Venom",
  venom2: "Venom 2",
  venom3: "Venom 3",
  morbius: "Morbius",
  madameweb: "Madame Web",
  kraven: "Kraven",
  intospiderverse: "Into the Spider-Verse",
  acrossspiderverse: "Across the Spider-Verse",
  spidernoir: "Spider-Noir",
  ff2005: "Fantastic Four (2005)",
  ff2007: "Rise of the Silver Surfer",
  ff2015: "Fantastic Four (2015)",
  daredevil2003: "Daredevil (2003)",
  elektra2005: "Elektra",
  blade1: "Blade",
  blade2: "Blade II",
  blade3: "Blade: Trinity",
  ghostrider1: "Ghost Rider",
  ghostrider2: "Ghost Rider 2",
  hulk2003: "Hulk (2003)",
  punisher1989: "Punisher (1989)",
  punisher2004: "Punisher (2004)",
  punisherwarzone: "Punisher: War Zone",
  howardduck: "Howard the Duck",
  manthing: "Man-Thing",
  generationx: "Generation X",
  xmentas: "X-Men Animated",
  legion: "Legion",
  gifted: "The Gifted",
  xmenevolution: "X-Men: Evolution",
  wolverinexmen: "Wolverine and the X-Men",
  animewolverine: "Anime: Wolverine",
  animexmen: "Anime: X-Men",
  avengersemh: "Avengers EMH",
  avengersassemble: "Avengers Assemble",
  modok: "M.O.D.O.K.",
  hitmonkey: "Hit-Monkey",
  oneshots: "Marvel One-Shots",
};

function makeLabelTexture(node: RecapNode, isWatched: boolean, orderMode: "timeline" | "release"): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 600;
  canvas.height = 248;
  const g = canvas.getContext("2d")!;
  g.fillStyle = "rgba(0,0,0,0.45)";
  g.beginPath();
  g.roundRect(6, 6, canvas.width - 12, canvas.height - 12, 20);
  g.fill();
  g.textAlign = "center";
  const canon = canonOf(node.id);
  const meta = metaOf(node.id);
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
  g.font = "600 35px Archivo, system-ui, sans-serif";
  g.fillStyle = isWatched ? "#8fbc9f" : "rgba(186,192,208,0.96)";
  const yearText = orderMode === "release" ? `Rilis ${meta.releaseYear}` : node.kind === "doomsday" ? "tujuan akhir" : node.year;
  const ratingText = meta.imdb !== null ? ` · ★ ${meta.imdb.toFixed(1)}` : "";
  const tag = `${isWatched ? "✓ " : ""}${yearText}${ratingText}`;
  g.fillText(tag, 300, 204);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

function makeLabel(node: RecapNode, isWatched: boolean, orderMode: "timeline" | "release"): THREE.Sprite {
  const tex = makeLabelTexture(node, isWatched, orderMode);
  const mat = new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false });
  const sprite = new THREE.Sprite(mat);
  sprite.scale.set(4.1, 1.69, 1);
  return sprite;
}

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

const gauss = () => (Math.random() + Math.random() + Math.random() - 1.5) / 1.5;

const STAR_PALETTE = ["#ffffff", "#ffffff", "#bfdbfe", "#93c5fd", "#fde68a", "#fcd34d", "#fbcfe8", "#a5f3fc"];

const GALAXY_PALETTE: [string, string][] = [
  ["#fde68a", "#60a5fa"],
  ["#fbcfe8", "#a78bfa"],
  ["#a5f3fc", "#2dd4bf"],
  ["#fed7aa", "#fb7185"],
  ["#e0e7ff", "#818cf8"],
  ["#fef3c7", "#f97316"],
  ["#cffafe", "#38bdf8"],
  ["#fae8ff", "#c084fc"],
  ["#d1fae5", "#34d399"],
  ["#ffe4e6", "#f43f5e"],
];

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
  for (let i = 0; i < 90; i++) {
    const x = Math.random() * 512;
    const y = Math.random() * 256;
    const w = 18 + Math.random() * 70;
    g.fillStyle = `rgba(255,255,255,${0.03 + Math.random() * 0.07})`;
    g.beginPath();
    g.ellipse(x, y, w, w * 0.16, 0, 0, Math.PI * 2);
    g.fill();
  }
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
  billboard: THREE.Group;
  fan: THREE.Group;
  fanX: number;
  fanRotation: number;
  fanZ: number;
  fanLabelX: number;
  connectorGroup: THREE.Group;
  timelinePos: THREE.Vector3;
  releasePos: THREE.Vector3;
  mats: { mat: THREE.Material & { opacity: number }; base: number }[];
  frameMat: THREE.MeshBasicMaterial;
  defaultFrameColor: string;
  watchedRendered: boolean;
  orderRendered: "timeline" | "release";
  currentOpacity: number;
  label: THREE.Sprite;
  labelBase: [number, number];
  baseScale: number;
  phase: number;
  connectorMats: { mat: THREE.ShaderMaterial; base: number }[];
}

export const Scene3D = memo(function Scene3D({
  selectedId,
  watched,
  visibleIds,
  orderMode,
  activeThread,
  focus,
  onSelect,
  onToggleWatched,
  onOpenComingSoon,
  onReady,
}: Props) {
  const mountRef = useRef<HTMLDivElement>(null);
  const [contextLost, setContextLost] = useState(false);
  const [reloadNonce, setReloadNonce] = useState(0);
  const stateRef = useRef({ selectedId, watched, visibleIds, orderMode, activeThread, onSelect, onToggleWatched, onOpenComingSoon, onReady });
  stateRef.current = { selectedId, watched, visibleIds, orderMode, activeThread, onSelect, onToggleWatched, onOpenComingSoon, onReady };
  const flyRef = useRef<((id: string | null) => void) | null>(null);

  useEffect(() => {
    if (focus.nonce > 0) flyRef.current?.(focus.id);
  }, [focus]);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;
    setContextLost(false);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const isMobileGpu = window.matchMedia("(max-width: 767px), (pointer: coarse)").matches;
    const renderer = new THREE.WebGLRenderer({ antialias: !isMobileGpu, powerPreference: "high-performance" });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, isMobileGpu ? 1.35 : 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.setClearColor(0x000000, 1);
    mount.appendChild(renderer.domElement);
    renderer.domElement.style.display = "block";
    renderer.domElement.style.touchAction = "none";

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x000000);
    scene.fog = new THREE.FogExp2(0x000000, 0.0016);
    const camera = new THREE.PerspectiveCamera(52, 1, 0.1, 700);
    const startAspect = (mount.clientWidth || 16) / (mount.clientHeight || 9);
    const homeDist = Math.min(430, Math.max(192 / (0.488 * startAspect), 120));
    const HOME = new THREE.Vector3(0, 0, homeDist);
    camera.position.copy(HOME);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.minDistance = 6;
    controls.maxDistance = 430;
    controls.autoRotate = false;
    controls.target.set(0, 0, 0);

    scene.add(new THREE.AmbientLight(0xffffff, 0.55));
    const sun = new THREE.DirectionalLight(0xfff2dd, 2.4);
    sun.position.set(70, 45, 60);
    scene.add(sun);

    const dot = dotTexture();

    const sky = new THREE.Group();
    scene.add(sky);

    const sphereDir = (i: number, total: number): THREE.Vector3 => {
      const golden = Math.PI * (3 - Math.sqrt(5));
      const y = 1 - (i / Math.max(total - 1, 1)) * 2;
      const r = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = golden * i;
      return new THREE.Vector3(Math.cos(theta) * r, y, Math.sin(theta) * r);
    };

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

    const makeMilkyWay = (rotY: number, rotZ: number, opacity: number, count: number) => {
      const pos = new Float32Array(count * 3);
      const col = new Float32Array(count * 3);
      const palette = ["#ffffff", "#dbeafe", "#fde68a", "#fbcfe8", "#bfdbfe"].map((c) => new THREE.Color(c));
      for (let i = 0; i < count; i++) {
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

    const starLayers: { points: THREE.Points; base: number; phase: number; rotSpeed: number }[] = [];
    const makeStars = (count: number, size: number, opacity: number, rMin: number, rMax: number) => {
      const pos = new Float32Array(count * 3);
      const col = new Float32Array(count * 3);
      const palette = STAR_PALETTE.map((c) => new THREE.Color(c));
      for (let i = 0; i < count; i++) {
        const r = rMin + Math.random() * (rMax - rMin);
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos(2 * Math.random() - 1);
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
      const tilt = new THREE.Group();
      tilt.rotation.set(-Math.PI / 2 + ((i * 29) % 10) / 10 - 0.45, 0, ((i * 37) % 10) / 10 - 0.5);
      holder.add(tilt);
      const count = Math.min(3800, Math.round(spec.radius * 170));
      const points = makeGalaxy(dot, count, spec.radius, inner, outer, 2 + (i % 3), spec.focal ? 0.62 : 0.32);
      tilt.add(points);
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
      sprite.position.copy(sphereDir(i, 16).multiplyScalar(95 + Math.random() * 70));
      sky.add(sprite);
      orbs.push({ mat, phase: Math.random() * Math.PI * 2, base });
    }

    const planets: { mesh: THREE.Mesh; speed: number }[] = [];
    const sharedPlanetGeo = new THREE.SphereGeometry(1, 32, 24);
    const makePlanet = (
      pos: [number, number, number],
      radius: number,
      bands: string[],
      storm: string,
      glow: string,
      ringed: boolean,
    ) => {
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
      const mesh = new THREE.Mesh(sharedPlanetGeo, mat);
      mesh.scale.setScalar(radius);
      mesh.rotation.z = 0.18;
      holder.add(mesh);
      if (ringed) {
        const inner = radius * 1.4;
        const outer = radius * 2.0;
        const ringGeo = new THREE.RingGeometry(inner, outer, 96, 1);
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
    const sharedCometTailGeo = new THREE.PlaneGeometry(10, 0.5);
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
      const tail = new THREE.Mesh(sharedCometTailGeo, tailMat);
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

    const maxAnisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
    const texCache = new Map<string, THREE.Texture>();
    const labelTexCache = new Map<string, THREE.CanvasTexture>();
    const loadTex = (keyName: string): THREE.Texture => {
      const cached = texCache.get(keyName);
      if (cached) return cached;
      const url = IMG[keyName] ?? "";
      const tex = new THREE.Texture();
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.anisotropy = maxAnisotropy;
      texCache.set(keyName, tex);
      if (url) {
        const img = new Image();
        img.decoding = "async";
        img.crossOrigin = "anonymous";
        img.onload = () => {
          tex.image = img;
          tex.needsUpdate = true;
        };
        img.src = url;
      }
      return tex;
    };

    const positions = new Map<string, THREE.Vector3>();
    NODES.forEach((node) => positions.set(node.id, nodePosition(node)));

    const sharedTimeUniform = { value: 0 };
    const flickerMats: { mat: THREE.MeshBasicMaterial; base: number; phase: number; speed: number; inTimeline: boolean }[] = [];
    const mistSprites: { mat: THREE.SpriteMaterial; base: number; phase: number; inTimeline: boolean }[] = [];
    const flowParticles: {
      sprite: THREE.Sprite;
      mat: THREE.SpriteMaterial;
      lut: Float32Array;
      lutSegs: number;
      uMin: number;
      uSpan: number;
      offset: number;
      speed: number;
      dy: number;
      dz: number;
      base: number;
      phase: number;
      inTimeline: boolean;
    }[] = [];

    interface EnergyPalette {
      a: string;
      b: string;
      c: string;
    }

    const energyVertex =  `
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
    const energyFragment =  `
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
        float soft = pow(fres, mix(1.9, 0.72, uCore));
        float cyc = 0.5 + 0.5 * sin(vUv.x * 0.075 + uPhase + uTime * 0.05);
        vec3 col = mix(uColA, uColB, cyc);
        float band = pow(0.5 + 0.5 * sin(vUv.x * 0.043 - 1.7 + uPhase), 2.0);
        col = mix(col, uColC, band * 0.55);
        float fibers = 0.62 + 0.38 * sin(vUv.y * 31.4159 + sin(vUv.x * 0.34 - uTime * uFlow * 0.55 + uPhase) * 2.6);
        col = mix(col, vec3(1.0), uCore * (0.22 + 0.42 * fres) * fibers);
        float flow = pow(0.5 + 0.5 * sin((vUv.x - uTime * uFlow) * 1.15 + uPhase), 3.0);
        float ripple = pow(
          0.5 + 0.5 * sin(vUv.x * 2.6 - uTime * uFlow * 1.9 + sin(vUv.y * 12.566) * 1.6),
          4.0
        );
        float pulse = 0.93 + 0.07 * sin(uTime * 1.3 + uPhase + vUv.x * 0.05);
        float brightness = (0.76 + 0.26 * flow * (0.3 + 0.7 * uCore) + 0.14 * ripple) * fibers * pulse;
        float alpha = uOpacity * soft * pulse * (0.78 + 0.22 * flow) * mix(1.0, fibers, 0.42);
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
      return new THREE.ShaderMaterial({
        vertexShader: energyVertex,
        fragmentShader: energyFragment,
        uniforms: {
          uTime: sharedTimeUniform,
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
    };

    interface SampledTubeData {
      length: number;
      points: THREE.Vector3[];
      frames: { normals: THREE.Vector3[]; binormals: THREE.Vector3[] };
    }

    const sampleCurveForTube = (curve: THREE.CatmullRomCurve3, tubular: number): SampledTubeData => {
      const length = curve.getLength();
      const frames = curve.computeFrenetFrames(tubular, false);
      const points: THREE.Vector3[] = new Array(tubular + 1);
      for (let i = 0; i <= tubular; i++) {
        points[i] = curve.getPointAt(i / tubular);
      }
      return { length, points, frames };
    };

    const energyTubeGeometry = (
      curve: THREE.CatmullRomCurve3,
      radius: number,
      tubular = 160,
      radial = 10,
      taperStart = true,
      taperEnd = true,
      precomputed?: SampledTubeData,
    ): THREE.BufferGeometry => {
      const sampled = precomputed ?? sampleCurveForTube(curve, tubular);
      const { length, points, frames } = sampled;
      const phase = Math.random() * Math.PI * 2;
      const vertCount = (tubular + 1) * (radial + 1);
      const posArr = new Float32Array(vertCount * 3);
      const normArr = new Float32Array(vertCount * 3);
      const uvArr = new Float32Array(vertCount * 2);
      const idxArr = vertCount > 65535 ? new Uint32Array(tubular * radial * 6) : new Uint16Array(tubular * radial * 6);
      const cosTable = new Float32Array(radial + 1);
      const sinTable = new Float32Array(radial + 1);
      for (let j = 0; j <= radial; j++) {
        const theta = (j / radial) * Math.PI * 2;
        cosTable[j] = Math.cos(theta);
        sinTable[j] = Math.sin(theta);
      }
      const smooth = (x: number) => {
        const t = THREE.MathUtils.clamp(x, 0, 1);
        return t * t * (3 - 2 * t);
      };
      let pPtr = 0;
      let uvPtr = 0;
      for (let i = 0; i <= tubular; i++) {
        const u = i / tubular;
        const p = points[i]!;
        const normal = frames.normals[Math.min(i, tubular)]!;
        const binormal = frames.binormals[Math.min(i, tubular)]!;
        const taper = Math.max(
          0.015,
          (taperStart ? smooth(u / 0.1) : 1) * (taperEnd ? smooth((1 - u) / 0.1) : 1),
        );
        const wobble =
          1 + 0.06 * Math.sin(u * length * 0.5 + phase) + 0.03 * Math.sin(u * length * 1.6 + phase * 2);
        const r = radius * taper * wobble;
        const nx = normal.x;
        const ny = normal.y;
        const nz = normal.z;
        const bx = binormal.x;
        const by = binormal.y;
        const bz = binormal.z;
        const px = p.x;
        const py = p.y;
        const pz = p.z;
        const uvX = u * length;
        for (let j = 0; j <= radial; j++) {
          const c = cosTable[j]!;
          const s = sinTable[j]!;
          const dx = nx * c + bx * s;
          const dy = ny * c + by * s;
          const dz = nz * c + bz * s;
          posArr[pPtr] = px + dx * r;
          posArr[pPtr + 1] = py + dy * r;
          posArr[pPtr + 2] = pz + dz * r;
          normArr[pPtr] = dx;
          normArr[pPtr + 1] = dy;
          normArr[pPtr + 2] = dz;
          pPtr += 3;
          uvArr[uvPtr] = uvX;
          uvArr[uvPtr + 1] = j / radial;
          uvPtr += 2;
        }
      }
      let idxPtr = 0;
      for (let i = 0; i < tubular; i++) {
        for (let j = 0; j < radial; j++) {
          const a = i * (radial + 1) + j;
          const b = a + radial + 1;
          idxArr[idxPtr++] = a;
          idxArr[idxPtr++] = b;
          idxArr[idxPtr++] = a + 1;
          idxArr[idxPtr++] = b;
          idxArr[idxPtr++] = b + 1;
          idxArr[idxPtr++] = a + 1;
        }
      }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute("position", new THREE.BufferAttribute(posArr, 3));
      geo.setAttribute("normal", new THREE.BufferAttribute(normArr, 3));
      geo.setAttribute("uv", new THREE.BufferAttribute(uvArr, 2));
      geo.setIndex(new THREE.BufferAttribute(idxArr, 1));
      return geo;
    };

    const timelineDecor = new THREE.Group();
    scene.add(timelineDecor);
    const releaseDecor = new THREE.Group();
    releaseDecor.visible = stateRef.current.orderMode === "release";
    scene.add(releaseDecor);

    const addEnergyStream = (
      curve: THREE.CatmullRomCurve3,
      radius: number,
      palette: EnergyPalette,
      opts: {
        particles?: number;
        tendrils?: number;
        filaments?: number;
        flowSpeed?: number;
        intensity?: number;
        noTaper?: boolean;
        noTaperStart?: boolean;
        focusU?: number;
        particleSpan?: [number, number];
        target?: THREE.Object3D;
      } = {},
    ) => {
      const container = opts.target ?? timelineDecor;
      const inTimeline = container === timelineDecor;
      const flowSpeed = opts.flowSpeed ?? 2.6;
      const intensity = opts.intensity ?? 1;
      const length = curve.getLength();
      const fatScale = Math.min(radius / 0.52, 1.85);
      const isThick = radius >= 1.0;

      const layers: { r: number; opacity: number; core: number; order: number }[] = isThick
        ? [
            { r: radius * 2.1, opacity: 0.07 * intensity, core: 0, order: 1 },
            { r: radius * 1.45, opacity: 0.15 * intensity, core: 0.18, order: 2 },
            { r: radius * 0.96, opacity: 0.34 * intensity, core: 0.44, order: 3 },
            { r: radius * 0.58, opacity: 0.86 * intensity, core: 0.92, order: 4 },
          ]
        : [
            { r: radius * 3.0, opacity: 0.055 * intensity, core: 0, order: 1 },
            { r: radius * 1.95, opacity: 0.11 * intensity, core: 0.12, order: 2 },
            { r: radius * 1.22, opacity: 0.22 * intensity, core: 0.34, order: 3 },
            { r: radius * 0.66, opacity: 0.74 * intensity, core: 0.9, order: 4 },
          ];
      const tubular = Math.round(THREE.MathUtils.clamp(length * 0.85, 48, 360));
      const sharedSampled = sampleCurveForTube(curve, tubular);
      for (const layer of layers) {
        const mesh = new THREE.Mesh(
          energyTubeGeometry(curve, layer.r, tubular, 10, !opts.noTaper && !opts.noTaperStart, !opts.noTaper, sharedSampled),
          makeEnergyMaterial(palette, layer.opacity, layer.core, flowSpeed),
        );
        mesh.renderOrder = layer.order;
        container.add(mesh);
      }

      const tendrilColors = [palette.a, palette.b, palette.c, "#ffffff"];
      const tendrilMats = tendrilColors.map((color, i) => {
        const mat = new THREE.MeshBasicMaterial({
          color: new THREE.Color(color),
          transparent: true,
          opacity: 0.22,
          depthWrite: false,
          blending: THREE.AdditiveBlending,
          fog: true,
        });
        flickerMats.push({ mat, base: (i === 3 ? 0.32 : 0.24) * intensity, phase: i * 1.7 + Math.random() * 2, speed: 1.5 + i * 0.45, inTimeline });
        return mat;
      });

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
        container.add(mesh);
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

      const filamentCount = opts.filaments ?? (radius >= 1.0 ? 9 : radius >= 0.5 ? 4 : 2);
      for (let f = 0; f < filamentCount; f++) {
        const phase = (f / Math.max(filamentCount, 1)) * Math.PI * 2 + Math.random() * 0.6;
        const ampPhase = Math.random() * Math.PI * 2;
        const freq = 0.14 + (f % 4) * 0.075;
        const dirSign = f % 2 === 0 ? 1 : -1;
        const bandMul = isThick ? 0.24 + (f % 3) * 0.14 : 0.42;
        const pts: THREE.Vector3[] = [];
        const samples = Math.round(THREE.MathUtils.clamp(length * 0.55, 110, 340));
        const frames = curve.computeFrenetFrames(samples, false);
        for (let i = 0; i <= samples; i++) {
          const u = i / samples;
          const p = curve.getPointAt(u);
          const normal = frames.normals[Math.min(i, samples)]!;
          const binormal = frames.binormals[Math.min(i, samples)]!;
          const theta = dirSign * (u * length * freq + phase) + Math.sin(u * 18 + phase) * 0.75;
          const taper = opts.noTaper ? 1 : Math.min(1, Math.min(u, 1 - u) * 14);
          const amp = radius * (bandMul + (isThick ? 0.18 : 0.22) * Math.sin(u * length * 0.14 + ampPhase)) * taper;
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
            (isThick ? 0.042 : 0.03) * fatScale + 0.012,
            Math.round(THREE.MathUtils.clamp(length * 0.65, 40, 320)),
            5,
            !opts.noTaper && !opts.noTaperStart,
            !opts.noTaper,
          ),
          tendrilMats[f % tendrilMats.length]!,
        );
        mesh.renderOrder = 4;
        container.add(mesh);
      }

      const mistColors = [palette.a, palette.b, palette.c];
      const mistStep = THREE.MathUtils.clamp(length / 14, 9, 18);
      for (let d = mistStep * 0.5; d < length; d += mistStep) {
        const mp = curve.getPointAt(d / length);
        if (Math.abs(mp.x) > 215) continue;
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
        sprite.position.copy(mp);
        sprite.renderOrder = 1;
        container.add(sprite);
        mistSprites.push({ mat, base, phase: Math.random() * Math.PI * 2, inTimeline });
      }

      const particleColors = ["#ffffff", "#e0e7ff", "#ddd6fe", "#c4b5fd"];
      const count = opts.particles ?? 8;
      if (count > 0) {
        const lutSegs = 256;
        const lut = new Float32Array((lutSegs + 1) * 3);
        for (let k = 0; k <= lutSegs; k++) {
          const p = curve.getPointAt(k / lutSegs);
          lut[k * 3] = p.x;
          lut[k * 3 + 1] = p.y;
          lut[k * 3 + 2] = p.z;
        }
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
          const u0 = uMin + offset;
          const idx0 = Math.min(lutSegs, Math.round(u0 * lutSegs)) * 3;
          sprite.position.set(lut[idx0]!, lut[idx0 + 1]!, lut[idx0 + 2]!);
          sprite.renderOrder = 5;
          container.add(sprite);
          flowParticles.push({
            sprite,
            mat,
            lut,
            lutSegs,
            uMin,
            uSpan: uMax - uMin,
            offset,
            speed: (2.6 + Math.random() * 1.8) / Math.max(length, 1),
            dy: gauss() * radius * 1.15,
            dz: gauss() * radius * 0.9,
            base,
            phase: Math.random() * Math.PI * 2,
            inTimeline,
          });
        }
      }
    };

    const MAIN_PALETTE: EnergyPalette = { a: "#7dd3fc", b: "#a78bfa", c: "#e0e7ff" };
    const STREAM_PALETTE: EnergyPalette = { a: "#818cf8", b: "#a78bfa", c: "#c4b5fd" };
    const LOKI_PALETTE: EnergyPalette = { a: "#10b981", b: "#34d399", c: "#fde68a" };
    const CROSSOVER_PALETTE: EnergyPalette = { a: "#f59e0b", b: "#fbbf24", c: "#fef08a" };
    const FOX_PALETTE = STREAM_PALETTE;
    const FF_PALETTE = STREAM_PALETTE;
    const OUTSIDE_PALETTE = LOKI_PALETTE;

    const mainCurve = new THREE.CatmullRomCurve3(
      Array.from({ length: 201 }, (_, i) => {
        const x = -800 + (1600 * i) / 200;
        return new THREE.Vector3(x, TIMELINE_Y + Math.sin(i * 0.26) * 0.34 + Math.cos(i * 0.11) * 0.16, -0.9);
      }),
    );
    addEnergyStream(mainCurve, 1.35, MAIN_PALETTE, {
      particles: 56,
      tendrils: 6,
      filaments: 9,
      flowSpeed: 2.6,
      intensity: 0.96,
      noTaper: true,
      focusU: 0.5,
      particleSpan: [0.36, 0.64],
      target: scene,
    });

    const curveOf = (pts: [number, number][], z = -1.25) =>
      new THREE.CatmullRomCurve3(pts.map(([x, y]) => new THREE.Vector3(x, y, z)), false, "catmullrom", 0.35);

    const dpwX = mainX("dpw");
    const doomsdayX = mainX("doomsday");
    const spideyX = mainX("nowayhome");
    const avengersX = mainX("avengers1");
    const endgameX = mainX("endgame");

    const foxCurve = curveOf([
      [-228, 12], [-206, 16.5], [-184, 19], [-174.5, 20.2], [-146, 20.6],
      [-117.5, 20.6], [-60.5, 20.3], [-16, 20.0], [36, 19.9], [92, 19.8],
      [doomsdayX, 19.8], [doomsdayX + 26, 20.1],
    ]);
    addEnergyStream(foxCurve, 0.6, FOX_PALETTE, {
      particles: 18,
      tendrils: 6,
      filaments: 4,
      intensity: 0.72,
    });

    const addNexusFlare = (x: number, y: number, color: string, size = 4.6, opacity = 0.58) => {
      const mat = new THREE.SpriteMaterial({
        map: dot,
        color: new THREE.Color(color),
        transparent: true,
        depthWrite: false,
        opacity,
        blending: THREE.AdditiveBlending,
        fog: false,
      });
      const sp = new THREE.Sprite(mat);
      sp.position.set(x, y, -1.15);
      sp.scale.set(size * 1.45, size, 1);
      sp.renderOrder = 5;
      timelineDecor.add(sp);
    };

    const ffCurve = curveOf([
      [90, 0], [95, 0], [99, -1.1], [104, -5.8], [111, -13.4], [119, -19.2],
      [126, -20.6], [140, -20.5], [doomsdayX, -20.2], [doomsdayX + 26, -19.8],
    ]);
    addEnergyStream(ffCurve, 0.6, FF_PALETTE, {
      particles: 12,
      tendrils: 2,
      filaments: 4,
      intensity: 0.74,
    });
    addNexusFlare(95, 0, FF_PALETTE.b, 5.2, 0.52);

    const tobeyCurve = curveOf(
      [
        [spideyX - 24, 0], [spideyX - 18, 0], [spideyX - 14, 1.3], [spideyX - 9.5, 5.6],
        [spideyX - 4, 12.2], [spideyX, 14.5], [spideyX + 10, 15.2], [spideyX + 26, 15.6],
      ],
      -1.2,
    );
    addEnergyStream(tobeyCurve, 0.32, STREAM_PALETTE, {
      particles: 6,
      tendrils: 0,
      filaments: 2,
      intensity: 0.68,
    });
    addNexusFlare(spideyX - 18, 0, STREAM_PALETTE.b, 4.2, 0.48);
    const andrewCurve = curveOf(
      [
        [spideyX - 23, 0], [spideyX - 17, 0], [spideyX - 13, -1.2], [spideyX - 8.5, -5.4],
        [spideyX - 4, -11.5], [spideyX, -13.5], [spideyX + 10, -14.2], [spideyX + 26, -14.6],
      ],
      -1.2,
    );
    addEnergyStream(andrewCurve, 0.32, STREAM_PALETTE, {
      particles: 6,
      tendrils: 0,
      filaments: 2,
      intensity: 0.68,
    });
    addNexusFlare(spideyX - 17, 0, STREAM_PALETTE.b, 4.2, 0.48);

    const openBranchDown = (cx: number, depth: number, palette: EnergyPalette) => {
      const arc = curveOf([
        [cx - 18, 0], [cx - 12.5, 0], [cx - 9.2, depth * 0.12], [cx - 6.2, depth * 0.44],
        [cx - 3.2, depth * 0.86], [cx, depth], [cx + 10, depth * 1.03], [cx + 24, depth * 1.05],
      ], -1.25);
      addEnergyStream(arc, 0.32, palette, { particles: 6, tendrils: 0, filaments: 2, intensity: 0.68 });
      addNexusFlare(cx - 12.5, 0, palette.b, 4.0, 0.45);
    };
    openBranchDown(mainX("homecoming"), -14, STREAM_PALETTE);
    openBranchDown(mainX("infinitywar"), -17.5, STREAM_PALETTE);
    addEnergyStream(
      curveOf([
        [yearToX(2020) - 12, -12.8], [yearToX(2020) - 5, -13.3],
        [yearToX(2020), -13.5], [yearToX(2020) + 12, -13.7],
      ], -1.25),
      0.3, STREAM_PALETTE, { particles: 4, tendrils: 2, filaments: 2, intensity: 0.56 },
    );


    addEnergyStream(curveOf([[-196, 30], [-188, 33], [-182, 34], [-147, 34], [-112, 34], [-98, 33.2]]), 0.34, STREAM_PALETTE, { particles: 8, tendrils: 2, filaments: 2, intensity: 0.62 });
    addEnergyStream(curveOf([[-98, 33.2], [-90, 33.8], [-84, 34], [-28, 34], [28, 34], [42, 33.2]]), 0.34, STREAM_PALETTE, { particles: 10, tendrils: 2, filaments: 2, intensity: 0.62 });
    addEnergyStream(curveOf([[35, -33.2], [42, -33.8], [49, -34], [77, -34], [105, -34], [119, -33.2]]), 0.34, STREAM_PALETTE, { particles: 8, tendrils: 2, filaments: 2, intensity: 0.62 });
    addEnergyStream(curveOf([[mainX("avengers1") - 6, -12.8], [mainX("avengers1") - 1, -13.3], [mainX("avengers1") + 3, -13.5], [mainX("avengers1") + 10, -13.7]]), 0.3, STREAM_PALETTE, { particles: 4, tendrils: 2, filaments: 2, intensity: 0.56 });

    const outsideCurve = curveOf([
      [avengersX - 7, 0], [avengersX - 1.5, 0], [avengersX + 2.4, 1.3], [avengersX + 5.8, 5.4],
      [avengersX + 10.2, 11.6], [avengersX + 18, 13.2], [(avengersX + endgameX) * 0.5, 13.3],
      [endgameX - 8, 13.4], [endgameX, 13.4], [endgameX + 6.1, 13.6],
      [endgameX + 12.2, 13.4], [endgameX + 20, 14.4], [endgameX + 28, 15.6],
    ], -1.25);
    addEnergyStream(outsideCurve, 0.6, OUTSIDE_PALETTE, {
      particles: 12,
      tendrils: 2,
      filaments: 4,
      intensity: 0.8,
    });
    addNexusFlare(avengersX - 1.5, 0, OUTSIDE_PALETTE.b, 5.8, 0.62);

    const addCrossoverBridge = (pts: [number, number][]) => {
      addEnergyStream(curveOf(pts, -1.25), 0.3, CROSSOVER_PALETTE, {
        particles: 4,
        tendrils: 0,
        filaments: 2,
        flowSpeed: 3.4,
        intensity: 0.78,
      });
      const start = pts[0]!;
      const end = pts[pts.length - 1]!;
      addNexusFlare(start[0], start[1], CROSSOVER_PALETTE.b, 3.8, 0.56);
      addNexusFlare(end[0], end[1], CROSSOVER_PALETTE.b, 4.4, 0.58);
    };
    addCrossoverBridge([[dpwX - 1.8, 19.8], [dpwX, 19.2], [dpwX - 0.8, 10.4], [dpwX + 0.3, 1.0], [dpwX + 2.2, 0]]);
    addCrossoverBridge([[spideyX - 1.5, 14.5], [spideyX + 0.1, 13.8], [spideyX + 0.4, 7.2], [spideyX, 0.9], [spideyX + 1.6, 0]]);
    addCrossoverBridge([[spideyX - 1.5, -13.5], [spideyX - 0.1, -12.8], [spideyX - 0.4, -6.8], [spideyX, -0.9], [spideyX + 1.6, 0]]);
    addCrossoverBridge([[doomsdayX - 7, 19.8], [doomsdayX - 5, 19.2], [doomsdayX - 2.3, 10.4], [doomsdayX - 0.4, 1.0], [doomsdayX + 1.6, 0]]);
    addCrossoverBridge([[doomsdayX - 6, -20.2], [doomsdayX - 4, -19.6], [doomsdayX - 1.8, -10.2], [doomsdayX - 0.3, -1.0], [doomsdayX + 1.6, 0]]);

    const addStrandLabel = (
      text: string,
      color: string,
      x: number,
      y: number,
      scale = 1,
      z = -0.6,
      opacity = 0.84,
      target: THREE.Object3D = timelineDecor,
    ) => {
      const canvas = document.createElement("canvas");
      canvas.width = 1100;
      canvas.height = 110;
      const g = canvas.getContext("2d")!;
      g.fillStyle = "rgba(4,6,14,0.82)";
      g.beginPath();
      g.roundRect(6, 6, canvas.width - 12, canvas.height - 12, 24);
      g.fill();
      g.strokeStyle = color;
      g.globalAlpha = 0.38;
      g.lineWidth = 3;
      g.stroke();
      g.globalAlpha = 1;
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
      sprite.renderOrder = 10;
      target.add(sprite);
    };
    addStrandLabel("SACRED TIMELINE · KRONOLOGIS 1943–2028", "#ddd6fe", -182, 4.1, 0.58, 1.6);
    addStrandLabel("BRANCH FOX · SEMESTA X-MEN & WADE", "#ddd6fe", -122, 34.5, 0.66);
    addStrandLabel("BRANCH FANTASTIC FOUR · BUMI-828", "#ddd6fe", 126, -31.5, 0.62);
    addStrandLabel("SPIDER-MAN TOBEY · ANDREW", "#ddd6fe", spideyX, -17.8, 0.5);
    addStrandLabel("TV & ANIMASI MARVEL · SEMESTA LAIN", "#ddd6fe", -147, 47.6, 0.58);
    addStrandLabel("LEGACY MARVEL · PRA-MCU", "#ddd6fe", -28, 47.6, 0.58);
    addStrandLabel("SONY · SSU & SPIDER-VERSE", "#ddd6fe", 77, -47.6, 0.58);
    addStrandLabel("ONE-SHOTS · SISIPAN MCU", "#93c5fd", mainX("avengers1") + 3, -24.8, 0.46);
    addStrandLabel("DI LUAR WAKTU · LOKI & WHAT IF...?", "#6ee7b7", endgameX + 6.1, 15.2, 0.5, 0.6, 0.9);
    addStrandLabel("JEMBATAN INCURSION · DOOMSDAY", "#fde68a", doomsdayX - 5, 11.4, 0.44, 0.6, 0.88);
    for (const group of CONCURRENT_GROUPS) {
      addStrandLabel(group.label, "#f5f3ff", concurrentX(group.ids), 0, 0.48, 1.8, 0.94);
    }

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
      timelineDecor.add(tick);
      addStrandLabel(era.label, "#c4b5fd", era.x, -RED_LINE_Y - 3.6, 0.5, -0.6, 0.55);
    }

    addEnergyStream(
      curveOf([[-136.5, 20.6], [-130, 23.6], [-122, 25.6], [-114, 26.2]]),
      0.3, STREAM_PALETTE,
      { particles: 3, tendrils: 0, filaments: 1, intensity: 0.42, noTaperStart: true },
    );
    addStrandLabel("CABANG LAMA MEMUDAR · RESET DOFP", "#ddd6fe", -126, 28.8, 0.42, -0.6, 0.6);
    addEnergyStream(
      curveOf([[-89, 20.6], [-86, 23.9], [-82, 24.3], [-78, 20.5]]),
      0.28, STREAM_PALETTE,
      { particles: 3, tendrils: 0, filaments: 1, intensity: 0.68 },
    );
    addStrandLabel("WADE MENGUBAH MASA LALU", "#ddd6fe", -83, 27.2, 0.42, -0.6, 0.6);
    const whatifDot = dotPosition("whatif");
    for (const [ex, ey] of [[whatifDot.x - 3, 20.5], [whatifDot.x + 4, 21.6], [whatifDot.x + 11, 20.8]] as const) {
      addEnergyStream(
        curveOf([
          [whatifDot.x, whatifDot.y],
          [(whatifDot.x + ex) / 2, (whatifDot.y + ey) / 2 + 1.4],
          [ex, ey],
        ]),
        0.24, STREAM_PALETTE,
        { particles: 2, tendrils: 0, filaments: 1, intensity: 0.62, noTaperStart: true },
      );
    }

    const lokiPos = positions.get("loki")!;
    const lokiHaloMat = new THREE.SpriteMaterial({
      map: dot,
      color: new THREE.Color("#34d399"),
      transparent: true,
      depthWrite: false,
      opacity: 0.24,
      blending: THREE.AdditiveBlending,
      fog: false,
    });
    const lokiHalo = new THREE.Sprite(lokiHaloMat);
    lokiHalo.scale.set(23, 23, 1);
    lokiHalo.position.set(lokiPos.x, lokiPos.y, -0.7);
    lokiHalo.renderOrder = 2;
    timelineDecor.add(lokiHalo);
    mistSprites.push({ mat: lokiHaloMat, base: 0.24, phase: 0, inTimeline: true });
    const grip = { x: lokiPos.x, y: lokiPos.y - 4.3 };
    const gripStrand = (pts: [number, number][], finger = 0, z = -2.1) => {
      addEnergyStream(
        curveOf([[grip.x + finger, grip.y], ...pts], z),
        0.28, LOKI_PALETTE,
        { particles: 4, tendrils: 1, filaments: 1, intensity: 0.46, noTaperStart: true },
      );
    };
    const foxDot = dotPosition("dofp");
    const raimiDot = dotPosition("spiderman2");
    const zombiesDot = dotPosition("zombies");
    const yfnDot = dotPosition("yfnspidey");
    const ffDot = dotPosition("ff");
    const helstromDot = dotPosition("helstrom");
    const blipCorridorX = (mainX("infinitywar") + endgameX) * 0.5;
    const lowerCorridorBranch = (pts: [number, number][]) => {
      addEnergyStream(
        curveOf([[blipCorridorX, -21.8], ...pts], -2.25),
        0.24, LOKI_PALETTE,
        { particles: 3, tendrils: 1, filaments: 1, intensity: 0.44, noTaperStart: true },
      );
    };
    gripStrand([[grip.x - 18, 22.8], [-35, 22.6], [-78, 21.8], [foxDot.x, foxDot.y]], -1.1);
    gripStrand([[grip.x + 12, 16.4], [raimiDot.x - 3, 15.8], [raimiDot.x + 10, 15.2]], 1.0);
    gripStrand([[grip.x + 26, 22.6], [doomsdayX + 18, 22.2], [doomsdayX + 24, 2], [doomsdayX + 18, -19.8], [ffDot.x + 14, -20.5]], 1.35, -2.25);
    gripStrand([[grip.x - 2.5, 13.4], [blipCorridorX, 12.2], [blipCorridorX, 0], [blipCorridorX, -21.8]], -0.45, -2.2);
    lowerCorridorBranch([[zombiesDot.x + 6, -21.2], [zombiesDot.x, zombiesDot.y]]);
    lowerCorridorBranch([[yfnDot.x + 10, -21.5], [yfnDot.x, yfnDot.y]]);
    lowerCorridorBranch([[helstromDot.x + 3, -18.8], [helstromDot.x, helstromDot.y]]);
    lowerCorridorBranch([[raimiDot.x - 6, -21.4], [raimiDot.x + 6, -14.1]]);
    const gripGlowMat = new THREE.SpriteMaterial({
      map: dot,
      color: new THREE.Color("#a7f3d0"),
      transparent: true,
      depthWrite: false,
      opacity: 0.58,
      blending: THREE.AdditiveBlending,
      fog: false,
    });
    const gripGlow = new THREE.Sprite(gripGlowMat);
    gripGlow.scale.set(4.8, 4.8, 1);
    gripGlow.position.set(grip.x, grip.y, -0.15);
    gripGlow.renderOrder = 7;
    timelineDecor.add(gripGlow);
    mistSprites.push({ mat: gripGlowMat, base: 0.58, phase: 1.3, inTimeline: true });
    addStrandLabel("LOKI MEMEGANG SEMUA CABANG", "#6ee7b7", grip.x, lokiPos.y + 7.6, 0.68, 1.2, 0.95);

    const releasePositions = new Map<string, THREE.Vector3>();
    const releaseSpan = 420;
    const releaseStartX = -210;
    const releaseCount = Math.max(RELEASE_ORDER.length - 1, 1);
    RELEASE_ORDER.forEach((id, idx) => {
      const rx = releaseStartX + (idx / releaseCount) * releaseSpan;
      const side = idx % 2 === 0 ? 1 : -1;
      releasePositions.set(id, new THREE.Vector3(rx, side * 6.3, 0));
    });
    addStrandLabel("URUTAN RILIS · 1986–2026", "#ddd6fe", -210, 12.8, 0.58, 1.6, 0.85, releaseDecor);
    const seenReleaseYears = new Set<number>();
    const milestoneYears = new Set([1986, 1992, 1998, 2005, 2010, 2014, 2018, 2022, 2026]);
    RELEASE_ORDER.forEach((id) => {
      const ry = metaOf(id).releaseYear;
      if (!milestoneYears.has(ry) || seenReleaseYears.has(ry)) return;
      seenReleaseYears.add(ry);
      const pos = releasePositions.get(id);
      if (pos) {
        addStrandLabel(String(ry), "#93c5fd", pos.x, -13.4, 0.52, -0.6, 0.72, releaseDecor);
      }
    });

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
        mat.userData.mesh = mesh;
      }
    }

    const planeGeoCache = new Map<string, THREE.PlaneGeometry>();
    const getPlaneGeo = (pw: number, ph: number) => {
      const key = `${pw.toFixed(2)}x${ph.toFixed(2)}`;
      let g = planeGeoCache.get(key);
      if (!g) {
        g = new THREE.PlaneGeometry(pw, ph);
        planeGeoCache.set(key, g);
      }
      return g;
    };

    const groups: NodeGroup[] = [];
    const pickables: THREE.Object3D[] = [];
    NODES.forEach((node) => {
      const group = new THREE.Group();
      const timelinePos = positions.get(node.id)!;
      const releasePos = releasePositions.get(node.id) ?? timelinePos.clone();
      group.position.copy(stateRef.current.orderMode === "release" ? releasePos : timelinePos);
      const billboard = new THREE.Group();
      group.add(billboard);
      const big = node.kind === "doomsday";
      const w = big ? 5.4 : node.id === "loki" ? 5.6 : 4.1;
      const h = w * 1.5;
      const posterY = 0;
      const side = nodeSide(node.id);
      const isFox = ["firstclass", "origins", "xmen2000", "x2", "x3", "thewolverine", "dofp", "apocalypse", "darkphoenix", "deadpool1", "deadpool2", "newmutants", "logan", "spiderman1", "spiderman2", "spiderman3", "xmen97", "yfnspidey", "zombies", "tasm1", "tasm2", ...TOP_TV_ORDER, ...TOP_LEGACY_ORDER, ...SONY_ORDER].includes(node.id);
      const isOutside = isOutsideTime(node.id);
      const accent =
        node.kind === "anchor" ? "#8fbc9f" : node.kind === "doomsday" ? "#e0e7ff" : "#b3bdf0";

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
      const fanPlace = CONCURRENT_PLACE[node.id];
      const fan = new THREE.Group();
      fan.position.x = stateRef.current.orderMode === "timeline" ? (fanPlace?.dx ?? 0) : 0;
      fan.position.y = -h / 2;
      fan.position.z = stateRef.current.orderMode === "timeline" ? (fanPlace?.z ?? 0) : 0;
      fan.rotation.z = stateRef.current.orderMode === "timeline" ? (fanPlace?.rotation ?? 0) : 0;
      billboard.add(fan);
      const glow = new THREE.Sprite(glowMat);
      glow.scale.set(w * 1.9, h * 1.55, 1);
      glow.position.set(0, posterY + h / 2, -0.28);
      glow.renderOrder = 2;
      fan.add(glow);

      const frameMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(accent), transparent: true, opacity: 0.92, depthWrite: false });
      const frame = new THREE.Mesh(getPlaneGeo(w + 0.24, h + 0.24), frameMat);
      frame.position.set(0, posterY + h / 2, -0.03);
      frame.renderOrder = 5;
      fan.add(frame);

      const posterMat = new THREE.MeshBasicMaterial({ map: loadTex(node.poster), transparent: true, depthWrite: false });
      const poster = new THREE.Mesh(getPlaneGeo(w, h), posterMat);
      poster.position.set(0, posterY + h / 2, 0);
      poster.renderOrder = 6;
      poster.userData.nodeId = node.id;
      fan.add(poster);
      pickables.push(poster);

      const mats: NodeGroup["mats"] = [
        { mat: posterMat, base: 1 },
        { mat: frameMat, base: 0.92 },
        { mat: glowMat, base: 0.18 },
      ];
      const connectorMats: NodeGroup["connectorMats"] = [];
      const connectorGroup = new THREE.Group();
      connectorGroup.visible = stateRef.current.orderMode === "timeline";
      group.add(connectorGroup);

      const nodePos = positions.get(node.id)!;
      const dotPos = dotPosition(node.id);
      const stemEnd = dotPos.y - nodePos.y;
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
          new THREE.Vector3((fanPlace?.dx ?? 0) + xOff * 0.35, stemStart + side * 0.32, -0.04),
        ]);
      const connectorLayers: { r: number; opacity: number; core: number }[] = [
        { r: 0.22, opacity: 0.14, core: 0.15 },
        { r: 0.065, opacity: 0.36, core: 0.45 },
      ];
      const connCurve = connectorCurve(0);
      const connSampled = sampleCurveForTube(connCurve, 24);
      for (const layer of connectorLayers) {
        const mat = makeEnergyMaterial(palette, layer.opacity, layer.core, 2.2);
        const tube = new THREE.Mesh(
          energyTubeGeometry(connCurve, layer.r, 24, 8, true, true, connSampled),
          mat,
        );
        tube.renderOrder = 4;
        connectorGroup.add(tube);
        connectorMats.push({ mat, base: layer.opacity });
      }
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
      splash.position.set(0, 0, 0.06);
      splash.renderOrder = 7;
      fan.add(splash);
      mats.push({ mat: splashMat, base: 0.2 });


      const initialWatched = stateRef.current.watched.has(node.id);
      const initialOrder = stateRef.current.orderMode;
      const label = makeLabel(node, initialWatched, initialOrder);
      const initialLabelMap = (label.material as THREE.SpriteMaterial).map as THREE.CanvasTexture | null;
      if (initialLabelMap) {
        labelTexCache.set(`${node.id}|${initialWatched ? 1 : 0}|${initialOrder}`, initialLabelMap);
      }
      if (initialWatched) {
        frameMat.color.set("#8fbc9f");
      }
      const labelBase: [number, number] = big ? [5.0, 2.07] : [4.1, 1.69];
      label.scale.set(labelBase[0], labelBase[1], 1);
      label.position.x = stateRef.current.orderMode === "timeline" ? (fanPlace?.labelX ?? 0) : 0;
      label.position.y = side * (big ? 5.5 : fanPlace ? 4.35 : 4.85);
      label.renderOrder = 9;
      billboard.add(label);
      mats.push({ mat: label.material as THREE.SpriteMaterial, base: 1 });

      scene.add(group);

      groups.push({
        node,
        group,
        billboard,
        fan,
        fanX: fanPlace?.dx ?? 0,
        fanRotation: fanPlace?.rotation ?? 0,
        fanZ: fanPlace?.z ?? 0,
        fanLabelX: fanPlace?.labelX ?? 0,
        connectorGroup,
        timelinePos,
        releasePos,
        mats,
        frameMat,
        defaultFrameColor: accent,
        watchedRendered: initialWatched,
        orderRendered: initialOrder,
        currentOpacity: 1,
        label,
        labelBase,
        baseScale: 1,
        phase: fanPlace
          ? CONCURRENT_GROUPS.findIndex((group) => group.ids.includes(node.id)) * 0.83
          : groups.length * 0.83,
        connectorMats,
      });
    });

    let fly: { t: number; dur: number; fromP: THREE.Vector3; toP: THREE.Vector3; fromT: THREE.Vector3; toT: THREE.Vector3 } | null = null;
    flyRef.current = (id: string | null) => {
      const activeMap = stateRef.current.orderMode === "release" ? releasePositions : positions;
      const target = id ? activeMap.get(id) : undefined;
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

    const ray = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let downAt: { x: number; y: number } | null = null;
    let hoverId: string | null = null;
    let hoverDirty = false;
    let hoverClientX = 0;
    let hoverClientY = 0;
    let lastHoverTime = 0;
    let canvasRect = renderer.domElement.getBoundingClientRect();

    const pickAt = (clientX: number, clientY: number): string | null => {
      const w = canvasRect.width || 1;
      const h = canvasRect.height || 1;
      pointer.x = ((clientX - canvasRect.left) / w) * 2 - 1;
      pointer.y = -((clientY - canvasRect.top) / h) * 2 + 1;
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
      if (ev.button === 0) downAt = { x: ev.clientX, y: ev.clientY };
      fly = null;
      controls.autoRotate = false;
    };
    const onUp = (ev: PointerEvent) => {
      if (ev.button !== 0 || !downAt) return;
      const moved = Math.hypot(ev.clientX - downAt.x, ev.clientY - downAt.y);
      downAt = null;
      if (moved > 6) return;
      const id = pickAt(ev.clientX, ev.clientY);
      if (id === "__coming_soon_sw__") {
        stateRef.current.onOpenComingSoon?.();
        return;
      }
      if (id) stateRef.current.onSelect(id);
    };
    const onMove = (ev: PointerEvent) => {
      if (ev.buttons !== 0 || ev.pointerType === "touch") return;
      hoverClientX = ev.clientX;
      hoverClientY = ev.clientY;
      hoverDirty = true;
    };
    const onContext = (ev: MouseEvent) => {
      ev.preventDefault();
    };
    renderer.domElement.addEventListener("pointerdown", onDown);
    renderer.domElement.addEventListener("pointerup", onUp);
    renderer.domElement.addEventListener("pointermove", onMove, { passive: true });
    renderer.domElement.addEventListener("contextmenu", onContext);

    const resize = () => {
      const w = mount.clientWidth || 1;
      const h = mount.clientHeight || 1;
      renderer.setSize(w, h);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      canvasRect = renderer.domElement.getBoundingClientRect();
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(mount);

    const swTimelineBase = positions.get("doomsday")?.clone() ?? new THREE.Vector3(doomsdayX + 2.4, 6.5, 0);
    const swReleaseBase = releasePositions.get("doomsday")?.clone() ?? swTimelineBase.clone();
    const swTimelinePos = swTimelineBase.clone().add(new THREE.Vector3(12.5, 0, 0));
    const swReleasePos = swReleaseBase.clone().add(new THREE.Vector3(12.5, 0, 0));
    const swGroup = new THREE.Group();
    swGroup.position.copy(stateRef.current.orderMode === "release" ? swReleasePos : swTimelinePos);
    const swBillboard = new THREE.Group();
    swGroup.add(swBillboard);
    const swW = 5.4;
    const swH = swW * 1.5;
    const swGlow = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: dot,
        color: new THREE.Color("#fbbf24"),
        transparent: true,
        depthWrite: false,
        opacity: 0.24,
        blending: THREE.AdditiveBlending,
        fog: false,
      }),
    );
    swGlow.scale.set(swW * 1.9, swH * 1.55, 1);
    swGlow.position.set(0, 0, -0.28);
    swGlow.renderOrder = 2;
    swBillboard.add(swGlow);
    const swFrame = new THREE.Mesh(
      getPlaneGeo(swW + 0.24, swH + 0.24),
      new THREE.MeshBasicMaterial({ color: new THREE.Color("#fbbf24"), transparent: true, opacity: 0.92 }),
    );
    swFrame.position.set(0, 0, -0.03);
    swFrame.renderOrder = 5;
    swBillboard.add(swFrame);
    const swMesh = new THREE.Mesh(
      getPlaneGeo(swW, swH),
      new THREE.MeshBasicMaterial({ map: loadTex("poster-secretwars"), transparent: true, opacity: 0.98 }),
    );
    swMesh.renderOrder = 6;
    swMesh.userData = { nodeId: "__coming_soon_sw__" };
    swBillboard.add(swMesh);
    const swLabelCanvas = document.createElement("canvas");
    swLabelCanvas.width = 512;
    swLabelCanvas.height = 176;
    const swLabelCtx = swLabelCanvas.getContext("2d");
    if (swLabelCtx) {
      swLabelCtx.textAlign = "center";
      swLabelCtx.fillStyle = "rgba(251, 191, 36, 0.2)";
      swLabelCtx.beginPath();
      swLabelCtx.roundRect(138, 12, 236, 38, 19);
      swLabelCtx.fill();
      swLabelCtx.strokeStyle = "rgba(251, 191, 36, 0.72)";
      swLabelCtx.lineWidth = 2;
      swLabelCtx.stroke();
      swLabelCtx.fillStyle = "#fde68a";
      swLabelCtx.font = "800 20px system-ui, sans-serif";
      swLabelCtx.fillText("COMING SOON", 256, 38);
      swLabelCtx.fillStyle = "#ffffff";
      swLabelCtx.font = "800 30px system-ui, sans-serif";
      swLabelCtx.fillText("SECRET WARS", 256, 94);
      swLabelCtx.fillStyle = "rgba(226, 232, 240, 0.82)";
      swLabelCtx.font = "600 22px system-ui, sans-serif";
      swLabelCtx.fillText("17 Des 2027 · Phase 6", 256, 130);
    }
    const swLabelTex = new THREE.CanvasTexture(swLabelCanvas);
    swLabelTex.colorSpace = THREE.SRGBColorSpace;
    const swLabel = new THREE.Sprite(
      new THREE.SpriteMaterial({ map: swLabelTex, transparent: true, depthWrite: false }),
    );
    swLabel.scale.set(5.0, 1.72, 1);
    swLabel.position.set(0, 5.4, 0);
    swLabel.renderOrder = 9;
    swBillboard.add(swLabel);
    pickables.push(swMesh);
    scene.add(swGroup);
    const swLineGeo = new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(-9.4, 0, -0.2),
      new THREE.Vector3(-3.0, 0, -0.2),
    ]);
    const swLineMat = new THREE.LineDashedMaterial({
      color: "#fbbf24",
      dashSize: 0.9,
      gapSize: 0.55,
      transparent: true,
      opacity: 0.85,
    });
    const swLine = new THREE.Line(swLineGeo, swLineMat);
    swLine.computeLineDistances();
    swGroup.add(swLine);

    const clock = new THREE.Clock();
    let raf = 0;
    let readySent = false;
    let paused = false;
    let prevCursor = "grab";
    const MAX_LABEL_UPDATES_PER_FRAME = 4;
    const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

    const tick = () => {
      if (paused) return;
      raf = requestAnimationFrame(tick);
      const dt = Math.min(clock.getDelta(), 0.05);
      const t = clock.elapsedTime;
      const { selectedId: sel, watched: wat, visibleIds: visIds, orderMode: ord, activeThread: thread } = stateRef.current;
      const isTimeline = ord === "timeline";
      timelineDecor.visible = isTimeline;
      releaseDecor.visible = !isTimeline;

      const swTarget = isTimeline ? swTimelinePos : swReleasePos;
      if (swGroup.position.distanceToSquared(swTarget) > 1e-5) {
        swGroup.position.lerp(swTarget, reduced ? 1 : Math.min(1, dt * 6));
        if (swGroup.position.distanceToSquared(swTarget) <= 1e-5) swGroup.position.copy(swTarget);
      }
      swBillboard.quaternion.copy(camera.quaternion);
      if (!reduced) {
        swBillboard.position.y = Math.sin(t * 0.55 + 1.1) * 0.16;
        swBillboard.position.x = Math.sin(t * 0.38 + 1.5) * 0.08;
      }

      if (hoverDirty) {
        const now = performance.now();
        if (now - lastHoverTime >= 33) {
          hoverDirty = false;
          lastHoverTime = now;
          hoverId = pickAt(hoverClientX, hoverClientY);
          const nextCursor = hoverId ? "pointer" : "grab";
          if (nextCursor !== prevCursor) {
            prevCursor = nextCursor;
            renderer.domElement.style.cursor = nextCursor;
          }
        }
      }

      if (fly) {
        fly.t += dt / fly.dur;
        const k = easeInOut(Math.min(fly.t, 1));
        camera.position.lerpVectors(fly.fromP, fly.toP, k);
        controls.target.lerpVectors(fly.fromT, fly.toT, k);
        if (fly.t >= 1) fly = null;
      }

      if (!reduced) {
        sharedTimeUniform.value = t;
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
          (layer.points.material as THREE.PointsMaterial).opacity =
            layer.base * (0.88 + 0.12 * Math.sin(t * 0.9 + layer.phase));
        }
        for (const f of flickerMats) {
          if (f.inTimeline && !isTimeline) continue;
          const flicker =
            0.45 +
            0.35 * Math.sin(t * f.speed * 2.3 + f.phase) +
            0.2 * Math.sin(t * f.speed * 5.7 + f.phase * 1.7);
          f.mat.opacity = f.base * THREE.MathUtils.clamp(flicker, 0.12, 1);
        }
        for (const mist of mistSprites) {
          if (mist.inTimeline && !isTimeline) continue;
          mist.mat.opacity = mist.base * (0.78 + 0.22 * Math.sin(t * 0.6 + mist.phase));
        }
        for (const fp of flowParticles) {
          if (fp.inTimeline && !isTimeline) continue;
          const u = fp.uMin + ((fp.offset + t * fp.speed) % fp.uSpan);
          const fIdx = u * fp.lutSegs;
          const i0 = Math.min(fp.lutSegs - 1, Math.floor(fIdx));
          const frac = fIdx - i0;
          const b0 = i0 * 3;
          const b1 = b0 + 3;
          const lut = fp.lut;
          const px = lut[b0]! + (lut[b1]! - lut[b0]!) * frac;
          const py = lut[b0 + 1]! + (lut[b1 + 1]! - lut[b0 + 1]!) * frac;
          const pz = lut[b0 + 2]! + (lut[b1 + 2]! - lut[b0 + 2]!) * frac;
          fp.sprite.position.set(px, py + fp.dy, pz + fp.dz);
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

      const camDist = camera.position.distanceTo(controls.target);
      const nearFade = THREE.MathUtils.clamp(1.35 - camDist / 55, 0.12, 1);
      dust.mat.opacity = 0.3 * nearFade;
      foreground.mat.opacity = 0.18 * nearFade;
      const labelFactor = THREE.MathUtils.clamp(camDist / 45, 1, 1.28);
      const lerp6 = Math.min(1, dt * 6);
      const lerp8 = Math.min(1, dt * 8);
      const lerp7 = Math.min(1, dt * 7);
      const selConnected = sel !== null ? connectedTo.get(sel) : undefined;
      let labelUpdatesThisFrame = 0;

      for (const g of groups) {
        const targetPos = isTimeline ? g.timelinePos : g.releasePos;
        if (g.group.position.distanceToSquared(targetPos) > 1e-5) {
          g.group.position.lerp(targetPos, reduced ? 1 : lerp6);
          if (g.group.position.distanceToSquared(targetPos) <= 1e-5) g.group.position.copy(targetPos);
        }
        g.connectorGroup.visible = isTimeline;
        const fanTargetX = isTimeline ? g.fanX : 0;
        const fanTargetRotation = isTimeline ? g.fanRotation : 0;
        g.fan.position.x += (fanTargetX - g.fan.position.x) * (reduced ? 1 : lerp6);
        g.fan.rotation.z += (fanTargetRotation - g.fan.rotation.z) * (reduced ? 1 : lerp6);
        const fanTargetZ = isTimeline ? g.fanZ : 0;
        g.fan.position.z += (fanTargetZ - g.fan.position.z) * (reduced ? 1 : lerp6);
        const labelTargetX = isTimeline ? g.fanLabelX : 0;
        g.label.position.x += (labelTargetX - g.label.position.x) * (reduced ? 1 : lerp6);
        const isSel = g.node.id === sel;
        const filteredOut = !visIds.has(g.node.id);
        const threadDimmed = thread !== null && g.node.thread !== thread && g.node.kind !== "doomsday";
        const focusDimmed = sel !== null && !isSel && !(selConnected?.has(g.node.id) ?? false);
        const targetScale = isSel ? 1.18 : !filteredOut && hoverId === g.node.id ? 1.08 : 1;
        const currScale = g.billboard.scale.x;
        if (Math.abs(targetScale - currScale) > 1e-4) {
          const nextScale = currScale + (targetScale - currScale) * lerp8;
          g.billboard.scale.setScalar(Math.abs(targetScale - nextScale) <= 1e-4 ? targetScale : nextScale);
        }
        g.billboard.quaternion.copy(camera.quaternion);
        if (!reduced) {
          g.billboard.position.y = Math.sin(t * 0.55 + g.phase) * 0.16;
          g.billboard.position.x = Math.sin(t * 0.38 + g.phase * 1.3) * 0.08;
          g.billboard.rotateZ(Math.sin(t * 0.45 + g.phase) * 0.025);
        }
        g.label.scale.set(g.labelBase[0] * labelFactor, g.labelBase[1] * labelFactor, 1);
        const targetOpacity = filteredOut ? 0.07 : threadDimmed ? 0.16 : focusDimmed ? 0.42 : 1;
        if (Math.abs(targetOpacity - g.currentOpacity) > 0.001) {
          const nextOp = g.currentOpacity + (targetOpacity - g.currentOpacity) * lerp6;
          g.currentOpacity = Math.abs(targetOpacity - nextOp) <= 0.001 ? targetOpacity : nextOp;
          for (const { mat, base } of g.mats) {
            mat.opacity = g.currentOpacity * base;
          }
          for (const { mat, base } of g.connectorMats) {
            mat.uniforms.uOpacity!.value = g.currentOpacity * base;
          }
        }
        const isWatched = wat.has(g.node.id);
        if (isWatched !== g.watchedRendered || ord !== g.orderRendered) {
          if (isWatched !== g.watchedRendered) {
            g.frameMat.color.set(isWatched ? "#8fbc9f" : g.defaultFrameColor);
          }
          const cacheKey = `${g.node.id}|${isWatched ? 1 : 0}|${ord}`;
          let nextTex = labelTexCache.get(cacheKey);
          if (!nextTex) {
            if (labelUpdatesThisFrame >= MAX_LABEL_UPDATES_PER_FRAME) continue;
            labelUpdatesThisFrame += 1;
            nextTex = makeLabelTexture(g.node, isWatched, ord);
            labelTexCache.set(cacheKey, nextTex);
          }
          g.watchedRendered = isWatched;
          g.orderRendered = ord;
          const labelMat = g.label.material as THREE.SpriteMaterial;
          if (labelMat.map !== nextTex) {
            labelMat.map = nextTex;
            labelMat.needsUpdate = true;
          }
        }
      }

      for (const e of edgeMats) {
        const active = sel !== null && (e.from === sel || e.to === sel);
        const target = active ? 0.95 : 0;
        if (Math.abs(target - e.mat.opacity) > 0.002) {
          const nextOp = e.mat.opacity + (target - e.mat.opacity) * lerp7;
          e.mat.opacity = Math.abs(target - nextOp) <= 0.002 ? target : nextOp;
          (e.mat.userData.mesh as THREE.Mesh).visible = e.mat.opacity > 0.02;
        }
      }

      controls.update();
      controls.target.x = THREE.MathUtils.clamp(controls.target.x, -215, 215);
      controls.target.y = THREE.MathUtils.clamp(controls.target.y, -52, 52);
      controls.target.z = THREE.MathUtils.clamp(controls.target.z, -12, 12);
      sky.position.copy(camera.position);
      renderer.render(scene, camera);
      if (!readySent) {
        readySent = true;
        stateRef.current.onReady?.();
      }
    };
    const onVisibility = () => {
      if (document.hidden) {
        paused = true;
        cancelAnimationFrame(raf);
      } else if (paused) {
        paused = false;
        clock.getDelta();
        tick();
      }
    };
    const onContextLost = (e: Event) => {
      e.preventDefault();
      paused = true;
      cancelAnimationFrame(raf);
      setContextLost(true);
    };
    const onContextRestored = () => {
      setContextLost(false);
      if (!document.hidden && paused) {
        paused = false;
        clock.getDelta();
        tick();
      }
    };
    document.addEventListener("visibilitychange", onVisibility);
    renderer.domElement.addEventListener("webglcontextlost", onContextLost);
    renderer.domElement.addEventListener("webglcontextrestored", onContextRestored);
    tick();

    return () => {
      paused = true;
      cancelAnimationFrame(raf);
      document.removeEventListener("visibilitychange", onVisibility);
      renderer.domElement.removeEventListener("webglcontextlost", onContextLost);
      renderer.domElement.removeEventListener("webglcontextrestored", onContextRestored);
      ro.disconnect();
      controls.removeEventListener("start", onControlStart);
      renderer.domElement.removeEventListener("pointerdown", onDown);
      renderer.domElement.removeEventListener("pointerup", onUp);
      renderer.domElement.removeEventListener("pointermove", onMove);
      renderer.domElement.removeEventListener("contextmenu", onContext);
      controls.dispose();
      const disposedTextures = new Set<THREE.Texture>();
      const disposedGeos = new Set<THREE.BufferGeometry>();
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
        if (mesh.geometry && !disposedGeos.has(mesh.geometry)) {
          disposedGeos.add(mesh.geometry);
          mesh.geometry.dispose();
        }
        const mat = (mesh as THREE.Mesh).material as THREE.Material | THREE.Material[] | undefined;
        if (Array.isArray(mat)) mat.forEach(disposeMat);
        else if (mat) disposeMat(mat);
      });
      texCache.forEach((tex) => {
        if (!disposedTextures.has(tex)) {
          disposedTextures.add(tex);
          tex.dispose();
        }
      });
      texCache.clear();
      labelTexCache.forEach((tex) => {
        if (!disposedTextures.has(tex)) {
          disposedTextures.add(tex);
          tex.dispose();
        }
      });
      labelTexCache.clear();
      if (!disposedTextures.has(dot)) dot.dispose();
      if (!disposedTextures.has(cometTex)) cometTex.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === mount) mount.removeChild(renderer.domElement);
      flyRef.current = null;
    };
  }, [reloadNonce]);

  return (
    <div ref={mountRef} className="absolute inset-0" aria-label="Peta semesta 3D recap Doomsday" role="img">
      {contextLost && (
        <div className="absolute inset-0 z-40 flex flex-col items-center justify-center gap-3 bg-[#020308]/95 px-6 text-center">
          <p className="font-display text-sm font-bold text-white">
            Konteks grafis 3D sempat terputus di perangkat kamu.
          </p>
          <button
            type="button"
            onClick={() => setReloadNonce((n) => n + 1)}
            className="font-display rounded-full bg-[var(--accent)] px-4 py-2 text-xs font-bold text-[var(--on-accent)] transition hover:brightness-110"
          >
            Muat Ulang Peta 3D
          </button>
        </div>
      )}
    </div>
  );
});
