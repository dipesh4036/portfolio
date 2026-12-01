"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

const INTERACTIVE_SELECTOR =
  'a[href], button:not(:disabled), [role="button"], [role="tab"], input[type="range"]:not(:disabled), [data-cursor]:not([data-cursor="native"])';

const NATIVE_CURSOR_SELECTOR =
  'input:not([type="range"]):not([type="checkbox"]):not([type="radio"]):not([type="button"]):not([type="submit"]), textarea, select, [contenteditable="true"], [data-cursor="native"]';

const IDLE_HALF = 10;
const SELECT_HALF_X = 6;
const SELECT_HALF_Y = 10;
const LOCK_PADDING = 5;

export function TargetCursor() {
  const dotRef = React.useRef<HTMLDivElement>(null);
  const tlRef = React.useRef<HTMLDivElement>(null);
  const trRef = React.useRef<HTMLDivElement>(null);
  const brRef = React.useRef<HTMLDivElement>(null);
  const blRef = React.useRef<HTMLDivElement>(null);

  const [enabled, setEnabled] = React.useState(false);
  const [visible, setVisible] = React.useState(false);
  const [isSelecting, setIsSelecting] = React.useState(false);

  const visibleRef = React.useRef(false);
  const isSelectingRef = React.useRef(false);
  const activeTargetRef = React.useRef<HTMLElement | null>(null);
  const mousePos = React.useRef({ x: -100, y: -100 });
  const dotPos = React.useRef({ x: -100, y: -100 });

  const corners = React.useRef({
    tl: { x: -100, y: -100 },
    tr: { x: -100, y: -100 },
    br: { x: -100, y: -100 },
    bl: { x: -100, y: -100 },
  });

  const rafId = React.useRef<number | null>(null);

  React.useEffect(() => {
    const finePointer = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    );
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    const evaluate = () => {
      const shouldEnable = finePointer.matches && !reducedMotion.matches;
      setEnabled(shouldEnable);
      document.documentElement.classList.toggle(
        "has-custom-cursor",
        shouldEnable
      );
    };

    evaluate();
    finePointer.addEventListener("change", evaluate);
    reducedMotion.addEventListener("change", evaluate);

    return () => {
      finePointer.removeEventListener("change", evaluate);
      reducedMotion.removeEventListener("change", evaluate);
      document.documentElement.classList.remove("has-custom-cursor");
    };
  }, []);

  React.useEffect(() => {
    if (!enabled) return;

    const dotLerp = 0.45;
    const cornerLerp = 0.22;

    const tick = () => {
      const mx = mousePos.current.x;
      const my = mousePos.current.y;

      dotPos.current.x += (mx - dotPos.current.x) * dotLerp;
      dotPos.current.y += (my - dotPos.current.y) * dotLerp;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${dotPos.current.x}px, ${dotPos.current.y}px, 0) translate(-50%, -50%)`;
      }

      const halfX = isSelectingRef.current ? SELECT_HALF_X : IDLE_HALF;
      const halfY = isSelectingRef.current ? SELECT_HALF_Y : IDLE_HALF;

      let targetTL = { x: mx - halfX, y: my - halfY };
      let targetTR = { x: mx + halfX, y: my - halfY };
      let targetBR = { x: mx + halfX, y: my + halfY };
      let targetBL = { x: mx - halfX, y: my + halfY };

      const targetEl = activeTargetRef.current;
      if (targetEl && document.contains(targetEl) && !isSelectingRef.current) {
        const rect = targetEl.getBoundingClientRect();
        targetTL = { x: rect.left - LOCK_PADDING, y: rect.top - LOCK_PADDING };
        targetTR = { x: rect.right + LOCK_PADDING, y: rect.top - LOCK_PADDING };
        targetBR = {
          x: rect.right + LOCK_PADDING,
          y: rect.bottom + LOCK_PADDING,
        };
        targetBL = {
          x: rect.left - LOCK_PADDING,
          y: rect.bottom + LOCK_PADDING,
        };
      }

      const c = corners.current;
      c.tl.x += (targetTL.x - c.tl.x) * cornerLerp;
      c.tl.y += (targetTL.y - c.tl.y) * cornerLerp;
      c.tr.x += (targetTR.x - c.tr.x) * cornerLerp;
      c.tr.y += (targetTR.y - c.tr.y) * cornerLerp;
      c.br.x += (targetBR.x - c.br.x) * cornerLerp;
      c.br.y += (targetBR.y - c.br.y) * cornerLerp;
      c.bl.x += (targetBL.x - c.bl.x) * cornerLerp;
      c.bl.y += (targetBL.y - c.bl.y) * cornerLerp;

      if (tlRef.current) {
        tlRef.current.style.transform = `translate3d(${c.tl.x}px, ${c.tl.y}px, 0)`;
      }
      if (trRef.current) {
        trRef.current.style.transform = `translate3d(${c.tr.x}px, ${c.tr.y}px, 0) translateX(-100%)`;
      }
      if (brRef.current) {
        brRef.current.style.transform = `translate3d(${c.br.x}px, ${c.br.y}px, 0) translate(-100%, -100%)`;
      }
      if (blRef.current) {
        blRef.current.style.transform = `translate3d(${c.bl.x}px, ${c.bl.y}px, 0) translateY(-100%)`;
      }

      rafId.current = window.requestAnimationFrame(tick);
    };

    const hideCursor = () => {
      activeTargetRef.current = null;
      if (isSelectingRef.current) {
        isSelectingRef.current = false;
        setIsSelecting(false);
      }
      if (visibleRef.current) {
        visibleRef.current = false;
        setVisible(false);
      }
    };

    const handleMouseMove = (event: MouseEvent) => {
      const x = event.clientX;
      const y = event.clientY;
      mousePos.current.x = x;
      mousePos.current.y = y;

      if (!visibleRef.current) {
        dotPos.current = { x, y };
        corners.current = {
          tl: { x: x - IDLE_HALF, y: y - IDLE_HALF },
          tr: { x: x + IDLE_HALF, y: y - IDLE_HALF },
          br: { x: x + IDLE_HALF, y: y + IDLE_HALF },
          bl: { x: x - IDLE_HALF, y: y + IDLE_HALF },
        };
        visibleRef.current = true;
        setVisible(true);
      }

      const target = event.target;
      if (target instanceof Element) {
        if (target.closest(NATIVE_CURSOR_SELECTOR)) {
          activeTargetRef.current = null;
          if (visibleRef.current) {
            visibleRef.current = false;
            setVisible(false);
          }
          return;
        }

        if (!visibleRef.current) {
          visibleRef.current = true;
          setVisible(true);
        }

        if (!isSelectingRef.current) {
          activeTargetRef.current =
            target.closest<HTMLElement>(INTERACTIVE_SELECTOR);
        }
      } else {
        activeTargetRef.current = null;
      }
    };

    const handleMouseDown = (event: MouseEvent) => {
      if (event.button !== 0) return;
      const target = event.target;
      if (
        target instanceof Element &&
        !target.closest(INTERACTIVE_SELECTOR) &&
        !target.closest(NATIVE_CURSOR_SELECTOR)
      ) {
        isSelectingRef.current = true;
        activeTargetRef.current = null;
        setIsSelecting(true);
      }
    };

    const handleMouseUp = () => {
      if (isSelectingRef.current) {
        isSelectingRef.current = false;
        setIsSelecting(false);
      }
    };

    const handleScroll = () => {
      if (!activeTargetRef.current) return;
      const rect = activeTargetRef.current.getBoundingClientRect();
      const { x, y } = mousePos.current;
      if (
        x < rect.left - LOCK_PADDING ||
        x > rect.right + LOCK_PADDING ||
        y < rect.top - LOCK_PADDING ||
        y > rect.bottom + LOCK_PADDING
      ) {
        activeTargetRef.current = null;
      }
    };

    rafId.current = window.requestAnimationFrame(tick);
    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("mousedown", handleMouseDown, { passive: true });
    window.addEventListener("mouseup", handleMouseUp, { passive: true });
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("blur", hideCursor);
    window.addEventListener("contextmenu", hideCursor);
    document.addEventListener("mouseleave", hideCursor);

    return () => {
      if (rafId.current !== null) {
        window.cancelAnimationFrame(rafId.current);
      }
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("blur", hideCursor);
      window.removeEventListener("contextmenu", hideCursor);
      document.removeEventListener("mouseleave", hideCursor);
    };
  }, [enabled]);

  if (!enabled) {
    return null;
  }

  const cornerBase = cn(
    "pointer-events-none fixed top-0 left-0 z-[100] size-[7px] border-foreground/85 transition-[opacity,width,height] duration-150 will-change-transform",
    visible ? "opacity-100" : "opacity-0",
    isSelecting && "size-[5px]"
  );

  return (
    <>
      <div
        ref={dotRef}
        aria-hidden="true"
        className={cn(
          "pointer-events-none fixed top-0 left-0 z-[101] bg-foreground transition-[width,height,border-radius,opacity] duration-150 will-change-transform",
          isSelecting
            ? "h-[16px] w-[1.5px] rounded-none"
            : "size-[4px] rounded-full",
          visible ? "opacity-100" : "opacity-0"
        )}
      />
      <div
        ref={tlRef}
        aria-hidden="true"
        className={cn(cornerBase, "border-t-[1.5px] border-l-[1.5px]")}
      />
      <div
        ref={trRef}
        aria-hidden="true"
        className={cn(cornerBase, "border-t-[1.5px] border-r-[1.5px]")}
      />
      <div
        ref={brRef}
        aria-hidden="true"
        className={cn(cornerBase, "border-r-[1.5px] border-b-[1.5px]")}
      />
      <div
        ref={blRef}
        aria-hidden="true"
        className={cn(cornerBase, "border-b-[1.5px] border-l-[1.5px]")}
      />
    </>
  );
}
