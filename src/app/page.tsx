import { Fragment, type ComponentType } from "react";
import { AchievementsModal } from "@/components/hud/AchievementsModal";
import { Hud } from "@/components/hud/Hud";
import { PauseMenu } from "@/components/hud/PauseMenu";
import { Toast } from "@/components/hud/Toast";
import { WorldDivider } from "@/components/ui/WorldDivider";
import { World00Start } from "@/components/worlds/World00Start";
import { World01Creator } from "@/components/worlds/World01Creator";
import { World02Knowledge } from "@/components/worlds/World02Knowledge";
import { World03Rider } from "@/components/worlds/World03Rider";
import { World04Challenger } from "@/components/worlds/World04Challenger";
import { World05Water } from "@/components/worlds/World05Water";
import { World06Traveler } from "@/components/worlds/World06Traveler";
import { WorldPlaceholder } from "@/components/worlds/WorldPlaceholder";
import { worlds } from "@/data/worlds";

// Mundos ya construidos; el resto usa la sección provisional hasta su fase.
const BUILT: Partial<Record<number, ComponentType>> = {
  0: World00Start,
  1: World01Creator,
  2: World02Knowledge,
  3: World03Rider,
  4: World04Challenger,
  5: World05Water,
  6: World06Traveler,
};

export default function Home() {
  return (
    <>
      <Hud />
      <main>
        {worlds.map((w) => {
          const World = BUILT[w.index];
          return (
            <Fragment key={w.num}>
              {World ? <World /> : <WorldPlaceholder world={w} />}
              {w.dividerColor && <WorldDivider color={w.dividerColor} />}
            </Fragment>
          );
        })}
      </main>
      <PauseMenu />
      <AchievementsModal />
      <Toast />
    </>
  );
}
