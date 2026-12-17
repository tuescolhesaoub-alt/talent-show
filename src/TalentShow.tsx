import React from "react";
import { AbsoluteFill } from "remotion";
import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { slide } from "@remotion/transitions/slide";
import type { TalentShowProps } from "./schema";
import { IntroScene } from "./scenes/IntroScene";
import { EntranceScene } from "./scenes/EntranceScene";
import { JudgesScene } from "./scenes/JudgesScene";
import { VoteScene } from "./scenes/VoteScene";
import { OutroScene } from "./scenes/OutroScene";

export const FPS = 30;

/** Duração de cada cena em frames (30 frames = 1 segundo). */
export const SCENES = {
  intro: 4 * FPS,
  entrance: 6 * FPS,
  judges: 11 * FPS,
  vote: 5.5 * FPS,
  outro: 3.5 * FPS,
};
export const TRANSITION = 15;
export const TOTAL_FRAMES =
  Object.values(SCENES).reduce((a, b) => a + b, 0) -
  TRANSITION * (Object.keys(SCENES).length - 1);

export const TalentShow: React.FC<TalentShowProps> = (props) => {
  const t = linearTiming({ durationInFrames: TRANSITION });
  return (
    <AbsoluteFill style={{ backgroundColor: "#000" }}>
      <TransitionSeries>
        <TransitionSeries.Sequence
          name="1. Abertura"
          durationInFrames={SCENES.intro}
        >
          <IntroScene {...props} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={t} />
        <TransitionSeries.Sequence
          name="2. Entrada do concorrente"
          durationInFrames={SCENES.entrance}
        >
          <EntranceScene {...props} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={slide({ direction: "from-bottom" })}
          timing={t}
        />
        <TransitionSeries.Sequence
          name="3. Cadeiras dos jurados"
          durationInFrames={SCENES.judges}
        >
          <JudgesScene {...props} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={slide({ direction: "from-right" })}
          timing={t}
        />
        <TransitionSeries.Sequence
          name="4. Votação"
          durationInFrames={SCENES.vote}
        >
          <VoteScene {...props} />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={t} />
        <TransitionSeries.Sequence
          name="5. Fecho"
          durationInFrames={SCENES.outro}
        >
          <OutroScene {...props} />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};
