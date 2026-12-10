import { X } from "lucide-react";
import { animate, motion, useMotionValue, useReducedMotion } from "motion/react";
import { useCallback, useEffect, useId, useRef } from "react";
import type { ReactNode } from "react";

interface FluidSheetProps {
  open: boolean;
  onClose: () => void;
  title: string;
  eyebrow?: string;
  children: ReactNode;
  maxWidthClass?: string;
}

interface VelocitySample {
  y: number;
  t: number;
}

/** Apple Designing Fluid Interfaces exponential-decay momentum projection. */
function projectMomentum(velocityPxPerSec: number, decelerationRate = 0.998): number {
  return ((velocityPxPerSec / 1000) * decelerationRate) / (1 - decelerationRate);
}

/** Progressive edge resistance when dragging past the top rest boundary. */
function rubberband(overshoot: number, dimension: number, constant = 0.55): number {
  return (overshoot * dimension * constant) / (dimension + constant * Math.abs(overshoot));
}

export function FluidSheet({
  open,
  onClose,
  title,
  eyebrow,
  children,
  maxWidthClass = "sm:max-w-2xl",
}: FluidSheetProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const surfaceRef = useRef<HTMLDivElement>(null);
  const titleId = useId();
  const prefersReducedMotion = useReducedMotion();

  const y = useMotionValue(0);
  const opacity = useMotionValue(0);
  const closingRef = useRef(false);

  const dragStateRef = useRef<{
    active: boolean;
    pointerId: number | null;
    startClientY: number;
    startOffsetY: number;
    samples: VelocitySample[];
  }>({
    active: false,
    pointerId: null,
    startClientY: 0,
    startOffsetY: 0,
    samples: [],
  });

  const finishClose = useCallback(() => {
    if (!closingRef.current) return;
    const dialog = dialogRef.current;
    closingRef.current = false;
    if (dialog?.open) {
      dialog.close();
    }
    onClose();
  }, [onClose]);

  const animateClose = useCallback(
    (releaseVelocity = 0) => {
      const dialog = dialogRef.current;
      if (!dialog?.open || closingRef.current) return;
      closingRef.current = true;

      if (prefersReducedMotion) {
        animate(opacity, 0, { duration: 0.14, ease: "easeOut" }).then(finishClose);
        return;
      }

      const sheetHeight = surfaceRef.current?.offsetHeight ?? 480;
      const targetY = Math.min(sheetHeight + 48, 560);

      animate(opacity, 0, { duration: 0.2, ease: "easeOut" });
      animate(y, targetY, {
        type: "spring",
        bounce: releaseVelocity > 250 ? 0.12 : 0,
        duration: 0.32,
        velocity: releaseVelocity,
      }).then(finishClose);
    },
    [finishClose, opacity, prefersReducedMotion, y],
  );

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open) {
      closingRef.current = false;
      if (!dialog.open) {
        dialog.showModal();
      }

      if (prefersReducedMotion) {
        y.set(0);
        opacity.set(0);
        animate(opacity, 1, { duration: 0.16, ease: "easeOut" });
      } else {
        const startOffset = window.innerWidth < 640 ? 48 : 24;
        y.set(startOffset);
        opacity.set(0);
        animate(opacity, 1, { duration: 0.22, ease: "easeOut" });
        animate(y, 0, { type: "spring", bounce: 0, duration: 0.36 });
      }
    } else if (dialog.open && !closingRef.current) {
      animateClose(0);
    }
  }, [animateClose, opacity, open, prefersReducedMotion, y]);

  // Handle Escape / cancel event & backdrop press-and-release light dismiss.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleCancel = (event: Event) => {
      event.preventDefault();
      animateClose(0);
    };

    let pressedOutside = false;
    const isOutsideSurface = (clientX: number, clientY: number) => {
      const surface = surfaceRef.current;
      if (!surface) return false;
      const rect = surface.getBoundingClientRect();
      return (
        clientX < rect.left ||
        clientX > rect.right ||
        clientY < rect.top ||
        clientY > rect.bottom
      );
    };

    const handlePointerDown = (event: PointerEvent) => {
      pressedOutside = isOutsideSurface(event.clientX, event.clientY);
    };

    const handlePointerUp = (event: PointerEvent) => {
      if (pressedOutside && isOutsideSurface(event.clientX, event.clientY)) {
        animateClose(0);
      }
      pressedOutside = false;
    };

    dialog.addEventListener("cancel", handleCancel);
    dialog.addEventListener("pointerdown", handlePointerDown);
    dialog.addEventListener("pointerup", handlePointerUp);

    return () => {
      dialog.removeEventListener("cancel", handleCancel);
      dialog.removeEventListener("pointerdown", handlePointerDown);
      dialog.removeEventListener("pointerup", handlePointerUp);
    };
  }, [animateClose]);

  const handleGrabPointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || event.button !== 0) return;
    // Ignore pointer drag when user directly presses the close button inside header.
    if ((event.target as HTMLElement).closest("button, a")) return;

    event.currentTarget.setPointerCapture(event.pointerId);
    y.stop();
    closingRef.current = false;

    const now = performance.now();
    dragStateRef.current = {
      active: true,
      pointerId: event.pointerId,
      startClientY: event.clientY,
      startOffsetY: y.get(),
      samples: [{ y: event.clientY, t: now }],
    };
  };

  const handleGrabPointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const state = dragStateRef.current;
    if (!state.active || state.pointerId !== event.pointerId) return;

    const delta = event.clientY - state.startClientY;
    const rawY = state.startOffsetY + delta;
    const height = surfaceRef.current?.offsetHeight ?? 480;

    // 1:1 downward tracking; progressive rubber-band resistance above rest position.
    const nextY = rawY < 0 ? rubberband(rawY, height, 0.45) : rawY;
    y.set(nextY);

    const now = performance.now();
    state.samples.push({ y: event.clientY, t: now });
    if (state.samples.length > 6) {
      state.samples.shift();
    }
  };

  const handleGrabPointerEnd = (event: React.PointerEvent<HTMLDivElement>) => {
    const state = dragStateRef.current;
    if (!state.active || state.pointerId !== event.pointerId) return;
    state.active = false;
    state.pointerId = null;

    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }

    const now = performance.now();
    const recent = state.samples.filter((s) => now - s.t <= 120);
    let velocity = 0;
    if (recent.length >= 2) {
      const first = recent[0];
      const last = recent[recent.length - 1];
      const dt = (last.t - first.t) / 1000;
      if (dt > 0.005) {
        velocity = (last.y - first.y) / dt;
      }
    }

    const currentY = y.get();
    const projectedY = currentY + projectMomentum(velocity, 0.996);
    const height = surfaceRef.current?.offsetHeight ?? 480;
    const dismissThreshold = Math.min(height * 0.35, 160);

    if (projectedY > dismissThreshold && velocity >= -150) {
      animateClose(Math.max(velocity, 0));
    } else {
      // Snap back with velocity handoff; bounce slightly only on downward-to-upward flicks.
      animate(y, 0, {
        type: "spring",
        bounce: Math.abs(velocity) > 350 ? 0.16 : 0,
        duration: 0.36,
        velocity,
      });
    }
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      className="fluid-dialog m-0 h-dvh max-h-none w-screen max-w-none bg-transparent p-0 sm:p-6"
    >
      <div className="flex min-h-full w-full items-end justify-center sm:items-center">
        <motion.div
          ref={surfaceRef}
          style={{ y, opacity }}
          className={`sheet-surface relative flex max-h-[88dvh] w-full flex-col overflow-hidden rounded-t-[1.75rem] sm:rounded-[1.75rem] ${maxWidthClass}`}
        >
          {/* Draggable header / grabber */}
          <div
            onPointerDown={handleGrabPointerDown}
            onPointerMove={handleGrabPointerMove}
            onPointerUp={handleGrabPointerEnd}
            onPointerCancel={handleGrabPointerEnd}
            className="sheet-header touch-pan-x select-none px-6 pb-4 pt-3 sm:px-7 sm:pt-5"
          >
            <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-[var(--border-strong)] sm:hidden" />
            <div className="flex items-start justify-between gap-4">
              <div>
                {eyebrow ? (
                  <p className="text-xs font-medium tracking-[0.06em] text-[var(--accent-text)] uppercase">
                    {eyebrow}
                  </p>
                ) : null}
                <h1
                  id={titleId}
                  className="mt-1 text-xl font-semibold tracking-[-0.015em] text-[var(--text-primary)] sm:text-2xl"
                >
                  {title}
                </h1>
              </div>

              <button
                type="button"
                onClick={() => animateClose(0)}
                aria-label="Close panel"
                className="tactile-press inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--surface-control)] text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Scrollable sheet body */}
          <div className="overscroll-contain overflow-y-auto px-6 pb-7 pt-2 sm:px-7">
            {children}
          </div>
        </motion.div>
      </div>
    </dialog>
  );
}
