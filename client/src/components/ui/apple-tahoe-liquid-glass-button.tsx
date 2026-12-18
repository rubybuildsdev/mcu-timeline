"use client";

import * as React from "react";

type ClassValue = string | false | null | undefined;

type VariantConfig<T extends Record<string, Record<string, ClassValue>>> = {
  variants?: T;
  defaultVariants?: { [K in keyof T]?: keyof T[K] };
};

export type VariantProps<Fn extends (...args: never[]) => unknown> =
  Fn extends (props?: infer P) => unknown ? Omit<NonNullable<P>, "className"> : never;

function cva<T extends Record<string, Record<string, ClassValue>>>(
  base: string,
  config?: VariantConfig<T>,
) {
  return (
    props?: { [K in keyof T]?: keyof T[K] } & { className?: ClassValue },
  ): string => {
    const out: ClassValue[] = [base];
    const variants = config?.variants;
    const defaults = config?.defaultVariants;
    if (variants) {
      for (const key of Object.keys(variants) as Array<keyof T>) {
        const group = variants[key];
        const selected = props?.[key] ?? defaults?.[key];
        if (group && selected !== undefined) {
          out.push(group[selected]);
        }
      }
    }
    if (props?.className) out.push(props.className);
    return cn(...out);
  };
}

const POSITION = new Set(["static", "fixed", "absolute", "relative", "sticky"]);

function cn(...inputs: ClassValue[]): string {
  const classes = inputs.filter(Boolean).join(" ").split(/\s+/).filter(Boolean);
  let lastPos = -1;
  classes.forEach((c, i) => {
    if (POSITION.has(c)) lastPos = i;
  });
  return classes.filter((c, i) => !(POSITION.has(c) && i !== lastPos)).join(" ");
}

export type LiquidGlassMode = "auto" | "refract" | "frost";
export type GlassMaterial = "clear" | "regular";
export type GlassAppearance = "light" | "dark";
export type GlassMotion = "full" | "reduced" | "none";
export type GlassEngine = "chromium" | "webkit" | "gecko";

export interface SquircleOutline {
  path: string;
  width: number;
  height: number;
  radius: number;
}

export interface LiquidGlassOptions {
  material?: GlassMaterial;
  appearance?: GlassAppearance;
  refraction?: number;
  bezel?: number;
  blur?: number;
  saturation?: number;
  brightness?: number;
  dispersion?: number;
  fallbackBlur?: number;
  mode?: LiquidGlassMode;
  interactive?: boolean;
  motion?: GlassMotion;
  fluid?: boolean;
  tint?: string;
}

export const glassVariants = cva("relative isolate rounded-3xl", {
  variants: { material: { clear: "", regular: "" } },
  defaultVariants: { material: "clear" },
});

export const glassButtonVariants = cva(
  [
    "relative isolate inline-flex cursor-pointer select-none items-center justify-center gap-2",
    "rounded-full border-0 bg-transparent outline-none text-foreground",
    "focus-visible:ring-2 focus-visible:ring-white/70",
  ].join(" "),
  {
    variants: {
      material: { clear: "", regular: "" },
      size: {
        default: "px-12 py-5 text-sm font-semibold tracking-wide",
        sm: "px-6 py-2.5 text-xs font-semibold tracking-wide",
        lg: "px-14 py-6 text-base font-semibold tracking-wide",
        icon: "h-11 w-11",
      },
    },
    defaultVariants: { material: "clear", size: "default" },
  },
);

export interface LiquidGlassProps
  extends React.HTMLAttributes<HTMLDivElement>,
    LiquidGlassOptions,
    Omit<VariantProps<typeof glassVariants>, "material"> {
  asChild?: boolean;
}

export interface LiquidGlassButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    LiquidGlassOptions,
    Omit<VariantProps<typeof glassButtonVariants>, "material"> {
  asChild?: boolean;
}

export interface LiquidGlassViewportProps extends React.HTMLAttributes<HTMLDivElement> {
  mode?: LiquidGlassMode;
  appearance?: GlassAppearance;
}

const COMPONENT_THEME = {
  "--lg-spring": "cubic-bezier(0.175, 0.885, 0.32, 1.275)",
  "--lg-shadow": "0 2px 8px rgb(0 0 0 / 0.1), 0 8px 24px -6px rgb(0 0 0 / 0.16)",
} as React.CSSProperties;

const useIsoLayoutEffect =
  typeof window !== "undefined" ? React.useLayoutEffect : React.useEffect;

