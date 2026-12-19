"use client";

// Punto único de importación de GSAP: registra ScrollTrigger y useGSAP una vez.
// Usar solo desde componentes "use client".
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/** Condiciones para gsap.matchMedia(): sin parallax ni bucles con movimiento reducido. */
export const MOTION_QUERIES = {
  motionOk: "(prefers-reduced-motion: no-preference)",
  reduceMotion: "(prefers-reduced-motion: reduce)",
} as const;

export { gsap, ScrollTrigger, useGSAP };
