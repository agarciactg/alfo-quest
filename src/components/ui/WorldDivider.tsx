import type { CSSProperties } from "react";

// Banda de 40 px a rayas que se desplaza (keyframe `wipe`) entre dos mundos.

export function WorldDivider({ color }: { color: string }) {
  return <div aria-hidden="true" className="world-divider" style={{ "--divider-color": color } as CSSProperties} />;
}
