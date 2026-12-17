import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
  Easing,
} from "remotion";
import type { TalentShowProps } from "../schema";
import { Stage } from "../components/Stage";
import { Contestant } from "../components/Contestant";
import { JudgeChair } from "../components/JudgeChair";
import { Flash, MusicNotes } from "../components/Effects";
import { bodyFont, clamp, titleFont } from "../theme";

/** Frames (dentro desta cena) em que cada cadeira roda. */
export const TURN_FRAMES = [70, 130, 185, 235];
const H = 620;
const FLOOR = 1230;

export const JudgesScene: React.FC<TalentShowProps> = (p) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const turned = TURN_FRAMES.filter((t) => frame >= t).length;
  const allAt = TURN_FRAMES[TURN_FRAMES.length - 1] + 25;
  const allPop = spring({ frame: frame - allAt, fps, config: { damping: 9 } });
  const w = (H * 300) / 640;

  return (
    <Stage primaryColor={p.primaryColor} accentColor={p.accentColor}>
      {/* Concorrente a cantar no palco */}
      <div
        style={{
          position: "absolute",
          left: 540 - w / 2,
          top: FLOOR - H * 0.9375,
        }}
      >
        <Contestant
          info={p.contestant}
          accentColor={p.accentColor}
          singing
          height={H}
        />
      </div>
      <MusicNotes x={500} y={640} color={p.accentColor} />

      {/* Zona dos jurados (primeiro plano) */}
      <AbsoluteFill
        style={{
          top: 1300,
          background:
            "linear-gradient(to bottom, transparent, rgba(5,0,15,0.85) 30%, #05000f)",
        }}
      />
      {(["burst", "chair"] as const).map((layer) => (
        <div
          key={layer}
          style={{
            position: "absolute",
            top: 1440,
            left: 30,
            right: 30,
            display: "flex",
            justifyContent: "space-between",
          }}
        >
          {p.judges.map((j, i) => (
            <div
              key={i}
              style={{ translate: `0px ${i === 0 || i === 3 ? -24 : 0}px` }}
            >
              <JudgeChair
                judge={j}
                turnAt={TURN_FRAMES[i]}
                accentColor={p.accentColor}
                width={240}
                seed={i}
                layer={layer}
              />
            </div>
          ))}
        </div>
      ))}

      {/* Título e contador */}
      <div
        style={{
          position: "absolute",
          top: 120,
          width: "100%",
          textAlign: "center",
          opacity: interpolate(frame, [0, 12], [0, 1], clamp),
        }}
      >
        <div
          style={{
            fontFamily: titleFont,
            fontSize: 84,
            color: "#fff",
            textShadow: `0 0 30px ${p.accentColor}`,
          }}
        >
          PROVA CEGA
        </div>
        <div
          style={{
            fontFamily: bodyFont,
            fontWeight: 600,
            fontSize: 42,
            color: p.accentColor,
            marginTop: 6,
          }}
        >
          ♪ {p.contestant.song}
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: 18,
            marginTop: 24,
          }}
        >
          {p.judges.map((j, i) => (
            <div
              key={i}
              style={{
                fontSize: 64,
                color: i < turned ? p.accentColor : "rgba(255,255,255,0.2)",
                textShadow: i < turned ? `0 0 24px ${p.accentColor}` : "none",
                scale: `${i < turned ? 1 + 0.4 * interpolate(frame - TURN_FRAMES[i], [0, 4, 14], [0, 1, 0], clamp) : 1}`,
              }}
            >
              ★
            </div>
          ))}
        </div>
      </div>

      {/* Mensagem final quando todos rodam */}
      <div
        style={{
          position: "absolute",
          top: 430,
          width: "100%",
          textAlign: "center",
          fontFamily: titleFont,
          fontSize: 110,
          color: "#fff",
          scale: `${allPop}`,
          rotate: `${interpolate(allPop, [0, 1], [-20, -4], { easing: Easing.linear })}deg`,
          textShadow: `0 0 40px #ff3fa4, 0 8px 0 ${p.primaryColor}`,
        }}
      >
        {p.judges.length} ESTRELAS!
      </div>

      {TURN_FRAMES.map((t, i) => (
        <Flash key={i} at={t} color={p.judges[i].color} strength={0.35} />
      ))}
    </Stage>
  );
};
