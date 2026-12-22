import { Mascot } from "@once-ui-system/core";
import type { ComponentProps } from "react";

// Stack's mascot from the Dopler family, written as a seed that describes it:
//   blue-block-tile-none-hardhat
// The builder: Once UI's tile eyes under a hard hat. The hat stays a separate cap in the logo.
// The body is in the brand colour (step 500 of the blue scale, the same as the app icon),
// so the skin in once-ui.config and the mascot always match. The app icon (src/app/icon.svg) is
// the same silhouette in one colour with the eyes cut out. Source of every look:
// /mnt/project-files/mascots/family/seed.js in the Dopler project.

export const MASCOT_SEED = "blue-block-tile-none-hardhat";

const BODY =
  "M74 70H126Q166 70 166 110V134Q166 174 126 174H74Q34 174 34 134V110Q34 70 74 70Z";

const HARD_HAT = (
  <g>
    <path d="M54 74Q54 26 100 26Q146 26 146 74Z" fill="#f5b301" />
    <path d="M100 25H100Q107 25 107 32V64Q107 71 100 71H100Q93 71 93 64V32Q93 25 100 25Z" fill="#ffd54d" />
    <path d="M46.5 66H153.5Q160 66 160 72.5V72.5Q160 79 153.5 79H46.5Q40 79 40 72.5V72.5Q40 66 46.5 66Z" fill="#dc9a00" />
  </g>
);

export type AppMascotProps = Omit<ComponentProps<typeof Mascot>, "accessory" | "bodyPath">;

export function AppMascot({ size = "l", ...rest }: AppMascotProps) {
  return (
    <Mascot
      size={size}
      color="var(--function-brand-500)"
      surface="flat"
      bodyPath={BODY}
      eyes="tile"
      eyeSize={0.82}
      eyeSpacing={0.95}
      eyeHeight={0.73}
      mouth="none"
      mood="neutral"
      lookAt="pointer"
      effects={false}
      accessory={HARD_HAT}
      aria-label="Stack"
      {...rest}
    />
  );
}
