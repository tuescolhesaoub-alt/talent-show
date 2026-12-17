import React from "react";
import { interpolate, useCurrentFrame, Easing } from "remotion";
import { bodyFont, clamp, titleFont } from "../theme";

type LowerThirdProps = {
  name: string;
  subtitle: string;
  detail?: string;
  primaryColor: string;
  accentColor: string;
  /** Duração total em frames (para animar a saída no fim) */
  durationInFrames: number;
};

/** Barra animada com o nome do concorrente (entra da esquerda, sai no fim). */
export const LowerThird: React.FC<LowerThirdProps> = ({
  name,
  subtitle,
  detail,
  primaryColor,
  accentColor,
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const inOut = (a: number) =>
    interpolate(
      frame,
      [a, a + 14, durationInFrames - 12, durationInFrames],
      [0, 1, 1, 0],
      {
        ...clamp,
        easing: Easing.out(Easing.cubic),
      },
    );
  const bar = inOut(0);
  const text = inOut(6);
  const sub = inOut(12);

  return (
    <div style={{ position: "absolute", left: 60, right: 60, bottom: 300 }}>
      <div
        style={{
          height: 8,
          width: `${bar * 100}%`,
          background: `linear-gradient(90deg, ${accentColor}, #ff7ad9)`,
          borderRadius: 4,
          boxShadow: `0 0 24px ${accentColor}`,
        }}
      />
      <div
        style={{
          marginTop: 10,
          background: `linear-gradient(90deg, ${primaryColor}ee, ${primaryColor}88 70%, transparent)`,
          clipPath: `inset(0 ${(1 - bar) * 100}% 0 0)`,
          padding: "22px 34px 26px",
          borderRadius: "0 28px 28px 0",
          borderLeft: `14px solid ${accentColor}`,
        }}
      >
        <div
          style={{
            fontFamily: titleFont,
            fontSize: 86,
            color: "#fff",
            lineHeight: 1.05,
            opacity: text,
            translate: `${(1 - text) * -40}px 0px`,
            textShadow: "0 4px 0 rgba(0,0,0,0.35)",
          }}
        >
          {name}
        </div>
        <div
          style={{
            fontFamily: bodyFont,
            fontWeight: 600,
            fontSize: 44,
            color: accentColor,
            opacity: sub,
            translate: `${(1 - sub) * -40}px 0px`,
          }}
        >
          {subtitle}
        </div>
        {detail ? (
          <div
            style={{
              fontFamily: bodyFont,
              fontWeight: 500,
              fontSize: 38,
              color: "#f3e9ff",
              marginTop: 6,
              opacity: sub,
            }}
          >
            ♪ {detail}
          </div>
        ) : null}
      </div>
    </div>
  );
};