let detectedEngine: GlassEngine | null = null;

export function detectEngine(): GlassEngine {
  if (detectedEngine) return detectedEngine;
  if (typeof navigator === "undefined") return "webkit";
  const ua = navigator.userAgent;
  if (/Firefox\//.test(ua)) {
    detectedEngine = "gecko";
    return detectedEngine;
  }
  const brands = (
    navigator as Navigator & { userAgentData?: { brands?: { brand: string }[] } }
  ).userAgentData?.brands;
  if (brands && brands.length) {
    const chromium = brands.some((b) =>
      /Chromium|Google Chrome|Microsoft Edge/i.test(b.brand),
    );
    detectedEngine = chromium ? "chromium" : "webkit";
    return detectedEngine;
  }
  const chromium =
    /(Chrome|Chromium|Edg|SamsungBrowser)\/\d+/.test(ua) && !/Firefox\//.test(ua);
  detectedEngine = chromium ? "chromium" : "webkit";
  return detectedEngine;
}

let detectedMode: "refract" | "frost" | null = null;

function detectMode(): "refract" | "frost" {
  if (detectedMode) return detectedMode;
  detectedMode = detectEngine() === "chromium" ? "refract" : "frost";
  return detectedMode;
}

interface SpringOptions {
  duration: number;
  bounce: number;
}

const springs = {
  press: { duration: 0.24, bounce: 0.2 },
  release: { duration: 0.5, bounce: 0.42 },
  glow: { duration: 0.42, bounce: 0 },
  track: { duration: 0.18, bounce: 0 },
  layout: { duration: 0.4, bounce: 0.16 },
} as const satisfies Record<string, SpringOptions>;

class Spring {
  value: number;
  velocity = 0;
  target: number;
  private stiffness = 0;
  private damping = 0;

  constructor(value: number, options: SpringOptions) {
    this.value = value;
    this.target = value;
    this.configure(options);
  }

  configure({ duration, bounce }: SpringOptions): this {
    const omega = (2 * Math.PI) / duration;
    this.stiffness = omega * omega;
    this.damping =
      bounce >= 0
        ? (4 * Math.PI * (1 - bounce)) / duration
        : (4 * Math.PI) / (duration * (1 + bounce));
    return this;
  }

  jump(value: number): this {
    this.value = this.target = value;
    this.velocity = 0;
    return this;
  }

  get settled(): boolean {
    return this.value === this.target && this.velocity === 0;
  }

  step(dt: number): this {
    if (this.settled || !(dt > 0)) return this;
    const omega = Math.sqrt(this.stiffness);
    const zeta = this.damping / (2 * omega);
    const x0 = this.value - this.target;
    const v0 = this.velocity;
    let x: number;
    let v: number;
    if (zeta < 1) {
      const wd = omega * Math.sqrt(1 - zeta * zeta);
      const decay = Math.exp(-zeta * omega * dt);
      const a = x0;
      const b = (v0 + zeta * omega * x0) / wd;
      const cos = Math.cos(wd * dt);
      const sin = Math.sin(wd * dt);
      x = decay * (a * cos + b * sin);
      v = decay * ((b * wd - zeta * omega * a) * cos - (a * wd + zeta * omega * b) * sin);
    } else if (zeta === 1) {
      const decay = Math.exp(-omega * dt);
      const b = v0 + omega * x0;
      x = decay * (x0 + b * dt);
      v = decay * (b - omega * (x0 + b * dt));
    } else {
      const root = omega * Math.sqrt(zeta * zeta - 1);
      const r1 = -zeta * omega + root;
      const r2 = -zeta * omega - root;
      const c2 = (v0 - r1 * x0) / (r2 - r1);
      const c1 = x0 - c2;
      const e1 = Math.exp(r1 * dt);
      const e2 = Math.exp(r2 * dt);
      x = c1 * e1 + c2 * e2;
      v = c1 * r1 * e1 + c2 * r2 * e2;
    }
    const scale = Math.max(1, Math.abs(this.target), Math.abs(x0));
    if (Math.abs(x) < 1e-4 * scale && Math.abs(v) < 1e-4 * scale) {
      this.value = this.target;
      this.velocity = 0;
    } else {
      this.value = this.target + x;
      this.velocity = v;
    }
    return this;
  }
}

