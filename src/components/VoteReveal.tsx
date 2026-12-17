import React from "react";
import {
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
  Easing,
} from "remotion";
import type { Judge } from "../schema";
import { bodyFont, clamp, titleFont } from "../theme";
import { JudgeAvatar } from "./JudgeAvatar";
import { starPoints } from "./Stage";

type VoteRevealProps = {
  judges: Judge[];
  accentColor: string;
  primaryColor: string;
  verdict: string;
  /** Frames entre a revelação de cada nota */
  stagger?: number;
};

/** Painel de votação: barras com a nota de cada jurado, média final e veredicto. */
export const VoteReveal: React.FC<VoteRevealProps> = ({
  judges,
  accentColor,
  primaryColor,
  verdict,
  stagger = 14,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const avg = judges.reduce((s, j) => s + j.score, 0) / judges.length;
  const totalAt = 18 + judges.length * stagger + 10;
  const totalPop = spring({
    frame: frame - totalAt,
    fps,
    config: { damping: 10 },
  });
  const stampAt = totalAt + 28;
  const stamp = spring({
    frame: frame - stampAt,
    fps,
    config: { damping: 8, stiffness: 160 },
  });

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        paddingTop: 170,
      }}
    >
      <div
        style={{
          fontFamily: titleFont,
          fontSize: 92,
          color: "#fff",
          textShadow: `0 0 30px ${accentColor}`,
          opacity: interpolate(frame, [0, 10], [0, 1], clamp),
          translate: `0px ${interpolate(frame, [0, 14], [-50, 0], { ...clamp, easing: Easing.out(Easing.back(2)) })}px`,
        }}
      >
        VOTAÇÃO
      </div>

      <div
        style={{
          marginTop: 40,
          width: 940,
          display: "flex",
          flexDirection: "column",
          gap: 26,
        }}
      >
        {judges.map((j, i) => {
          const f = frame - 18 - i * stagger;
          const appear = interpolate(f, [0, 10], [0, 1], clamp);
          const fill = interpolate(f, [4, 30], [0, j.score / 10], {
            ...clamp,
            easing: Easing.out(Easing.cubic),
          });
          return (
            <div
              key={i}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 22,
                opacity: appear,
                translate: `${(1 - appear) * 120}px 0px`,
                background: "rgba(10,3,25,0.72)",
                border: `3px solid ${j.color}`,
                borderRadius: 30,
                padding: "14px 24px",
                boxShadow: `0 0 30px ${j.color}55`,
              }}
            >
              <svg width={110} height={110} viewBox="-110 -100 220 220">
                <circle r={105} fill={j.color} opacity={0.35} />
                <g transform="scale(0.85)">
                  <JudgeAvatar judge={j} />
                </g>
              </svg>
              <div style={{ flex: 1 }}>
                <div
                  style={{
                    fontFamily: bodyFont,
                    fontWeight: 700,
                    fontSize: 42,
                    color: "#fff",
                  }}
                >
                  {j.name}
                </div>
                <div
                  style={{
                    marginTop: 10,
                    height: 26,
                    borderRadius: 13,
                    background: "rgba(255,255,255,0.12)",
                    overflow: "hidden",
                  }}
                >
                  <div
                    style={{
                      height: "100%",
                      width: `${fill * 100}%`,
                      borderRadius: 13,
                      background: `linear-gradient(90deg, ${j.color}, ${accentColor})`,
                    }}
                  />
                </div>
              </div>
              <div
                style={{
                  fontFamily: titleFont,
                  fontSize: 70,
                  color: accentColor,
                  width: 150,
                  textAlign: "right",
                }}
              >
                {(fill * 10).toFixed(1)}
              </div>
            </div>
          );
        })}
      </div>

      {/* Média final */}
      <div
        style={{
          marginTop: 60,
          display: "flex",
          alignItems: "center",
          gap: 30,
          scale: `${totalPop}`,
        }}
      >
        <svg width={170} height={170} viewBox="-90 -90 180 180">
          <polygon
            points={starPoints(0, 0, 86, 37)}
            fill={accentColor}
            stroke="#fff"
            strokeWidth={5}
          />
        </svg>
        <div
          style={{
            fontFamily: titleFont,
            fontSize: 190,
            color: "#fff",
            textShadow: `0 0 40px ${accentColor}, 0 10px 0 ${primaryColor}`,
          }}
        >
          {(avg * Math.min(1, Math.max(0, (frame - totalAt) / 20))).toFixed(1)}
        </div>
      </div>

      {/* Carimbo com o veredicto */}
      <div
        style={{
          marginTop: 40,
          fontFamily: titleFont,
          fontSize: 100,
          color: "#fff",
          padding: "12px 50px",
          borderRadius: 24,
          background: `linear-gradient(90deg, #ff3fa4, ${accentColor})`,
          boxShadow: "0 12px 0 rgba(0,0,0,0.35)",
          scale: `${interpolate(stamp, [0, 1], [2.5, 1])}`,
          opacity: interpolate(frame - stampAt, [0, 4], [0, 1], clamp),
          rotate: "-4deg",
        }}
      >
        {verdict}
      </div>
    </div>
  );
};
