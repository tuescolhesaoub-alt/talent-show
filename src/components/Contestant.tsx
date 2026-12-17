import React from "react";
import { useCurrentFrame } from "remotion";
import type { ContestantInfo } from "../schema";
import { Head, isBlinking } from "./Head";

type ContestantProps = {
  info: ContestantInfo;
  accentColor: string;
  walking?: boolean;
  singing?: boolean;
  /** Altura do boneco em px */
  height?: number;
};

/** Concorrente estilizado(a) em SVG, com ciclo de andar e animação de cantar. */
export const Contestant: React.FC<ContestantProps> = ({
  info,
  accentColor,
  walking = false,
  singing = false,
  height = 700,
}) => {
  const frame = useCurrentFrame();
  const step = Math.sin(frame * 0.45);
  const legAngle = walking ? step * 24 : 0;
  const bob = walking ? -Math.abs(step) * 12 : 0;
  const sway = singing ? Math.sin(frame * 0.08) * 3.5 : 0;
  const mouth = singing
    ? Math.max(0, (Math.sin(frame * 0.55) + Math.sin(frame * 0.21 + 1)) / 2) *
        0.9 +
      0.1
    : 0;
  const freeArm = walking
    ? -legAngle * 0.8
    : singing
      ? -25 + Math.sin(frame * 0.08) * 12
      : 0;

  return (
    <svg
      width={(height * 300) / 640}
      height={height}
      viewBox="-150 -130 300 640"
      style={{ overflow: "visible" }}
    >
      {/* Sombra no chão */}
      <ellipse cx={0} cy={498} rx={90} ry={18} fill="#000" opacity={0.45} />
      <g transform={`translate(0 ${bob}) rotate(${sway} 0 480)`}>
        {/* Pernas */}
        {[
          { x: -22, a: legAngle },
          { x: 22, a: -legAngle },
        ].map((leg, i) => (
          <g key={i} transform={`rotate(${leg.a} ${leg.x} 255)`}>
            <rect
              x={leg.x - 12}
              y={250}
              width={24}
              height={215}
              rx={12}
              fill={info.skin}
            />
            <rect
              x={leg.x - 12}
              y={250}
              width={24}
              height={215}
              rx={12}
              fill="#000"
              opacity={0.12}
            />
            <ellipse
              cx={leg.x + 6}
              cy={470}
              rx={24}
              ry={13}
              fill={accentColor}
            />
          </g>
        ))}

        {/* Braço livre */}
        <g transform={`rotate(${freeArm} -50 100)`}>
          <rect
            x={-60}
            y={92}
            width={20}
            height={130}
            rx={10}
            fill={info.skin}
          />
          <circle cx={-50} cy={226} r={13} fill={info.skin} />
        </g>

        {/* Pescoço e vestido */}
        <rect x={-15} y={55} width={30} height={40} rx={8} fill={info.skin} />
        <path
          d="M -50 92 Q 0 78 50 92 L 82 290 Q 0 318 -82 290 Z"
          fill={info.outfit}
        />
        <path
          d="M -50 92 Q 0 78 50 92 L 56 130 Q 0 118 -56 130 Z"
          fill="#fff"
          opacity={0.12}
        />
        {/* Brilhos no vestido */}
        {[
          [-30, 170],
          [20, 150],
          [40, 230],
          [-50, 250],
          [0, 210],
          [-12, 270],
        ].map(([x, y], i) => (
          <circle
            key={i}
            cx={x}
            cy={y}
            r={(frame + i * 7) % 20 < 10 ? 5 : 3}
            fill="#fff"
            opacity={0.8}
          />
        ))}

        {/* Cabeça (grande, estilo animação) */}
        <g transform="translate(0 -10) scale(1.15)">
          <Head
            skin={info.skin}
            hair={info.hair}
            hairStyle={info.hairStyle}
            mouthOpen={mouth}
            blink={isBlinking(frame)}
            lookX={walking ? 0.8 : 0}
          />
        </g>
        {/* Braço com microfone */}
        <path
          d="M 48 98 L 70 170 L 34 92"
          stroke={info.skin}
          strokeWidth={20}
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <line
          x1={36}
          y1={96}
          x2={40}
          y2={64}
          stroke="#222"
          strokeWidth={10}
          strokeLinecap="round"
        />
        <circle cx={42} cy={54} r={13} fill="#8a8a99" />
        <circle cx={38} cy={50} r={4} fill="#fff" opacity={0.6} />
        <circle cx={34} cy={92} r={12} fill={info.skin} />
      </g>
    </svg>
  );
};
