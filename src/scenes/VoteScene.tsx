import React from "react";
import type { TalentShowProps } from "../schema";
import { Stage } from "../components/Stage";
import { VoteReveal } from "../components/VoteReveal";
import { Confetti } from "../components/Effects";

export const VoteScene: React.FC<TalentShowProps> = (p) => {
  return (
    <Stage
      primaryColor={p.primaryColor}
      accentColor={p.accentColor}
      lights={0.55}
    >
      <VoteReveal
        judges={p.judges}
        accentColor={p.accentColor}
        primaryColor={p.primaryColor}
        verdict={p.verdict}
      />
      <Confetti
        colors={[
          p.accentColor,
          "#ff3fa4",
          "#5fd3ff",
          "#ffffff",
          ...p.judges.map((j) => j.color),
        ]}
        startAt={112}
      />
    </Stage>
  );
};