export function squircleOutline(
  width: number,
  height: number,
  radius: number,
): SquircleOutline {
  const w = Math.max(1, width);
  const h = Math.max(1, height);
  const r = Math.max(0, Math.min(radius, w * 0.5, h * 0.5));
  const k = Math.min(r * 1.28, w * 0.5, h * 0.5);
  const c = r * 0.55228475;
  const path = [
    `M ${k} 0`,
    `L ${w - k} 0`,
    `C ${w - k + c} 0 ${w} ${k - c} ${w} ${k}`,
    `L ${w} ${h - k}`,
    `C ${w} ${h - k + c} ${w - k + c} ${h} ${w - k} ${h}`,
    `L ${k} ${h}`,
    `C ${k - c} ${h} 0 ${h - k + c} 0 ${h - k}`,
    `L 0 ${k}`,
    `C 0 ${k - c} ${k - c} 0 ${k} 0`,
    "Z",
  ].join(" ");
  return { path, width: w, height: h, radius: r };
}

function roundedRectSDF(
  px: number,
  py: number,
  halfW: number,
  halfH: number,
  radius: number,
): number {
  const qx = Math.abs(px) - (halfW - radius);
  const qy = Math.abs(py) - (halfH - radius);
  const ox = Math.max(qx, 0);
  const oy = Math.max(qy, 0);
  return Math.hypot(ox, oy) + Math.min(Math.max(qx, qy), 0) - radius;
}

