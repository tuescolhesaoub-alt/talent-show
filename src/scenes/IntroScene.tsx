import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import type { TalentShowProps } from "../schema";
import { Stage } from "../components/Stage";
import { Logo } from "../components/Logo";
import { Flash } from "../components/Effects";
import { bodyFont, clamp } from "../theme";

export const IntroScene: React.FC<TalentShowProps> = (p) => {
  const frame = useCurrentFrame();
  return (
    <Stage
      primaryColor={p.primaryColor}
      accentColor={p.accentColor}
      lights={interpolate(frame, [0, 40], [0.1, 1], clamp)}
    >
      <AbsoluteFill
        style={{
          justifyContent: "center",
          alignItems: "center",
          paddingBottom: 220,
        }}
      >
        <Logo
          showName={p.showName}
          tagline={p.tagline}
          accentColor={p.accentColor}
          primaryColor={p.primaryColor}
          delay={18}
        />
      </AbsoluteFill>
      <div
        style={{
          position: "absolute",
          bottom: 260,
          width: "100%",
          textAlign: "center",
          fontFamily: bodyFont,
          fontWeight: 700,
          fontSize: 52,
          color: "#fff",
          letterSpacing: 4,
          opacity: interpolate(frame, [70, 85], [0, 1], clamp),
        }}
      >
        {p.episode}
      </div>
      <Flash at={18} strength={0.6} />
    </Stage>
  );
};
