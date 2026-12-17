import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Spotlight } from "./Spotlight";

type StageProps = {
  primaryColor: string;
  accentColor: string;
  /** 0 = escuro, 1 = palco totalmente iluminado */
  lights?: number;
  spotlights?: boolean;
  children?: React.ReactNode;
};

/** Palco 2.5D: parede de LEDs em arco, chão brilhante e holofotes. */
export const Stage: React.FC<StageProps> = ({
  primaryColor,
  accentColor,
  lights = 1,
  spotlights = true,
  children,
}) => {
  const frame = useCurrentFrame();
  const ledPulse = 0.6 + 0.4 * Math.sin(frame * 0.12);
  const arcs = [0, 1, 2, 3, 4];

  return (
    <AbsoluteFill style={{ backgroundColor: "#07020f", overflow: "hidden" }}>
      {/* Fundo com gradiente */}
      <AbsoluteFill
        style={{
          background: `radial-gradient(ellipse at 50% 38%, ${primaryColor} 0%, #1a0633 45%, #07020f 80%)`,
          opacity: 0.35 + 0.65 * lights,
        }}
      />

      {/* Arcos de LED na parede do fundo */}
      <svg
        width={1080}
        height={1920}
        viewBox="0 0 1080 1920"
        style={{
          position: "absolute",
          inset: 0,
          opacity: 0.25 + 0.75 * lights,
        }}
      >
        <defs>
          <linearGradient id="floorGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={primaryColor} stopOpacity={0.9} />
            <stop offset="100%" stopColor="#0b0218" stopOpacity={1} />
          </linearGradient>
          <radialGradient id="floorShine" cx="50%" cy="30%" r="50%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity={0.45} />
            <stop offset="100%" stopColor="#ffffff" stopOpacity={0} />
          </radialGradient>
        </defs>
        {arcs.map((i) => {
          const r = 260 + i * 120;
          const on = (Math.floor(frame / 6) + i) % 5 === 0;
          return (
            <path
              key={i}
              d={`M ${540 - r} 1150 A ${r} ${r * 1.05} 0 0 1 ${540 + r} 1150`}
              fill="none"
              stroke={i % 2 === 0 ? accentColor : "#ff5fd2"}
              strokeWidth={on ? 14 : 8}
              strokeDasharray="4 22"
              strokeLinecap="round"
              opacity={(on ? 1 : 0.55) * ledPulse}
            />
          );
        })}
        {/* Chão do palco */}
        <ellipse cx={540} cy={1250} rx={760} ry={230} fill="url(#floorGrad)" />
        <ellipse cx={540} cy={1230} rx={520} ry={130} fill="url(#floorShine)" />
        <ellipse
          cx={540}
          cy={1250}
          rx={760}
          ry={230}
          fill="none"
          stroke={accentColor}
          strokeWidth={6}
          opacity={0.7}
        />
        {/* Estrela desenhada no chão */}
        <g
          transform="translate(540 1240) scale(1 0.28)"
          opacity={0.35 * lights}
        >
          <polygon
            points={starPoints(0, 0, 300, 125)}
            fill="none"
            stroke={accentColor}
            strokeWidth={10}
          />
        </g>
      </svg>

      {spotlights && lights > 0.05 ? (
        <AbsoluteFill style={{ opacity: lights }}>
          <Spotlight x={180} color={accentColor} angle={-12} phase={0} />
          <Spotlight x={900} color="#ff7ad9" angle={12} phase={1.7} />
          <Spotlight
            x={540}
            color="#ffffff"
            angle={0}
            sway={6}
            phase={3.1}
            intensity={0.35}
          />
        </AbsoluteFill>
      ) : null}

      {children}

      {/* Vinheta para dar profundidade */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse at 50% 50%, transparent 55%, rgba(0,0,0,0.75) 100%)",
          pointerEvents: "none",
        }}
      />
    </AbsoluteFill>
  );
};

/** Pontos de uma estrela de 5 pontas para <polygon points>. */
export const starPoints = (
  cx: number,
  cy: number,
  outer: number,
  inner: number,
): string => {
  const pts: string[] = [];
  for (let i = 0; i < 10; i++) {
    const r = i % 2 === 0 ? outer : inner;
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    pts.push(
      `${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`,
    );
  }
  return pts.join(" ");
};