function bakeDisplacementMap(
  width: number,
  height: number,
  radius: number,
  bezel: number,
  maxDim = 384,
): string {
  if (typeof document === "undefined") return "";
  const w = Math.max(16, Math.round(width));
  const h = Math.max(16, Math.round(height));
  const scale = Math.max(w, h) > maxDim ? maxDim / Math.max(w, h) : 1;
  const cw = Math.max(16, Math.round(w * scale));
  const ch = Math.max(16, Math.round(h * scale));
  const canvas = document.createElement("canvas");
  canvas.width = cw;
  canvas.height = ch;
  const ctx = canvas.getContext("2d");
  if (!ctx) return "";
  const img = ctx.createImageData(cw, ch);
  const data = img.data;
  const halfW = w * 0.5;
  const halfH = h * 0.5;
  const r = Math.min(radius, halfW, halfH);
  const b = Math.max(4, Math.min(bezel, Math.min(halfW, halfH)));

  for (let y = 0; y < ch; y++) {
    const py = ((y + 0.5) / ch) * h - halfH;
    for (let x = 0; x < cw; x++) {
      const px = ((x + 0.5) / cw) * w - halfW;
      const d = roundedRectSDF(px, py, halfW, halfH, r);
      const idx = (y * cw + x) * 4;
      if (d > 0 || -d >= b) {
        data[idx] = 128;
        data[idx + 1] = 128;
        data[idx + 2] = 128;
        data[idx + 3] = 255;
        continue;
      }
      const eps = 0.75;
      const dx =
        roundedRectSDF(px + eps, py, halfW, halfH, r) -
        roundedRectSDF(px - eps, py, halfW, halfH, r);
      const dy =
        roundedRectSDF(px, py + eps, halfW, halfH, r) -
        roundedRectSDF(px, py - eps, halfW, halfH, r);
      const len = Math.hypot(dx, dy) || 1;
      const nx = dx / len;
      const ny = dy / len;
      const t = 1 - Math.min(1, Math.max(0, -d / b));
      const profile = Math.pow(t, 1.45) * (1 + 0.22 * (1 - t));
      const mag = Math.min(1, Math.max(-1, profile));
      data[idx] = Math.round(128 + nx * mag * 127);
      data[idx + 1] = Math.round(128 + ny * mag * 127);
      data[idx + 2] = 128;
      data[idx + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  try {
    return canvas.toDataURL("image/png");
  } catch {
    return "";
  }
}

const SVG_NS = "http://www.w3.org/2000/svg";
let defsHost: SVGDefsElement | null = null;

interface FilterEntry {
  id: string;
  el: SVGFilterElement;
  refs: number;
}

const filterRegistry = new Map<string, FilterEntry>();
const mapCache = new Map<string, string>();
let filterSeq = 0;

function ensureDefsHost(): SVGDefsElement | null {
  if (typeof document === "undefined") return null;
  if (defsHost && defsHost.isConnected) return defsHost;
  const svg = document.createElementNS(SVG_NS, "svg");
  svg.setAttribute("width", "0");
  svg.setAttribute("height", "0");
  svg.setAttribute("aria-hidden", "true");
  svg.style.position = "fixed";
  svg.style.width = "0";
  svg.style.height = "0";
  svg.style.overflow = "hidden";
  svg.style.pointerEvents = "none";
  svg.style.top = "-9999px";
  svg.style.left = "-9999px";
  const defs = document.createElementNS(SVG_NS, "defs");
  svg.appendChild(defs);
  document.body.appendChild(svg);
  defsHost = defs;
  return defsHost;
}

function parseHexTint(hex: string): [number, number, number] | null {
  const clean = hex.trim().replace(/^#/, "");
  if (!/^[0-9a-fA-F]{6}$/.test(clean)) return null;
  return [
    parseInt(clean.slice(0, 2), 16) / 255,
    parseInt(clean.slice(2, 4), 16) / 255,
    parseInt(clean.slice(4, 6), 16) / 255,
  ];
}

function svgEl<K extends keyof SVGElementTagNameMap>(
  tag: K,
  attrs: Record<string, string>,
): SVGElementTagNameMap[K] {
  const el = document.createElementNS(SVG_NS, tag);
  for (const [k, v] of Object.entries(attrs)) {
    el.setAttribute(k, v);
  }
  return el;
}

function acquireFilter(
  width: number,
  height: number,
  radius: number,
  refraction: number,
  bezel: number,
  blur: number,
  dispersion: number,
  tint?: string,
  maxDim = 384,
): string {
  const qw = Math.max(24, Math.round(width / 4) * 4);
  const qh = Math.max(24, Math.round(height / 4) * 4);
  const qr = Math.round(Math.min(radius, qw * 0.5, qh * 0.5));
  const qb = Math.round(Math.max(4, Math.min(bezel, Math.min(qw, qh) * 0.5)));
  const qref = Math.round(Math.max(0, refraction) * 10) / 10;
  const qblur = Math.round(Math.max(0, blur) * 10) / 10;
  const qdisp = Math.round(Math.min(1, Math.max(0, dispersion)) * 20) / 20;
  const key = `${qw}x${qh}-r${qr}-b${qb}-m${maxDim}-ref${qref}-bl${qblur}-d${qdisp}-t${tint ?? ""}`;

  const existing = filterRegistry.get(key);
  if (existing) {
    existing.refs += 1;
    return existing.id;
  }

  const host = ensureDefsHost();
  if (!host) return "";

  const mapKey = `${qw}x${qh}-r${qr}-b${qb}-m${maxDim}`;
  let dataUrl = mapCache.get(mapKey);
  if (!dataUrl) {
    dataUrl = bakeDisplacementMap(qw, qh, qr, qb, maxDim);
    if (!dataUrl) return "";
    if (mapCache.size > 64) {
      const oldest = mapCache.keys().next().value;
      if (oldest) mapCache.delete(oldest);
    }
    mapCache.set(mapKey, dataUrl);
  }

  const id = `lg-tahoe-${++filterSeq}`;
  const filter = svgEl("filter", {
    id,
    filterUnits: "userSpaceOnUse",
    x: "0",
    y: "0",
    width: String(qw),
    height: String(qh),
    "color-interpolation-filters": "sRGB",
  });

  filter.appendChild(
    svgEl("feImage", {
      href: dataUrl,
      result: "map",
      x: "0",
      y: "0",
      width: String(qw),
      height: String(qh),
      preserveAspectRatio: "none",
    }),
  );

  let lastResult = "SourceGraphic";

  if (qdisp > 0.01 && qref > 0) {
    const spread = qref * qdisp * 0.22;
    filter.appendChild(
      svgEl("feDisplacementMap", {
        in: "SourceGraphic",
        in2: "map",
        scale: String(qref + spread),
        xChannelSelector: "R",
        yChannelSelector: "G",
        result: "dispR",
      }),
    );
    filter.appendChild(
      svgEl("feColorMatrix", {
        in: "dispR",
        type: "matrix",
        values: "1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0",
        result: "chanR",
      }),
    );
    filter.appendChild(
      svgEl("feDisplacementMap", {
        in: "SourceGraphic",
        in2: "map",
        scale: String(qref),
        xChannelSelector: "R",
        yChannelSelector: "G",
        result: "dispG",
      }),
    );
    filter.appendChild(
      svgEl("feColorMatrix", {
        in: "dispG",
        type: "matrix",
        values: "0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0",
        result: "chanG",
      }),
    );
    filter.appendChild(
      svgEl("feDisplacementMap", {
        in: "SourceGraphic",
        in2: "map",
        scale: String(Math.max(0, qref - spread)),
        xChannelSelector: "R",
        yChannelSelector: "G",
        result: "dispB",
      }),
    );
    filter.appendChild(
      svgEl("feColorMatrix", {
        in: "dispB",
        type: "matrix",
        values: "0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0",
        result: "chanB",
      }),
    );
    filter.appendChild(
      svgEl("feBlend", {
        in: "chanR",
        in2: "chanG",
        mode: "screen",
        result: "chanRG",
      }),
    );
    filter.appendChild(
      svgEl("feBlend", {
        in: "chanRG",
        in2: "chanB",
        mode: "screen",
        result: "refracted",
      }),
    );
    lastResult = "refracted";
  } else if (qref > 0) {
    filter.appendChild(
      svgEl("feDisplacementMap", {
        in: "SourceGraphic",
        in2: "map",
        scale: String(qref),
        xChannelSelector: "R",
        yChannelSelector: "G",
        result: "refracted",
      }),
    );
    lastResult = "refracted";
  }

  if (qblur > 0) {
    filter.appendChild(
      svgEl("feGaussianBlur", {
        in: lastResult,
        stdDeviation: String(qblur),
        result: "softened",
      }),
    );
    lastResult = "softened";
  }

  const rgb = tint ? parseHexTint(tint) : null;
  if (rgb) {
    const [tr, tg, tb] = rgb;
    filter.appendChild(
      svgEl("feColorMatrix", {
        in: lastResult,
        type: "matrix",
        values: `${(0.76 + tr * 0.24).toFixed(3)} 0 0 0 ${(tr * 0.08).toFixed(3)}  0 ${(0.76 + tg * 0.24).toFixed(3)} 0 0 ${(tg * 0.08).toFixed(3)}  0 0 ${(0.76 + tb * 0.24).toFixed(3)} 0 ${(tb * 0.08).toFixed(3)}  0 0 0 1 0`,
        result: "tinted",
      }),
    );
  }

  host.appendChild(filter);
  filterRegistry.set(key, { id, el: filter, refs: 1 });
  return id;
}

function releaseFilter(id: string): void {
  if (!id) return;
  for (const [key, entry] of filterRegistry.entries()) {
    if (entry.id !== id) continue;
    entry.refs -= 1;
    if (entry.refs <= 0) {
      entry.el.remove();
      filterRegistry.delete(key);
    }
    break;
  }
}

interface ViewportContextValue {
  mode?: LiquidGlassMode;
  appearance?: GlassAppearance;
}

const ViewportContext = React.createContext<ViewportContextValue>({});

export function LiquidGlassViewport({
  mode,
  appearance,
  className,
  children,
  ...rest
}: LiquidGlassViewportProps) {
  const value = React.useMemo(() => ({ mode, appearance }), [mode, appearance]);
  return (
    <ViewportContext.Provider value={value}>
      <div className={cn("relative", className)} {...rest}>
        {children}
      </div>
    </ViewportContext.Provider>
  );
}

function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = React.useState(false);
  React.useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(mq.matches);
    sync();
    mq.addEventListener?.("change", sync);
    return () => mq.removeEventListener?.("change", sync);
  }, []);
  return reduced;
}

function useLiquidGlassSurface<T extends HTMLElement>(
  ref: React.RefObject<T | null>,
  options: LiquidGlassOptions,
) {
  const ctx = React.useContext(ViewportContext);
  const reducedPref = usePrefersReducedMotion();

  const material = options.material ?? "clear";
  const appearance = options.appearance ?? ctx.appearance ?? "light";
  const modePref = options.mode ?? ctx.mode ?? "auto";
  const resolvedMode: "refract" | "frost" =
    modePref === "auto" ? detectMode() : modePref;
  const refraction = options.refraction ?? 32;
  const bezel = options.bezel;
  const blur = options.blur ?? (material === "regular" ? 0.8 : 0.5);
  const saturation = options.saturation ?? 1.5;
  const brightness = options.brightness ?? 0.94;
  const isCoarseMobile =
    typeof window !== "undefined" &&
    (window.matchMedia?.("(pointer: coarse)").matches ||
      (navigator.maxTouchPoints > 0 && window.innerWidth < 1024));
  const dispersion = isCoarseMobile ? 0 : (options.dispersion ?? 0);
  const mapMaxDim = isCoarseMobile ? 128 : 384;
  const fallbackBlur = options.fallbackBlur ?? 16;
  const interactive = options.interactive ?? false;
  const fluid = options.fluid ?? false;
  const tint = options.tint;
  const motionPref = options.motion ?? "full";
  const allowMotion =
    motionPref === "none" ? false : motionPref === "reduced" ? false : !reducedPref;

  const [filterId, setFilterId] = React.useState("");
  const glowRef = React.useRef<HTMLSpanElement | null>(null);

  useIsoLayoutEffect(() => {
    const el = ref.current;
    if (!el || resolvedMode !== "refract") {
      setFilterId("");
      return;
    }

    let currentId = "";
    const rebuild = () => {
      const rect = el.getBoundingClientRect();
      if (rect.width < 4 || rect.height < 4) return;
      const computed = window.getComputedStyle(el);
      const rawRadius = parseFloat(computed.borderTopLeftRadius) || 0;
      const radius = Math.min(rawRadius, rect.width * 0.5, rect.height * 0.5);
      const resolvedBezel =
        bezel ?? Math.min(Math.min(rect.width, rect.height) * 0.5, 44);
      const nextId = acquireFilter(
        rect.width,
        rect.height,
        radius,
        refraction,
        resolvedBezel,
        blur,
        dispersion,
        tint,
        mapMaxDim,
      );
      if (nextId !== currentId) {
        if (currentId) releaseFilter(currentId);
        currentId = nextId;
        setFilterId(nextId);
      }
    };

    rebuild();
    const ro = new ResizeObserver(rebuild);
    ro.observe(el);
    return () => {
      ro.disconnect();
      if (currentId) releaseFilter(currentId);
    };
  }, [ref, resolvedMode, refraction, bezel, blur, dispersion, tint, mapMaxDim]);

  React.useEffect(() => {
    const el = ref.current;
    if (!el || !interactive || !allowMotion) return;

    const scale = new Spring(1, springs.release);
    const shiftX = new Spring(0, springs.track);
    const shiftY = new Spring(0, springs.track);
    const glowOpacity = new Spring(0, springs.glow);
    const glowX = new Spring(50, springs.track);
    const glowY = new Spring(50, springs.track);

    let raf = 0;
    let last = 0;
    let pressed = false;
    let dragStartX = 0;
    let dragStartY = 0;

    const tick = (now: number) => {
      const dt = last ? Math.min(0.05, (now - last) / 1000) : 1 / 60;
      last = now;
      scale.step(dt);
      shiftX.step(dt);
      shiftY.step(dt);
      glowOpacity.step(dt);
      glowX.step(dt);
      glowY.step(dt);

      el.style.transform = `translate3d(${shiftX.value.toFixed(2)}px, ${shiftY.value.toFixed(2)}px, 0) scale(${scale.value.toFixed(4)})`;

      const glow = glowRef.current;
      if (glow) {
        glow.style.opacity = glowOpacity.value.toFixed(3);
        glow.style.background = `radial-gradient(120% 120% at ${glowX.value.toFixed(1)}% ${glowY.value.toFixed(1)}%, ${
          appearance === "dark"
            ? "rgba(255, 255, 255, 0.22)"
            : "rgba(255, 255, 255, 0.42)"
        } 0%, transparent 62%)`;
      }

      if (
        scale.settled &&
        shiftX.settled &&
        shiftY.settled &&
        glowOpacity.settled &&
        glowX.settled &&
        glowY.settled
      ) {
        raf = 0;
        last = 0;
        if (scale.value === 1 && shiftX.value === 0 && shiftY.value === 0) {
          el.style.transform = "";
        }
        return;
      }
      raf = window.requestAnimationFrame(tick);
    };

    const wake = () => {
      if (!raf) raf = window.requestAnimationFrame(tick);
    };

    const updateGlowPos = (event: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      glowX.target = Math.max(0, Math.min(100, ((event.clientX - rect.left) / rect.width) * 100));
      glowY.target = Math.max(0, Math.min(100, ((event.clientY - rect.top) / rect.height) * 100));
    };

    const onEnter = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      glowOpacity.configure(springs.glow).target = 1;
      updateGlowPos(event);
      wake();
    };

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "touch") updateGlowPos(event);
      if (pressed) {
        const dx = Math.max(-8, Math.min(8, (event.clientX - dragStartX) * 0.14));
        const dy = Math.max(-6, Math.min(6, (event.clientY - dragStartY) * 0.14));
        shiftX.target = dx;
        shiftY.target = dy;
      }
      wake();
    };

    const onDown = (event: PointerEvent) => {
      pressed = true;
      dragStartX = event.clientX;
      dragStartY = event.clientY;
      scale.configure(springs.press).target = 0.965;
      glowOpacity.configure(springs.press).target = 1;
      updateGlowPos(event);
      wake();
    };

    const release = () => {
      if (!pressed) return;
      pressed = false;
      scale.configure(springs.release).target = 1;
      shiftX.target = 0;
      shiftY.target = 0;
      wake();
    };

    const onLeave = () => {
      release();
      glowOpacity.configure(springs.glow).target = 0;
      wake();
    };

    el.addEventListener("pointerenter", onEnter);
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerdown", onDown);
    el.addEventListener("pointerup", release);
    el.addEventListener("pointercancel", release);
    el.addEventListener("pointerleave", onLeave);

    return () => {
      if (raf) window.cancelAnimationFrame(raf);
      el.removeEventListener("pointerenter", onEnter);
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerdown", onDown);
      el.removeEventListener("pointerup", release);
      el.removeEventListener("pointercancel", release);
      el.removeEventListener("pointerleave", onLeave);
      el.style.transform = "";
    };
  }, [ref, interactive, allowMotion, appearance]);

  const isDark = appearance === "dark";
  const isRegular = material === "regular";
  const isRefracting = resolvedMode === "refract" && Boolean(filterId);
  const frostSaturation = options.saturation ?? 1.65;
  const frostBrightness = options.brightness ?? 1.02;
  const backdropValue = isRefracting
    ? `url(#${filterId}) saturate(${saturation}) brightness(${brightness})`
    : `blur(${fallbackBlur}px) saturate(${frostSaturation}) brightness(${frostBrightness})`;

  const surfaceStyle: React.CSSProperties = {
    ...COMPONENT_THEME,
    backdropFilter: backdropValue,
    WebkitBackdropFilter: isRefracting ? undefined : backdropValue,
    background: isDark
      ? isRefracting
        ? isRegular
          ? "radial-gradient(ellipse 78% 72% at 50% 50%, rgba(5, 8, 16, 0.72) 0%, rgba(6, 9, 18, 0.58) 58%, rgba(8, 11, 22, 0.18) 100%), linear-gradient(155deg, rgba(255, 255, 255, 0.08) 0%, rgba(6, 9, 18, 0.12) 100%)"
          : "linear-gradient(155deg, rgba(255, 255, 255, 0.14) 0%, rgba(12, 16, 28, 0.28) 44%, rgba(8, 11, 22, 0.38) 100%)"
        : isRegular
          ? "linear-gradient(155deg, rgba(255, 255, 255, 0.12) 0%, rgba(12, 16, 28, 0.58) 48%, rgba(8, 11, 22, 0.72) 100%)"
          : "linear-gradient(155deg, rgba(255, 255, 255, 0.18) 0%, rgba(16, 20, 34, 0.42) 50%, rgba(10, 14, 26, 0.56) 100%)"
      : isRegular
        ? "linear-gradient(155deg, rgba(255, 255, 255, 0.72) 0%, rgba(244, 246, 252, 0.52) 100%)"
        : "linear-gradient(155deg, rgba(255, 255, 255, 0.42) 0%, rgba(255, 255, 255, 0.18) 100%)",
    boxShadow: isDark
      ? isRefracting
        ? "0 10px 28px -8px rgb(0 0 0 / 0.55), inset 0 1px 0 rgba(255, 255, 255, 0.34), inset 0 -0.5px 0 rgba(255, 255, 255, 0.14), inset 0.5px 0 0 rgba(255, 255, 255, 0.12), inset -0.5px 0 0 rgba(255, 255, 255, 0.08), inset 0 0 16px rgba(255, 255, 255, 0.04)"
        : "0 12px 32px -8px rgb(0 0 0 / 0.58), inset 0 1px 0 rgba(255, 255, 255, 0.28), inset 0 -0.5px 0 rgba(255, 255, 255, 0.12), inset 0 0 18px rgba(255, 255, 255, 0.05)"
      : "var(--lg-shadow), inset 0 1px 0 rgba(255, 255, 255, 0.9), inset 0 -1px 0 rgba(255, 255, 255, 0.4)",
    border: isDark ? "1px solid rgba(255, 255, 255, 0.16)" : "1px solid rgba(255, 255, 255, 0.6)",
    textShadow: isDark ? "0 1px 2px rgba(0, 0, 0, 0.72)" : undefined,
    transition: fluid ? "width 0.38s var(--lg-spring), height 0.38s var(--lg-spring)" : undefined,
    willChange: interactive ? "transform" : undefined,
  };

  return { surfaceStyle, glowRef, interactive, resolvedMode };
}

