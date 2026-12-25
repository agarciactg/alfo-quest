import { Fragment, type ComponentType } from "react";
import { AchievementsModal } from "@/components/hud/AchievementsModal";
import { BackToTop } from "@/components/hud/BackToTop";
import { ConnectionStatus } from "@/components/hud/ConnectionStatus";
import { Hud } from "@/components/hud/Hud";
import { PauseMenu } from "@/components/hud/PauseMenu";
import { SkipLink } from "@/components/hud/SkipLink";
import { Toast } from "@/components/hud/Toast";
import { WorldDivider } from "@/components/ui/WorldDivider";
import { World00Start } from "@/components/worlds/World00Start";
import { World01Creator } from "@/components/worlds/World01Creator";
import { World02Knowledge } from "@/components/worlds/World02Knowledge";
import { World03Rider } from "@/components/worlds/World03Rider";
import { World04Challenger } from "@/components/worlds/World04Challenger";
import { World05Water } from "@/components/worlds/World05Water";
import { World06Traveler } from "@/components/worlds/World06Traveler";
import { World07Projects } from "@/components/worlds/World07Projects";
import { World08NextLevel } from "@/components/worlds/World08NextLevel";
import { worlds } from "@/data/worlds";

// Un componente por mundo, en el mismo orden que `worlds` (src/data/worlds.ts).
const WORLD_COMPONENTS: readonly ComponentType[] = [
  World00Start,
  World01Creator,
  World02Knowledge,
  World03Rider,
  World04Challenger,
  World05Water,
  World06Traveler,
  World07Projects,
  World08NextLevel,
];

/** La página del juego (igual en todos los idiomas; los textos vienen de <ContentProvider>). */
export function GamePage() {
  return (
    <>
      <SkipLink />
      <Hud />
      <main id="contenido" tabIndex={-1} className="outline-none">
        {worlds.map((w) => {
          const World = WORLD_COMPONENTS[w.index];
          return (
            <Fragment key={w.num}>
              <World />
              {w.dividerColor && <WorldDivider color={w.dividerColor} />}
            </Fragment>
          );
        })}
      </main>
      <PauseMenu />
      <AchievementsModal />
      <BackToTop />
      <Toast />
      <ConnectionStatus />
    </>
  );
}
