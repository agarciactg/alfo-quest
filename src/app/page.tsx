import { Fragment } from "react";
import { AchievementsModal } from "@/components/hud/AchievementsModal";
import { Hud } from "@/components/hud/Hud";
import { PauseMenu } from "@/components/hud/PauseMenu";
import { Toast } from "@/components/hud/Toast";
import { WorldDivider } from "@/components/ui/WorldDivider";
import { World00Start } from "@/components/worlds/World00Start";
import { WorldPlaceholder } from "@/components/worlds/WorldPlaceholder";
import { worlds } from "@/data/worlds";

export default function Home() {
  return (
    <>
      <Hud />
      <main>
        {worlds.map((w) => (
          <Fragment key={w.num}>
            {w.index === 0 ? <World00Start /> : <WorldPlaceholder world={w} />}
            {w.dividerColor && <WorldDivider color={w.dividerColor} />}
          </Fragment>
        ))}
      </main>
      <PauseMenu />
      <AchievementsModal />
      <Toast />
    </>
  );
}
