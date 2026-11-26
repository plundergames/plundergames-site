// Hero painting as one still image (see ART.md). Cropping lives in globals.css.
import { Pic } from "./Pic";

export function HeroScene() {
  return (
    <div className="stage-box" aria-hidden="true">
      <div className="stage">
        <Pic className="full" src="/art/hero/scene.webp" alt="" />
      </div>
    </div>
  );
}