function renderAsChild(
  children: React.ReactNode,
  mergedProps: Record<string, unknown>,
  glowNode: React.ReactNode,
): React.ReactElement | null {
  if (!React.isValidElement(children)) return null;
  const child = children as React.ReactElement<Record<string, unknown>>;
  return React.cloneElement(child, {
    ...mergedProps,
    className: cn(mergedProps.className as ClassValue, child.props.className as ClassValue),
    style: {
      ...(mergedProps.style as React.CSSProperties),
      ...(child.props.style as React.CSSProperties),
    },
    children: (
      <>
        {glowNode}
        {child.props.children as React.ReactNode}
      </>
    ),
  });
}

export const LiquidGlass = React.forwardRef<HTMLDivElement, LiquidGlassProps>(
  function LiquidGlass(
    {
      className,
      style,
      material = "clear",
      appearance,
      refraction,
      bezel,
      blur,
      saturation,
      brightness,
      dispersion,
      fallbackBlur,
      mode,
      interactive,
      motion,
      fluid,
      tint,
      asChild,
      children,
      ...rest
    },
    forwardedRef,
  ) {
    const innerRef = React.useRef<HTMLDivElement | null>(null);
    React.useImperativeHandle(forwardedRef, () => innerRef.current as HTMLDivElement);

    const { surfaceStyle, glowRef, resolvedMode } = useLiquidGlassSurface(innerRef, {
      material,
      appearance,
      refraction,
      bezel,
      blur,
      saturation,
      brightness,
      dispersion,
      fallbackBlur,
      mode,
      interactive,
      motion,
      fluid,
      tint,
    });

    const glowNode = interactive ? (
      <span
        ref={glowRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0"
      />
    ) : null;

    const mergedClass = cn(glassVariants({ material }), className);
    const mergedStyle = { ...surfaceStyle, ...style };

    if (asChild) {
      return renderAsChild(
        children,
        {
          ...rest,
          ref: innerRef,
          className: mergedClass,
          style: mergedStyle,
          "data-lg-mode": resolvedMode,
        },
        glowNode,
      );
    }

    return (
      <div
        ref={innerRef}
        className={mergedClass}
        style={mergedStyle}
        data-lg-mode={resolvedMode}
        {...rest}
      >
        {glowNode}
        {children}
      </div>
    );
  },
);

export const LiquidGlassButton = React.forwardRef<
  HTMLButtonElement,
  LiquidGlassButtonProps
>(function LiquidGlassButton(
  {
    className,
    style,
    material = "clear",
    size = "default",
    appearance,
    refraction,
    bezel,
    blur,
    saturation,
    brightness,
    dispersion,
    fallbackBlur,
    mode,
    interactive = true,
    motion,
    fluid,
    tint,
    asChild,
    type = "button",
    children,
    ...rest
  },
  forwardedRef,
) {
  const innerRef = React.useRef<HTMLButtonElement | null>(null);
  React.useImperativeHandle(forwardedRef, () => innerRef.current as HTMLButtonElement);

  const { surfaceStyle, glowRef, resolvedMode } = useLiquidGlassSurface(innerRef, {
    material,
    appearance,
    refraction,
    bezel,
    blur,
    saturation,
    brightness,
    dispersion,
    fallbackBlur,
    mode,
    interactive,
    motion,
    fluid,
    tint,
  });

  const glowNode = interactive ? (
    <span
      ref={glowRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0"
    />
  ) : null;

  const mergedClass = cn(glassButtonVariants({ material, size }), className);
  const mergedStyle = { ...surfaceStyle, ...style };

  if (asChild) {
    return renderAsChild(
      children,
      {
        ...rest,
        ref: innerRef,
        className: mergedClass,
        style: mergedStyle,
        "data-lg-mode": resolvedMode,
      },
      glowNode,
    );
  }

  return (
    <button
      ref={innerRef}
      type={type}
      className={mergedClass}
      style={mergedStyle}
      data-lg-mode={resolvedMode}
      {...rest}
    >
      {glowNode}
      {children}
    </button>
  );
});
