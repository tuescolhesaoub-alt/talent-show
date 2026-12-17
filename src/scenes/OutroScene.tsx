import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import type { TalentShowProps } from "../schema";
import { Stage } from "../components/Stage";
import { Logo } from "../components/Logo";
import { bodyFont, clamp } from "../theme";

export const OutroScene: React.FC<TalentShowProps> = (p) => {
  const frame = useCurrentFrame();
  return (
    <Stage primaryColor={p.primaryColor} accentColor={p.accentColor}>
      <AbsoluteFill
        style={{
          justifyContent: "center",
          alignItems: "center",
          paddingBottom: 300,
        }}
      >
        <Logo
          showName={p.showName}
          tagline={p.tagline}
          accentColor={p.accentColor}
          primaryColor={p.primaryColor}
          size={0.85}
        />
      </AbsoluteFill>
      <div
        style={{
          position: "absolute",
          bottom: 300,
          width: "100%",
          textAlign: "center",
          fontFamily: bodyFont,
          color: "#fff",
          opacity: interpolate(frame, [30, 45], [0, 1], clamp),
          translate: `0px ${interpolate(frame, [30, 45], [40, 0], clamp)}px`,
        }}
      >
        <div
          style={{
            fontSize: 46,
            fontWeight: 600,
            color: p.accentColor,
            letterSpacing: 6,
          }}
        >
          PRÓXIMO EPISÓDIO
        </div>
        <div style={{ fontSize: 62, fontWeight: 700, marginTop: 10 }}>
          {p.nextEpisode}
        </div>
      </div>
      {/* Escurece no fim */}
      <AbsoluteFill
        style={{
          backgroundColor: "#000",
          opacity: interpolate(frame, [85, 105], [0, 1], clamp),
        }}
      />
    </Stage>
  );
};
