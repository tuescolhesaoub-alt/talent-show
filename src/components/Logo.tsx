import React from "react";
import {
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
  Easing,
} from "remotion";
import { clamp, bodyFont, titleFont } from "../theme";
import { starPoints } from "./Stage";

type LogoProps = {
  showName: string;
  tagline: string;
  accentColor: string;
  primaryColor: string;
  /** Frame (dentro da cena) em que o logótipo começa a aparecer */
  delay?: number;
  size?: number;
};

/** Logótipo original do programa: estrela dourada com anel de luzes. */
export const Logo: React.FC<LogoProps> = ({
  showName,
  tagline,
  accentColor,
  primaryColor,
  delay = 0,
  size = 1,
}) => {
  const frame = useCurrentFrame() - delay;
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 11, stiffness: 120 } });
  const spin = interpolate(frame, [0, 40], [-200, 0], {
    ...clamp,
    easing: Easing.out(Easing.cubic),
  });
  const ring = interpolate(frame, [5, 35], [0, 1], clamp);
  const shine = interpolate(frame % 75, [0, 30], [-120, 220], clamp);
  const words = showName.split(" ");
  const bulbs = Array.from({ length: 24 }, (_, i) => i);

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        scale: `${size}`,
      }}
    >
      <svg
        width={520}
        height={520}
        viewBox="-260 -260 520 520"
        style={{ overflow: "visible" }}
      >
        <defs>
          <linearGradient id="gold" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#fff6c2" />
            <stop offset="45%" stopColor={accentColor} />
            <stop offset="100%" stopColor="#b86b00" />
          </linearGradient>
          <radialGradient id="halo">
            <stop offset="0%" stopColor={accentColor} stopOpacity={0.8} />
            <stop offset="100%" stopColor={primaryColor} stopOpacity={0} />
          </radialGradient>
          <clipPath id="starClip">
            <polygon points={starPoints(0, 0, 170, 72)} />
          </clipPath>
        </defs>
        <circle r={250} fill="url(#halo)" opacity={pop * 0.8} />
        {/* Anel de lâmpadas */}
        {bulbs.map((i) => {
          const a = (i / bulbs.length) * Math.PI * 2;
          const visible = i / bulbs.length < ring;
          const blink = (Math.floor(frame / 4) + i) % 3 === 0;
          return (
            <circle
              key={i}
              cx={Math.cos(a) * 215}
              cy={Math.sin(a) * 215}
              r={blink ? 11 : 8}
              fill={blink ? "#ffffff" : accentColor}
              opacity={visible ? 1 : 0}
            />
          );
        })}
        <g transform={`rotate(${spin}) scale(${pop})`}>
          <polygon
            points={starPoints(0, 0, 170, 72)}
            fill="url(#gold)"
            stroke="#fff3b0"
            strokeWidth={6}
            strokeLinejoin="round"
          />
          {/* Reflexo que atravessa a estrela */}
          <g clipPath="url(#starClip)">
            <rect
              x={shine}
              y={-200}
              width={50}
              height={400}
              fill="#ffffff"
              opacity={0.55}
              transform="rotate(20)"
            />
          </g>
          {/* Microfone estilizado dentro da estrela */}
          <rect
            x={-20}
            y={-58}
            width={40}
            height={62}
            rx={20}
            fill={primaryColor}
          />
          <path
            d="M -34 -6 Q -34 34 0 34 Q 34 34 34 -6"
            fill="none"
            stroke={primaryColor}
            strokeWidth={8}
            strokeLinecap="round"
          />
          <rect x={-4} y={34} width={8} height={24} fill={primaryColor} />
        </g>
      </svg>
      <div
        style={{
          fontFamily: titleFont,
          fontSize: 120,
          lineHeight: 1,
          textAlign: "center",
          marginTop: -10,
          color: "#fff",
          textShadow: `0 0 30px ${accentColor}, 0 8px 0 #7a3b00`,
        }}
      >
        {words.map((w, i) => {
          const f = frame - 18 - i * 8;
          return (
            <div
              key={i}
              style={{
                opacity: interpolate(f, [0, 8], [0, 1], clamp),
                translate: `0px ${interpolate(f, [0, 14], [60, 0], { ...clamp, easing: Easing.out(Easing.back(2)) })}px`,
              }}
            >
              {w}
            </div>
          );
        })}
      </div>
      <div
        style={{
          fontFamily: bodyFont,
          fontWeight: 600,
          fontSize: 44,
          letterSpacing: 10,
          color: accentColor,
          marginTop: 26,
          textTransform: "uppercase",
          opacity: interpolate(frame, [38, 50], [0, 1], clamp),
        }}
      >
        {tagline}
      </div>
    </div>
  );
};
