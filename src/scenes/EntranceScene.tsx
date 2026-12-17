import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  Sequence,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import type { TalentShowProps } from "../schema";
import { Stage } from "../components/Stage";
import { Contestant } from "../components/Contestant";
import { LowerThird } from "../components/LowerThird";
import { clamp } from "../theme";

const H = 820;
const FLOOR = 1300;
const WALK_END = 80;

export const EntranceScene: React.FC<TalentShowProps> = (p) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const x = interpolate(frame, [0, WALK_END], [-300, 540], {
    ...clamp,
    easing: Easing.out(Easing.quad),
  });
  const w = (H * 300) / 640;

  return (
    <Stage primaryColor={p.primaryColor} accentColor={p.accentColor}>
      <AbsoluteFill
        style={{ scale: `${interpolate(frame, [0, 180], [1, 1.08], clamp)}` }}
      >
        <div
          style={{
            position: "absolute",
            left: x - w / 2,
            top: FLOOR - H * 0.9375,
          }}
        >
          <Contestant
            info={p.contestant}
            accentColor={p.accentColor}
            walking={frame < WALK_END - 6}
            height={H}
          />
        </div>
      </AbsoluteFill>
      <Sequence
        from={Math.round(2 * fps)}
        durationInFrames={Math.round(3.8 * fps)}
        name="Nome do concorrente"
      >
        <LowerThird
          name={p.contestant.name}
          subtitle={`${p.contestant.age} anos · ${p.contestant.city}`}
          detail={p.contestant.song}
          primaryColor={p.primaryColor}
          accentColor={p.accentColor}
          durationInFrames={Math.round(3.8 * fps)}
        />
      </Sequence>
    </Stage>
  );
};
