"use client";

import { useEffect, useRef } from "react";

let lastWheelAt = 0; 
let gestureHandled = false; // Indique si le geste de défilement a déjà été traité pour éviter les actions répétées
let lockedUntil = 0; // Indique jusqu'à quand le geste est verrouillé pour éviter les actions répétées 

type Options = {
  onNext: () => void;
  onPrevious: () => void;
  wheelThreshold?: number; // Seuil de défilement pour déclencher la navigation (en pixels)
  gestureGapMs?: number; // Temps minimum entre deux gestes de défilement 
  cooldownMs?: number; // Temps pendant lequel le geste est verrouillé 
};

export function useScrollNavigation({
  onNext,
  onPrevious,
  wheelThreshold = 20,
  gestureGapMs = 200,
  cooldownMs = 500,
}: Options) {

  const nextRef = useRef(onNext);
  const prevRef = useRef(onPrevious);
  nextRef.current = onNext;
  prevRef.current = onPrevious;

  useEffect(() => {
    const onWheel = (e: WheelEvent) => {
      const now = Date.now();

      // On calcule le temps écoulé depuis le dernier geste de défilement
      const pause = now - lastWheelAt;
      lastWheelAt = now;

      // Si le temps écoulé est inférieur au seuil défini, on ignore le geste pour éviter les actions répétées
      if (pause > gestureGapMs) gestureHandled = false;

      if (gestureHandled) return;

      // Si le geste est verrouillé, on ignore le geste pour éviter les actions répétées
      if (now < lockedUntil) return;
      
      if (Math.abs(e.deltaY) < wheelThreshold) return;

      // On change de page et on verrouille ce geste
      gestureHandled = true;
      lockedUntil = now + cooldownMs;

      if (e.deltaY > 0) nextRef.current();
      else prevRef.current();
    };

    window.addEventListener("wheel", onWheel, { passive: true });

    // Nettoyage quand le composant disparaît
    return () => window.removeEventListener("wheel", onWheel);
  }, [wheelThreshold, gestureGapMs, cooldownMs]);
}