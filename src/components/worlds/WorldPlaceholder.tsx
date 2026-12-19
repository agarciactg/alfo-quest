import { WorldHeader } from "@/components/ui/WorldHeader";
import type { WorldMeta } from "@/data/worlds";

// ⚠️ TEMPORAL (Fase 2). Sección provisional para los mundos 01–08: tiene su
// ancla, su data-world (para el HUD y el menú) y su cabecera real. Cada una se
// sustituye por su mundo completo en las fases 3–6.

const PHASE_BY_WORLD: Record<number, number> = { 1: 3, 2: 3, 3: 4, 4: 4, 5: 5, 6: 5, 7: 6, 8: 6 };

export function WorldPlaceholder({ world }: { world: WorldMeta }) {
  return (
    <section
      id={world.anchor}
      data-world={world.index}
      className="world-section relative px-6 pt-[72px] pb-20"
      style={{ background: world.background }}
    >
      <div className="mx-auto flex min-h-[420px] max-w-[1320px] flex-col gap-8">
        <WorldHeader world={world} introColor="#f7f3e3" />
        <div
          className="flex min-h-[220px] items-center justify-center border-4 border-dashed p-6 text-center font-pixel text-[10px] leading-[1.8]"
          style={{ borderColor: "rgba(247,243,227,.45)", color: "#f7f3e3", background: "rgba(7,13,31,.55)" }}
        >
          EN CONSTRUCCIÓN · FASE {PHASE_BY_WORLD[world.index]}
        </div>
      </div>
    </section>
  );
}
