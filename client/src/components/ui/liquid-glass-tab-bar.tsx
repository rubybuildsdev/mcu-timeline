"use client";

import React, { useState, useRef, useEffect, useCallback } from "react";
import { LiquidGlass } from "./apple-tahoe-liquid-glass-button";

export interface LiquidGlassTabItem {
  id: string;
  label: string;
  icon?: React.ReactNode;
  badge?: React.ReactNode;
  title?: string;
}

export interface LiquidGlassTabBarProps {
  items?: LiquidGlassTabItem[];
  value?: string | null;
  onChange?: (id: string) => void;
  className?: string;
  ariaLabel?: string;
  appearance?: "dark" | "light";
  orientation?: "horizontal" | "vertical";
  layout?: "stacked" | "inline";
  size?: "default" | "sm" | "xs";
  allowReselect?: boolean;
  fullWidth?: boolean;
  activeColor?: string;
  nested?: boolean;
}

const HomeIcon = () => (
  <svg viewBox="0 0 24 24" className="h-[22px] w-[22px]" fill="currentColor" aria-hidden="true">
    <path d="M11.18 3.22a1.3 1.3 0 0 1 1.64 0l7.4 6.18c.49.41.78 1.02.78 1.66v7.44A2.5 2.5 0 0 1 18.5 21h-3.75a1 1 0 0 1-1-1v-4.25a1.75 1.75 0 0 0-3.5 0V20a1 1 0 0 1-1 1H5.5A2.5 2.5 0 0 1 3 18.5v-7.44c0-.64.29-1.25.78-1.66l7.4-6.18Z" />
  </svg>
);

const ExploreIcon = () => (
  <svg viewBox="0 0 24 24" className="h-[22px] w-[22px]" fill="currentColor" aria-hidden="true">
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M12 2.75a9.25 9.25 0 1 0 0 18.5 9.25 9.25 0 0 0 0-18.5Zm3.85 5.4L13.85 13.85 8.15 15.85 10.15 10.15 15.85 8.15ZM12 10.9a1.1 1.1 0 1 0 0 2.2 1.1 1.1 0 0 0 0-2.2Z"
    />
  </svg>
);

const InboxIcon = () => (
  <svg viewBox="0 0 24 24" className="h-[22px] w-[22px]" fill="currentColor" aria-hidden="true">
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M6 4H18A3 3 0 0 1 21 7V17A3 3 0 0 1 18 20H6A3 3 0 0 1 3 17V7A3 3 0 0 1 6 4ZM5.2 6.7V12.6H9.4A2.6 2.6 0 0 0 14.6 12.6H18.8V6.7A0.5 0.5 0 0 0 18.3 6.2H5.7A0.5 0.5 0 0 0 5.2 6.7Z"
    />
  </svg>
);

const SavedIcon = () => (
  <svg viewBox="0 0 24 24" className="h-[22px] w-[22px]" fill="currentColor" aria-hidden="true">
    <path d="M6.75 3.5h10.5A2.25 2.25 0 0 1 19.5 5.75v14.32a.85.85 0 0 1-1.36.68L12 16.15l-6.14 4.6a.85.85 0 0 1-1.36-.68V5.75A2.25 2.25 0 0 1 6.75 3.5Z" />
  </svg>
);

const ProfileIcon = () => (
  <svg viewBox="0 0 24 24" className="h-[22px] w-[22px]" fill="currentColor" aria-hidden="true">
    <circle cx="12" cy="7.75" r="4" />
    <path d="M4.25 19.25c0-3.38 3.47-5.75 7.75-5.75s7.75 2.37 7.75 5.75c0 .83-.67 1.5-1.5 1.5H5.75c-.83 0-1.5-.67-1.5-1.5Z" />
  </svg>
);

const DEFAULT_ITEMS: LiquidGlassTabItem[] = [
  { id: "home", label: "Home", icon: <HomeIcon /> },
  { id: "explore", label: "Explore", icon: <ExploreIcon /> },
  { id: "inbox", label: "Inbox", icon: <InboxIcon /> },
  { id: "saved", label: "Saved", icon: <SavedIcon /> },
  { id: "profile", label: "Profile", icon: <ProfileIcon /> },
];

function rubberBandClamp(
  val: number,
  min: number,
  max: number,
  overscroll = 14,
): number {
  if (val < min) {
    const excess = min - val;
    return min - overscroll * (1 - Math.exp(-excess / 42));
  }
  if (val > max) {
    const excess = val - max;
    return max + overscroll * (1 - Math.exp(-excess / 42));
  }
  return val;
}

