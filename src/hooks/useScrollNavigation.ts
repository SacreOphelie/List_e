"use client";

import { useEffect, useRef } from "react";

let lastWheelAt = 0;
let gestureHandled = false; // geste déjà utilisé (pour scroller ou changer de page)
let lockedUntil = 0;

type Options = {
  onNext: () => void;
  onPrevious: () => void;
  wheelThreshold?: number;
  swipeThreshold?: number; // distance minimale d'un swipe (en pixels)
  gestureGapMs?: number;
  cooldownMs?: number;
};

// Trouve l'élément qui scrolle réellement sous la souris ou le doigt
function getScroller(target: EventTarget | null): Element {
  let el = target instanceof Element ? target : null;

  while (el && el !== document.body && el !== document.documentElement) {
    const { overflowY } = getComputedStyle(el);
    if (/(auto|scroll)/.test(overflowY) && el.scrollHeight > el.clientHeight + 1) {
      return el;
    }
    el = el.parentElement;
  }

  return document.scrollingElement ?? document.documentElement;
}

const isAtTop = (el: Element) => el.scrollTop <= 2;
const isAtBottom = (el: Element) =>
  el.scrollTop + el.clientHeight >= el.scrollHeight - 2; // marge pour les arrondis

export function useScrollNavigation({
  onNext,
  onPrevious,
  wheelThreshold = 20,
  swipeThreshold = 60,
  gestureGapMs = 200,
  cooldownMs = 500,
}: Options) {
  const nextRef = useRef(onNext);
  const prevRef = useRef(onPrevious);
  nextRef.current = onNext;
  prevRef.current = onPrevious;

  useEffect(() => {
    const navigate = (direction: number) => {
      lockedUntil = Date.now() + cooldownMs;
      if (direction > 0) nextRef.current();
      else prevRef.current();
    };

    const onWheel = (e: WheelEvent) => {
      const now = Date.now();
      const pause = now - lastWheelAt;
      lastWheelAt = now;

      if (pause > gestureGapMs) gestureHandled = false;
      if (gestureHandled || now < lockedUntil || e.deltaY === 0) return;

      const scroller = getScroller(e.target);
      const atEdge = e.deltaY > 0 ? isAtBottom(scroller) : isAtTop(scroller);

      // Pas encore au bout : ce geste sert uniquement à scroller
      if (!atEdge) {
        gestureHandled = true;
        return;
      }

      if (Math.abs(e.deltaY) < wheelThreshold) return;

      gestureHandled = true;
      navigate(e.deltaY);
    };

    // Tactile : on note la position AU début du swipe
    let start: { y: number; atTop: boolean; atBottom: boolean } | null = null;

    const onTouchStart = (e: TouchEvent) => {
      const scroller = getScroller(e.target);
      start = {
        y: e.touches[0].clientY,
        atTop: isAtTop(scroller),
        atBottom: isAtBottom(scroller),
      };
    };

    const onTouchEnd = (e: TouchEvent) => {
      if (!start || Date.now() < lockedUntil) return;

      const delta = start.y - e.changedTouches[0].clientY; // positif = vers le bas
      const atEdge = delta > 0 ? start.atBottom : start.atTop;

      if (atEdge && Math.abs(delta) >= swipeThreshold) navigate(delta);
      start = null;
    };

    window.addEventListener("wheel", onWheel, { passive: true });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchend", onTouchEnd, { passive: true });

    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchend", onTouchEnd);
    };
  }, [wheelThreshold, swipeThreshold, gestureGapMs, cooldownMs]);
}