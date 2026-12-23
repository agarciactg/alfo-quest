// Burbujas del mundo 05, extraídas literalmente de la referencia
// (docs/diseno/referencia-juego.dc.html, sección #nivel-05).

export interface Bubble {
  left: string;
  size: number;
  /** segundos */
  dur: number;
  /** segundos */
  delay: number;
}

export const BUBBLES: readonly Bubble[] = [
  { left: "29.8%", size: 14, dur: 9.8, delay: 7.7 },
  { left: "38.9%", size: 10, dur: 5.7, delay: 0.2 },
  { left: "32.5%", size: 14, dur: 6.5, delay: 4.0 },
  { left: "15.4%", size: 14, dur: 5.8, delay: 4.4 },
  { left: "55.7%", size: 8, dur: 5.9, delay: 5.6 },
  { left: "70.7%", size: 8, dur: 7.0, delay: 1.0 },
  { left: "92.2%", size: 6, dur: 6.9, delay: 0.7 },
  { left: "67.5%", size: 14, dur: 8.8, delay: 4.8 },
  { left: "3.7%", size: 14, dur: 9.9, delay: 7.4 },
  { left: "72.9%", size: 10, dur: 8.4, delay: 7.2 },
  { left: "76.3%", size: 6, dur: 10.8, delay: 3.0 },
  { left: "93.9%", size: 14, dur: 6.4, delay: 4.5 },
  { left: "28.4%", size: 10, dur: 5.3, delay: 0.5 },
  { left: "35.4%", size: 8, dur: 6.5, delay: 2.5 },
  { left: "57.5%", size: 8, dur: 7.0, delay: 7.3 },
  { left: "97.1%", size: 10, dur: 7.0, delay: 0.4 },
  { left: "62.8%", size: 6, dur: 7.8, delay: 2.2 },
  { left: "96.7%", size: 8, dur: 6.9, delay: 0.6 },
  { left: "67.9%", size: 14, dur: 5.1, delay: 4.5 },
  { left: "95.9%", size: 14, dur: 7.9, delay: 7.6 },
  { left: "94.2%", size: 14, dur: 6.1, delay: 8.0 },
  { left: "95.4%", size: 6, dur: 10.4, delay: 0.4 },
];