export function LiquidGlassTabBar({
  items = DEFAULT_ITEMS,
  value: controlledValue,
  onChange,
  className = "",
  ariaLabel = "Navigation",
  appearance = "dark",
  orientation = "horizontal",
  layout = "stacked",
  size = "default",
  allowReselect = false,
  fullWidth = false,
  activeColor,
  nested = false,
}: LiquidGlassTabBarProps) {
  const [internalId, setInternalId] = useState<string | null>(items[0]?.id ?? "home");
  const activeId = controlledValue !== undefined ? controlledValue : internalId;
  const activeIndex = activeId ? items.findIndex((item) => item.id === activeId) : -1;
  const isVertical = orientation === "vertical";
  const isDark = appearance === "dark";
  const padSize = size === "xs" ? 3 : size === "sm" ? 4 : 5;

  const barRef = useRef<HTMLDivElement>(null);
  const baseLayerRef = useRef<HTMLDivElement>(null);
  const lensRef = useRef<HTMLDivElement>(null);
  const restFillRef = useRef<HTMLDivElement>(null);
  const glassShellRef = useRef<HTMLDivElement>(null);
  const activeLayerRef = useRef<HTMLDivElement>(null);

  const gestureRef = useRef({
    downCoord: 0,
    downTime: 0,
    didDrag: false,
    startCenter: 0,
  });

  const physicsRef = useRef({
    pos: 0,
    vel: 0,
    targetPos: 0,
    lift: 0,
    vLift: 0,
    targetLift: 0,
    dragging: false,
    initialized: false,
    visible: activeIndex >= 0,
    barWidth: 0,
    barHeight: 64,
    padding: padSize,
    slotSize: 0,
    reducedMotion: false,
  });

  const rafRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number | null>(null);
  const settleTimerRef = useRef<number | null>(null);

  useEffect(() => {
    if (typeof window !== "undefined") {
      physicsRef.current.reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
    }
  }, []);

  const getTabCenter = useCallback((index: number, slot: number, pad: number) => {
    return pad + (index + 0.5) * slot;
  }, []);

  const measureGeometry = useCallback(() => {
    const bar = barRef.current;
    if (!bar) return null;
    const rect = bar.getBoundingClientRect();
    const barWidth = rect.width;
    const barHeight = rect.height || (size === "xs" ? 32 : size === "sm" ? 36 : 64);
    const axisLen = isVertical ? barHeight : barWidth;
    const inner = Math.max(0, axisLen - padSize * 2);
    const slotSize = inner / Math.max(1, items.length);
    return { barWidth, barHeight, padding: padSize, slotSize };
  }, [isVertical, items.length, padSize, size]);

  const applyDOM = useCallback(
    (center: number, vel: number, lift: number, visible: boolean) => {
      const p = physicsRef.current;
      const lens = lensRef.current;
      const baseLayer = baseLayerRef.current;
      const restFill = restFillRef.current;
      const glassShell = glassShellRef.current;
      const activeLayer = activeLayerRef.current;

      if (!p.slotSize || !p.barWidth || !p.barHeight || !lens) return;

      if (!visible) {
        lens.style.opacity = "0";
        if (baseLayer) baseLayer.style.clipPath = "none";
        return;
      }

      const W = p.barWidth;
      const H = p.barHeight;
      const clampedLift = Math.max(0, Math.min(1.18, lift));
      const visualLift = Math.max(0, Math.min(1, lift));

      const speed = p.reducedMotion ? 0 : Math.abs(vel);
      const velNorm = Math.min(1, speed / 1150);
      const stretchMain = 1 + velNorm * 0.24 * visualLift;
      const squashCross = 1 - velNorm * 0.12 * visualLift;

      const liftGrowMain = nested ? (size === "xs" ? 6 : 8) : size === "xs" ? 10 : size === "sm" ? 14 : 24;
      const liftGrowCross = nested ? (size === "xs" ? 4 : 6) : size === "xs" ? 8 : size === "sm" ? 10 : 18;

      let w: number;
      let h: number;
      let bx: number;
      let by: number;
      let cx: number;
      let cy: number;

      if (isVertical) {
        const restW = W - p.padding * 2;
        const restH = p.slotSize;
        const liftedW = W + liftGrowCross * 0.65;
        const liftedH = p.slotSize + liftGrowMain * 0.6;
        w = Math.max(restW, (restW + (liftedW - restW) * clampedLift) * squashCross);
        h = (restH + (liftedH - restH) * clampedLift) * stretchMain;
        cx = W / 2;
        cy = center;
        bx = cx - w / 2;
        by = cy - h / 2;
      } else {
        const restW = p.slotSize;
        const restH = H - p.padding * 2;
        const liftedW = p.slotSize + liftGrowMain;
        const liftedH = H + liftGrowCross;
        w = (restW + (liftedW - restW) * clampedLift) * stretchMain;
        h = Math.max(restH, (restH + (liftedH - restH) * clampedLift) * squashCross);
        cx = center;
        cy = H / 2;
        bx = cx - w / 2;
        by = cy - h / 2;
      }

      const radius = isVertical ? Math.min(14, h / 2) : Math.min(w, h) / 2;

      lens.style.opacity = "1";
      lens.style.width = `${w.toFixed(2)}px`;
      lens.style.height = `${h.toFixed(2)}px`;
      lens.style.borderRadius = `${radius.toFixed(2)}px`;
      lens.style.transform = `translate3d(${bx.toFixed(2)}px, ${by.toFixed(2)}px, 0)`;

      if (restFill) {
        restFill.style.opacity = `${Math.max(0, 1 - visualLift * 1.9).toFixed(3)}`;
      }
      if (glassShell) {
        glassShell.style.opacity = `${Math.min(1, visualLift * 1.25).toFixed(3)}`;
      }

      if (activeLayer) {
        const mag = p.reducedMotion ? 1 : 1 + (size === "xs" ? 0.1 : 0.14) * visualLift;
        const tx = w / 2 - cx * mag;
        const ty = h / 2 - cy * mag;
        activeLayer.style.width = `${W.toFixed(2)}px`;
        activeLayer.style.height = `${H.toFixed(2)}px`;
        activeLayer.style.transform = `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0) scale(${mag.toFixed(4)})`;
      }

      if (baseLayer) {
        const r = Math.max(0, Math.min(radius, w / 2 - 0.05, h / 2 - 0.05));
        const x1 = bx + r;
        const x2 = Math.max(x1, bx + w - r);
        const y1 = by;
        const y2 = by + h;
        const yTop = by + r;
        const yBot = Math.max(yTop, by + h - r);

        if (isVertical) {
          baseLayer.style.clipPath = `path(evenodd, "M -120 -120 H ${(W + 120).toFixed(1)} V ${(H + 120).toFixed(1)} H -120 Z M ${x1.toFixed(2)} ${y1.toFixed(2)} H ${x2.toFixed(2)} A ${r.toFixed(2)} ${r.toFixed(2)} 0 0 1 ${(bx + w).toFixed(2)} ${yTop.toFixed(2)} V ${yBot.toFixed(2)} A ${r.toFixed(2)} ${r.toFixed(2)} 0 0 1 ${x2.toFixed(2)} ${y2.toFixed(2)} H ${x1.toFixed(2)} A ${r.toFixed(2)} ${r.toFixed(2)} 0 0 1 ${bx.toFixed(2)} ${yBot.toFixed(2)} V ${yTop.toFixed(2)} A ${r.toFixed(2)} ${r.toFixed(2)} 0 0 1 ${x1.toFixed(2)} ${y1.toFixed(2)} Z")`;
        } else {
          baseLayer.style.clipPath = `path(evenodd, "M -120 -120 H ${(W + 120).toFixed(1)} V ${(H + 120).toFixed(1)} H -120 Z M ${x1.toFixed(2)} ${y1.toFixed(2)} H ${x2.toFixed(2)} A ${r.toFixed(2)} ${r.toFixed(2)} 0 0 1 ${x2.toFixed(2)} ${y2.toFixed(2)} H ${x1.toFixed(2)} A ${r.toFixed(2)} ${r.toFixed(2)} 0 0 1 ${x1.toFixed(2)} ${y1.toFixed(2)} Z")`;
        }
      }
    },
    [isVertical, nested, size],
  );

  const startLoop = useCallback(() => {
    if (rafRef.current !== null) return;
    lastTimeRef.current = performance.now();

    const step = (now: number) => {
      const prev = lastTimeRef.current ?? now;
      const dt = Math.min(0.032, Math.max(0.001, (now - prev) / 1000));
      lastTimeRef.current = now;

      const p = physicsRef.current;

      const posStiffness = p.dragging ? 540 : 280;
      const posDamping = p.dragging ? 31 : 20.5;

      const acc = (p.targetPos - p.pos) * posStiffness - p.vel * posDamping;
      p.vel += acc * dt;
      p.pos += p.vel * dt;

      const liftStiffness = p.targetLift > p.lift ? 420 : 280;
      const liftDamping = p.targetLift > p.lift ? 23 : 22;

      const aLift = (p.targetLift - p.lift) * liftStiffness - p.vLift * liftDamping;
      p.vLift += aLift * dt;
      p.lift += p.vLift * dt;
      if (p.lift < 0) p.lift = 0;

      applyDOM(p.pos, p.vel, p.lift, p.visible || p.dragging || p.lift > 0.01);

      const settled =
        !p.dragging &&
        Math.abs(p.targetPos - p.pos) < 0.06 &&
        Math.abs(p.vel) < 0.35 &&
        Math.abs(p.targetLift - p.lift) < 0.002 &&
        Math.abs(p.vLift) < 0.015;

      if (settled) {
        p.pos = p.targetPos;
        p.vel = 0;
        p.lift = p.targetLift;
        p.vLift = 0;
        applyDOM(p.pos, 0, p.lift, p.visible);
        rafRef.current = null;
        return;
      }

      rafRef.current = requestAnimationFrame(step);
    };

    rafRef.current = requestAnimationFrame(step);
  }, [applyDOM]);

  useEffect(() => {
    const syncLayout = () => {
      const geo = measureGeometry();
      if (!geo || !geo.slotSize) return;

      const p = physicsRef.current;
      p.barWidth = geo.barWidth;
      p.barHeight = geo.barHeight;
      p.padding = geo.padding;
      p.slotSize = geo.slotSize;
      p.visible = activeIndex >= 0;

      const targetIdx = activeIndex >= 0 ? activeIndex : 0;
      const center = getTabCenter(targetIdx, geo.slotSize, geo.padding);

      if (!p.initialized) {
        p.pos = center;
        p.targetPos = center;
        p.initialized = true;
        applyDOM(center, 0, p.lift, p.visible);
      } else if (!p.dragging) {
        p.targetPos = center;
        if (p.visible) {
          startLoop();
        } else {
          applyDOM(center, 0, 0, false);
        }
      }
    };

    syncLayout();
    const ro = new ResizeObserver(syncLayout);
    if (barRef.current) ro.observe(barRef.current);
    return () => ro.disconnect();
  }, [activeIndex, applyDOM, getTabCenter, measureGeometry, startLoop]);

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
      if (settleTimerRef.current !== null) {
        window.clearTimeout(settleTimerRef.current);
      }
    };
  }, []);

  const findNearestIndex = (coord: number, slot: number, pad: number) => {
    const rawIdx = Math.round((coord - pad) / Math.max(1, slot) - 0.5);
    return Math.max(0, Math.min(items.length - 1, rawIdx));
  };

  const commitTab = (index: number, withFlight = false) => {
    const clamped = Math.max(0, Math.min(items.length - 1, index));
    const targetItem = items[clamped];
    if (!targetItem) return;

    const p = physicsRef.current;
    p.targetPos = getTabCenter(clamped, p.slotSize, p.padding);

    if (withFlight) {
      p.targetLift = 1;
      if (settleTimerRef.current !== null) {
        window.clearTimeout(settleTimerRef.current);
      }
      settleTimerRef.current = window.setTimeout(() => {
        if (!physicsRef.current.dragging) {
          physicsRef.current.targetLift = 0;
          startLoop();
        }
      }, 210);
    }

    if (controlledValue === undefined) setInternalId(targetItem.id);
    if (allowReselect || targetItem.id !== activeId) {
      onChange?.(targetItem.id);
    }
    startLoop();
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const bar = barRef.current;
    if (!bar) return;
    const deferTouchScroll = isVertical && nested && e.pointerType === "touch";
    if (!deferTouchScroll) {
      bar.setPointerCapture(e.pointerId);
    }

    if (settleTimerRef.current !== null) {
      window.clearTimeout(settleTimerRef.current);
      settleTimerRef.current = null;
    }

    const geo = measureGeometry();
    const p = physicsRef.current;
    if (geo) {
      p.barWidth = geo.barWidth;
      p.barHeight = geo.barHeight;
      p.padding = geo.padding;
      p.slotSize = geo.slotSize;
    }

    const rect = bar.getBoundingClientRect();
    const localCoord = isVertical ? e.clientY - rect.top : e.clientX - rect.left;
    const touchedIdx = findNearestIndex(localCoord, p.slotSize, p.padding);
    const exactCenter = getTabCenter(touchedIdx, p.slotSize, p.padding);

    if (!p.visible) {
      p.pos = exactCenter;
    }

    gestureRef.current = {
      downCoord: isVertical ? e.clientY : e.clientX,
      downTime: performance.now(),
      didDrag: false,
      startCenter: exactCenter,
    };

    if (deferTouchScroll) return;

    p.dragging = true;
    p.targetLift = 1;
    p.targetPos = exactCenter;
    startLoop();
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const p = physicsRef.current;
    if (!p.dragging) return;

    const currentCoord = isVertical ? e.clientY : e.clientX;
    const delta = currentCoord - gestureRef.current.downCoord;
    if (!gestureRef.current.didDrag) {
      if (Math.abs(delta) <= 3) return;
      gestureRef.current.didDrag = true;
    }

    const minC = getTabCenter(0, p.slotSize, p.padding);
    const maxC = getTabCenter(items.length - 1, p.slotSize, p.padding);

    const nextPos = gestureRef.current.startCenter + delta;
    p.targetPos = rubberBandClamp(nextPos, minC, maxC, 12);
    startLoop();
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    const p = physicsRef.current;
    const deferTouchScroll = isVertical && nested && e.pointerType === "touch";
    if (deferTouchScroll && !p.dragging) {
      const moved = Math.abs(e.clientY - gestureRef.current.downCoord);
      if (moved < 8) {
        const targetIdx = findNearestIndex(gestureRef.current.startCenter, p.slotSize, p.padding);
        commitTab(targetIdx, true);
      }
      return;
    }
    if (!p.dragging) return;
    p.dragging = false;

    const elapsed = performance.now() - gestureRef.current.downTime;
    const isQuickTap = !gestureRef.current.didDrag && elapsed < 240;

    const projected = gestureRef.current.didDrag
      ? p.targetPos + p.vel * 0.03
      : p.targetPos;
    const targetIdx = findNearestIndex(projected, p.slotSize, p.padding);

    if (isQuickTap) {
      commitTab(targetIdx, true);
    } else {
      p.targetLift = 0;
      commitTab(targetIdx, false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const nextKey = isVertical ? "ArrowDown" : "ArrowRight";
    const prevKey = isVertical ? "ArrowUp" : "ArrowLeft";
    const cur = activeIndex >= 0 ? activeIndex : 0;
    if (e.key === nextKey) {
      e.preventDefault();
      commitTab((cur + 1) % items.length, true);
    } else if (e.key === prevKey) {
      e.preventDefault();
      commitTab((cur - 1 + items.length) % items.length, true);
    } else if (e.key === "Home") {
      e.preventDefault();
      commitTab(0, true);
    } else if (e.key === "End") {
      e.preventDefault();
      commitTab(items.length - 1, true);
    }
  };

  const heightClass = isVertical
    ? ""
    : size === "xs"
      ? "h-8"
      : size === "sm"
        ? "h-9"
        : "h-[64px]";

  const radiusClass = isVertical ? "rounded-2xl" : "rounded-full";
  const padClass = isVertical
    ? size === "xs"
      ? "py-[3px] px-[3px]"
      : "py-[4px] px-[4px]"
    : size === "xs"
      ? "px-[3px]"
      : size === "sm"
        ? "px-[4px]"
        : "px-[5px]";

  const gridStyle: React.CSSProperties = isVertical
    ? { gridTemplateRows: `repeat(${items.length}, minmax(0, 1fr))` }
    : { gridTemplateColumns: `repeat(${items.length}, minmax(0, 1fr))` };

  const activeTextColor = activeColor ?? (isDark ? "#ffffff" : "#007AFF");

  const renderSlotContent = (item: LiquidGlassTabItem, isActiveLayer: boolean) => {
    const isRow = layout === "inline" || isVertical;
    const textSize =
      size === "xs"
        ? "text-[11px] leading-none"
        : size === "sm"
          ? "text-[11.5px] leading-none sm:text-xs"
          : "text-[11px] leading-[12px]";
    return (
      <div
        key={item.id}
        role={isActiveLayer ? undefined : "tab"}
        aria-selected={isActiveLayer ? undefined : item.id === activeId}
        title={item.title}
        className={`flex h-full min-w-0 items-center ${
          isVertical
            ? "justify-start gap-2.5 px-3 py-2"
            : isRow
              ? "justify-center gap-1.5 px-2.5"
              : "flex-col justify-center gap-[3px]"
        } font-display font-semibold tracking-[-0.01em] ${textSize}`}
        style={{
          color: isActiveLayer
            ? activeTextColor
            : isDark
              ? "rgba(255, 255, 255, 0.78)"
              : "#09090b",
        }}
      >
        {item.icon && (
          <span className="flex shrink-0 items-center justify-center">{item.icon}</span>
        )}
        {item.label && (
          <span className={isVertical ? "min-w-0 flex-1 truncate text-left" : "truncate"}>
            {item.label}
          </span>
        )}
        {item.badge && <span className="shrink-0">{item.badge}</span>}
      </div>
    );
  };

  return (
    <div
      className={`relative inline-flex select-none ${fullWidth ? "w-full" : ""} ${className}`}
    >
      <div
        ref={barRef}
        role="tablist"
        aria-label={ariaLabel}
        aria-orientation={orientation}
        tabIndex={0}
        onKeyDown={handleKeyDown}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onContextMenu={(e) => e.preventDefault()}
        className={`relative flex ${heightClass} ${fullWidth ? "w-full" : ""} cursor-grab ${isVertical && nested ? "touch-pan-y" : "touch-none"} items-center ${radiusClass} ${padClass} focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] active:cursor-grabbing`}
      >
        {!nested ? (
          <LiquidGlass
            aria-hidden="true"
            appearance={appearance}
            material="clear"
            refraction={32}
            blur={0.5}
            dispersion={0.34}
            className={`pointer-events-none absolute inset-0 overflow-hidden ${radiusClass}`}
          />
        ) : (
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-0 overflow-hidden ${radiusClass}`}
            style={
              isDark
                ? {
                    background:
                      "linear-gradient(180deg, rgba(255,255,255,0.11) 0%, rgba(255,255,255,0.04) 55%, rgba(0,0,0,0.18) 100%)",
                    boxShadow: [
                      "inset 0 1px 1px rgba(255, 255, 255, 0.28)",
                      "inset 0 -1px 1px rgba(255, 255, 255, 0.1)",
                      "0 0 0 1px rgba(255, 255, 255, 0.14)",
                    ].join(", "),
                  }
                : {
                    background:
                      "linear-gradient(180deg, rgba(255,255,255,0.66) 0%, rgba(255,255,255,0.50) 55%, rgba(255,255,255,0.58) 100%)",
                    boxShadow: [
                      "inset 0 1.5px 1.5px rgba(255, 255, 255, 0.94)",
                      "inset 0 -1.5px 2px rgba(255, 255, 255, 0.65)",
                      "0 0 0 1px rgba(0, 0, 0, 0.06)",
                    ].join(", "),
                  }
            }
          >
            <div
              className={`absolute inset-0 ${radiusClass} opacity-60`}
              style={{
                padding: "1.25px",
                background: isDark
                  ? "linear-gradient(180deg, rgba(255,255,255,0.58) 0%, rgba(255,255,255,0.14) 50%, rgba(255,255,255,0.34) 100%)"
                  : "linear-gradient(180deg, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0.28) 50%, rgba(255,255,255,0.85) 100%)",
                WebkitMask:
                  "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
                WebkitMaskComposite: "xor",
                maskComposite: "exclude",
              }}
            />
          </div>
        )}

        <div
          aria-hidden="true"
          className={`invisible grid ${isVertical ? "w-full" : "h-full w-full"} items-center`}
          style={gridStyle}
        >
          {items.map((item) => renderSlotContent(item, false))}
        </div>

        <div
          ref={baseLayerRef}
          className={`pointer-events-none absolute inset-0 z-10 flex items-center ${padClass}`}
        >
          <div className="grid h-full w-full items-center" style={gridStyle}>
            {items.map((item) => renderSlotContent(item, false))}
          </div>
        </div>

        <div
          ref={lensRef}
          aria-hidden="true"
          style={{ opacity: 0 }}
          className="pointer-events-none absolute top-0 left-0 z-20 overflow-hidden will-change-transform"
        >
          <div
            ref={restFillRef}
            className="absolute inset-0 rounded-[inherit]"
            style={
              isDark
                ? {
                    background:
                      "linear-gradient(180deg, rgba(255, 255, 255, 0.2) 0%, rgba(255, 255, 255, 0.08) 55%, rgba(10, 14, 24, 0.22) 100%)",
                    boxShadow:
                      "inset 0 1px 0 rgba(255, 255, 255, 0.42), inset 0 -0.5px 0 rgba(255, 255, 255, 0.18), inset 0.5px 0 0 rgba(255, 255, 255, 0.14), inset -0.5px 0 0 rgba(255, 255, 255, 0.1), 0 2px 10px rgba(0, 0, 0, 0.3)",
                  }
                : {
                    backgroundColor: "rgba(0, 0, 0, 0.068)",
                    boxShadow: "inset 0 1px 1px rgba(255, 255, 255, 0.55)",
                  }
            }
          />

          <div
            ref={activeLayerRef}
            style={{ transformOrigin: "0 0" }}
            className={`absolute top-0 left-0 flex items-center ${padClass} will-change-transform`}
          >
            <div className="grid h-full w-full items-center" style={gridStyle}>
              {items.map((item) => renderSlotContent(item, true))}
            </div>
          </div>

          <div
            ref={glassShellRef}
            className="absolute inset-0 rounded-[inherit] opacity-0"
            style={
              isDark
                ? {
                    backdropFilter: nested ? undefined : "saturate(1.75) contrast(1.06) brightness(0.98)",
                    WebkitBackdropFilter: nested ? undefined : "saturate(1.75) contrast(1.06) brightness(0.98)",
                    background:
                      "radial-gradient(ellipse at 50% 50%, rgba(10,14,24,0.14) 40%, rgba(255,255,255,0.09) 82%, rgba(255,255,255,0.2) 100%)",
                    boxShadow: [
                      "0 8px 22px rgba(0, 0, 0, 0.34)",
                      "0 0 0 0.5px rgba(255, 255, 255, 0.16)",
                      "inset 0 1px 1px rgba(255, 255, 255, 0.52)",
                      "inset 0 -0.5px 1px rgba(255, 255, 255, 0.24)",
                      "inset 0.5px 0 1px rgba(255, 255, 255, 0.18)",
                      "inset -0.5px 0 1px rgba(255, 255, 255, 0.12)",
                      "inset 0 0 10px rgba(255, 255, 255, 0.06)",
                    ].join(", "),
                  }
                : {
                    backdropFilter: "saturate(1.75) contrast(1.05) brightness(1.04)",
                    WebkitBackdropFilter: "saturate(1.75) contrast(1.05) brightness(1.04)",
                    background:
                      "radial-gradient(ellipse at 50% 50%, rgba(255,255,255,0.02) 45%, rgba(255,255,255,0.12) 86%, rgba(255,255,255,0.24) 100%)",
                    boxShadow: [
                      "0 8px 22px rgba(0, 0, 0, 0.16)",
                      "0 0 0 0.75px rgba(0, 0, 0, 0.08)",
                      "inset 0 1.5px 2px rgba(255, 255, 255, 0.96)",
                      "inset 0 -1.5px 2px rgba(255, 255, 255, 0.82)",
                      "inset 0 0 10px rgba(255, 255, 255, 0.14)",
                    ].join(", "),
                  }
            }
          >
            <div
              className="absolute inset-0 rounded-[inherit]"
              style={{
                padding: "1.5px",
                background:
                  "linear-gradient(180deg, rgba(255,255,255,0.96) 0%, rgba(255,255,255,0.28) 48%, rgba(255,255,255,0.82) 100%)",
                WebkitMask:
                  "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
                WebkitMaskComposite: "xor",
                maskComposite: "exclude",
              }}
            />

            <div
              className="absolute inset-0 rounded-[inherit] opacity-75"
              style={{
                padding: "2px",
                background: isVertical
                  ? "linear-gradient(180deg, rgba(56,189,248,0.65) 0%, transparent 20%, transparent 80%, rgba(251,146,60,0.55) 100%)"
                  : "linear-gradient(90deg, rgba(56,189,248,0.65) 0%, transparent 18%, transparent 82%, rgba(251,146,60,0.55) 100%)",
                WebkitMask:
                  "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
                WebkitMaskComposite: "xor",
                maskComposite: "exclude",
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export const Component = LiquidGlassTabBar;
export default LiquidGlassTabBar;
