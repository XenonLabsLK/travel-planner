"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { PointerEvent } from "react";

/** Drag farther than this (px) to send the front card to the back. */
const DISTANCE = 70;
/** ...or flick faster than this (px/ms) after at least MIN_FLICK px. */
const VELOCITY = 0.5;
const MIN_FLICK = 24;
/** Movement below this is a tap, not a drag, so links inside cards still work. */
const DRAG_START = 6;

export type SwipeDirection = -1 | 0 | 1;

export function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);
  return reduced;
}

/**
 * State and pointer handlers for a stack of cards. The front card follows the
 * finger horizontally; a swipe (or next()) slides it aside and then puts it at the
 * back of the stack. Every card stays mounted, only `active` changes.
 */
export function useSwipeStack(count: number, exitMs = 200) {
  const [active, setActive] = useState(0);
  const [drag, setDrag] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [exitDir, setExitDir] = useState<SwipeDirection>(0);

  const start = useRef<{ x: number; t: number } | null>(null);
  const moved = useRef(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  const sendToBack = useCallback(
    (dir: -1 | 1) => {
      if (count < 2 || exitDir !== 0) return;
      setDragging(false);
      setExitDir(dir);
      timer.current = setTimeout(() => {
        setActive((current) => (current + 1) % count);
        setExitDir(0);
        setDrag(0);
      }, exitMs);
    },
    [count, exitDir, exitMs],
  );

  const next = useCallback(() => sendToBack(-1), [sendToBack]);

  const prev = useCallback(() => {
    if (count < 2 || exitDir !== 0) return;
    setActive((current) => (current - 1 + count) % count);
    setDrag(0);
  }, [count, exitDir]);

  const reset = useCallback(() => {
    start.current = null;
    setDragging(false);
    setDrag(0);
  }, []);

  const bind = {
    onPointerDown(event: PointerEvent<HTMLElement>) {
      if (count < 2 || exitDir !== 0) return;
      start.current = { x: event.clientX, t: performance.now() };
      moved.current = false;
    },
    onPointerMove(event: PointerEvent<HTMLElement>) {
      if (!start.current) return;
      const dx = event.clientX - start.current.x;
      if (!moved.current) {
        if (Math.abs(dx) < DRAG_START) return;
        moved.current = true;
        setDragging(true);
        // Capture only once a real drag starts, so taps on links are not swallowed.
        event.currentTarget.setPointerCapture(event.pointerId);
      }
      setDrag(dx);
    },
    onPointerUp(event: PointerEvent<HTMLElement>) {
      if (!start.current) return;
      const dx = event.clientX - start.current.x;
      const elapsed = Math.max(performance.now() - start.current.t, 1);
      start.current = null;
      if (!moved.current) return;

      setDragging(false);
      const distance = Math.abs(dx);
      const flicked = distance > MIN_FLICK && distance / elapsed > VELOCITY;
      if (distance > DISTANCE || flicked) {
        sendToBack(dx < 0 ? -1 : 1);
      } else {
        setDrag(0);
      }
    },
    // The browser fires this when it takes over a vertical scroll.
    onPointerCancel: reset,
    // A drag must not also activate the link under the finger.
    onClickCapture(event: React.MouseEvent<HTMLElement>) {
      if (moved.current) {
        event.preventDefault();
        event.stopPropagation();
        moved.current = false;
      }
    },
  };

  return {
    active: count > 0 ? active % count : 0,
    drag,
    dragging,
    exitDir,
    next,
    prev,
    bind,
  };
}
