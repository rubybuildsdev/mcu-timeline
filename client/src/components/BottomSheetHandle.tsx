import { useRef } from "react";

export function BottomSheetHandle({
  onClose,
  label,
  className = "",
}: {
  onClose: () => void;
  label: string;
  className?: string;
}) {
  const dragRef = useRef<{
    pointerId: number;
    startY: number;
    startTime: number;
    sheet: HTMLElement | null;
  } | null>(null);

  const resetSheet = (sheet: HTMLElement | null, animate = true) => {
    if (!sheet) return;
    sheet.style.transition = animate ? "transform 180ms ease-out" : "";
    sheet.style.transform = "";
    window.setTimeout(() => {
      sheet.style.transition = "";
    }, 190);
  };

  return (
    <div
      role="button"
      tabIndex={0}
      aria-label={label}
      title={label}
      className={`flex min-h-7 shrink-0 cursor-grab touch-none select-none items-start justify-center pt-2.5 active:cursor-grabbing md:hidden ${className}`}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          onClose();
        }
      }}
      onPointerDown={(event) => {
        const sheet = event.currentTarget.closest<HTMLElement>("[data-bottom-sheet]");
        dragRef.current = {
          pointerId: event.pointerId,
          startY: event.clientY,
          startTime: performance.now(),
          sheet,
        };
        event.currentTarget.setPointerCapture(event.pointerId);
        if (sheet) sheet.style.transition = "none";
      }}
      onPointerMove={(event) => {
        const drag = dragRef.current;
        if (!drag || drag.pointerId !== event.pointerId || !drag.sheet) return;
        const dy = Math.max(0, event.clientY - drag.startY);
        drag.sheet.style.transform = `translateY(${dy}px)`;
      }}
      onPointerUp={(event) => {
        const drag = dragRef.current;
        if (!drag || drag.pointerId !== event.pointerId) return;
        dragRef.current = null;
        const dy = Math.max(0, event.clientY - drag.startY);
        const elapsed = Math.max(1, performance.now() - drag.startTime);
        const velocity = dy / elapsed;
        if (dy > 72 || (dy > 28 && velocity > 0.55)) {
          if (drag.sheet) {
            drag.sheet.style.transition = "transform 180ms ease-in";
            drag.sheet.style.transform = "translateY(100%)";
            window.setTimeout(onClose, 175);
          } else {
            onClose();
          }
        } else {
          resetSheet(drag.sheet);
        }
      }}
      onPointerCancel={(event) => {
        const drag = dragRef.current;
        if (!drag || drag.pointerId !== event.pointerId) return;
        dragRef.current = null;
        resetSheet(drag.sheet);
      }}
    >
      <div className="h-1 w-10 rounded-full bg-white/25" aria-hidden="true" />
    </div>
  );
}
