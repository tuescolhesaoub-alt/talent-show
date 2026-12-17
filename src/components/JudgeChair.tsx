import React from "react";
import {
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
  Easing,
} from "remotion";
import type { Judge } from "../schema";
import { bodyFont } from "../theme";
import { clamp } from "../theme";
import { JudgeAvatar } from "./JudgeAvatar";
import { isBlinking } from "./Head";
import { starPoints } from "./Stage";

type JudgeChairProps = {
  judge: Judge;
  /** Frame (dentro da cena) em que a cadeira roda. Use um valor enorme para não rodar. */
  turnAt: number;
  accentColor: string;
  width?: number;
  /** Desfasamento para o piscar de olhos não ser igual em todos */
  seed?: number;
  /**
   * "burst" desenha só a explosão de luz, "chair" só a cadeira.
   * Desenhe primeiro todas as "burst" e depois todas as "chair", para a luz
   * de uma cadeira não tapar a vizinha.
   */
  layer?: "burst" | "chair" | "both";
};

const W = 260;
const H = 440;
const POD =
  "M 34 380 L 22 130 Q 22 14 130 14 Q 238 14 238 130 L 226 380 Q 130 400 34 380 Z";

/**
 * Cadeira de jurado original: "casulo" alto com aro dourado e estrela.
 * Começa de costas e roda 180° (efeito 2.5D com CSS 3D) no frame `turnAt`.
 */
export const JudgeChair: React.FC<JudgeChairProps> = ({
  judge,
  turnAt,
  accentColor,
  width = 250,
  seed = 0,
  layer = "both",
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame - turnAt;
  const turn = spring({
    frame: t,
    fps,
    config: { damping: 14, stiffness: 90, mass: 0.9 },
  });
  const angle = interpolate(turn, [0, 1], [0, 180]);
  const burst = interpolate(t, [0, 4, 30], [0, 1, 0], clamp);
  const glow = interpolate(t, [0, 12], [0, 1], clamp);
  const excited = interpolate(t, [6, 14, 40, 50], [0, 1, 1, 0], clamp);
  const scale = width / W;

  return (
    <div style={{ position: "relative", width, height: H * scale }}>
      {/* Explosão de luz atrás da cadeira quando roda */}
      {layer !== "chair" ? (
        <svg
          width={width * 3}
          height={width * 3}
          viewBox="-300 -300 600 600"
          style={{
            position: "absolute",
            left: -width,
            top: H * scale * 0.4 - width * 1.5,
            opacity: Math.max(burst, glow * 0.45),
            scale: `${interpolate(t, [0, 30], [0.4, 1.3], { ...clamp, easing: Easing.out(Easing.cubic) })}`,
            rotate: `${t * 0.8}deg`,
            mixBlendMode: "screen",
          }}
        >
          <defs>
            <radialGradient id={`burst-${seed}`}>
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="35%" stopColor={judge.color} />
              <stop offset="100%" stopColor={judge.color} stopOpacity={0} />
            </radialGradient>
          </defs>
          <circle r={300} fill={`url(#burst-${seed})`} opacity={0.6} />
          {Array.from({ length: 16 }, (_, i) => (
            <polygon
              key={i}
              points="-10,0 10,0 0,-300"
              fill="#ffffff"
              opacity={0.5}
              transform={`rotate(${i * 22.5})`}
            />
          ))}
        </svg>
      ) : null}

      {layer !== "burst" ? (
        <>
          {/* Cadeira com duas faces (costas e frente) */}
          <div style={{ position: "absolute", inset: 0, perspective: 1200 }}>
            <div
              style={{
                position: "absolute",
                inset: 0,
                transformStyle: "preserve-3d",
                transform: `rotateY(${angle}deg)`,
              }}
            >
              {/* COSTAS */}
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  backfaceVisibility: "hidden",
                }}
              >
                <ChairSvg scale={scale}>
                  <defs>
                    <linearGradient
                      id={`back-${seed}`}
                      x1="0"
                      y1="0"
                      x2="1"
                      y2="0"
                    >
                      <stop offset="0%" stopColor="#120a24" />
                      <stop offset="50%" stopColor="#2c1a4d" />
                      <stop offset="100%" stopColor="#120a24" />
                    </linearGradient>
                  </defs>
                  <path
                    d={POD}
                    fill={`url(#back-${seed})`}
                    stroke={accentColor}
                    strokeWidth={8}
                  />
                  <path
                    d="M 50 360 L 42 135 Q 42 36 130 36 Q 218 36 218 135 L 210 360"
                    fill="none"
                    stroke={judge.color}
                    strokeWidth={5}
                    strokeDasharray="2 14"
                    strokeLinecap="round"
                    opacity={0.4 + 0.6 * ((Math.floor(frame / 5) + seed) % 2)}
                  />
                  <polygon
                    points={starPoints(130, 170, 56, 24)}
                    fill={accentColor}
                    stroke="#fff3b0"
                    strokeWidth={3}
                  />
                  <Pedestal accentColor={accentColor} />
                </ChairSvg>
              </div>

              {/* FRENTE */}
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  backfaceVisibility: "hidden",
                  transform: "rotateY(180deg)",
                }}
              >
                <ChairSvg scale={scale}>
                  <defs>
                    <linearGradient
                      id={`front-${seed}`}
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="1"
                    >
                      <stop offset="0%" stopColor={judge.color} />
                      <stop offset="100%" stopColor="#1a0b30" />
                    </linearGradient>
                  </defs>
                  <path
                    d={POD}
                    fill="#1a0b30"
                    stroke={accentColor}
                    strokeWidth={8}
                  />
                  <path
                    d="M 52 360 L 44 135 Q 44 38 130 38 Q 216 38 216 135 L 208 360 Z"
                    fill={`url(#front-${seed})`}
                    opacity={0.85}
                  />
                  <g transform="translate(130 150) scale(0.95)">
                    <JudgeAvatar
                      judge={judge}
                      mouthOpen={excited}
                      blink={isBlinking(frame, seed * 23)}
                    />
                  </g>
                  {/* Braços da cadeira */}
                  <rect
                    x={14}
                    y={260}
                    width={52}
                    height={26}
                    rx={13}
                    fill={accentColor}
                  />
                  <rect
                    x={194}
                    y={260}
                    width={52}
                    height={26}
                    rx={13}
                    fill={accentColor}
                  />
                  {/* Placa com o nome */}
                  <rect
                    x={40}
                    y={318}
                    width={180}
                    height={50}
                    rx={14}
                    fill="#0b0418"
                    stroke={accentColor}
                    strokeWidth={4}
                  />
                  <text
                    x={130}
                    y={352}
                    textAnchor="middle"
                    fontFamily={bodyFont}
                    fontWeight={700}
                    fontSize={judge.name.length > 10 ? 22 : 28}
                    fill="#fff"
                  >
                    {judge.name}
                  </text>
                  <Pedestal accentColor={accentColor} />
                </ChairSvg>
              </div>
            </div>
          </div>

          {/* Estrela que acende por cima da cadeira */}
          <svg
            width={90}
            height={90}
            viewBox="-50 -50 100 100"
            style={{
              position: "absolute",
              left: width / 2 - 45,
              top: -70,
              scale: `${spring({ frame: t - 8, fps, config: { damping: 9 } })}`,
            }}
          >
            <polygon
              points={starPoints(0, 0, 44, 19)}
              fill={accentColor}
              stroke="#fff"
              strokeWidth={4}
            />
          </svg>
        </>
      ) : null}
    </div>
  );
};

const ChairSvg: React.FC<{ scale: number; children: React.ReactNode }> = ({
  scale,
  children,
}) => (
  <svg
    width={W * scale}
    height={H * scale}
    viewBox={`0 0 ${W} ${H}`}
    style={{ overflow: "visible" }}
  >
    {children}
  </svg>
);

const Pedestal: React.FC<{ accentColor: string }> = ({ accentColor }) => (
  <g>
    <rect x={112} y={388} width={36} height={34} fill="#2a2040" />
    <ellipse
      cx={130}
      cy={426}
      rx={78}
      ry={14}
      fill={accentColor}
      opacity={0.85}
    />
  </g>
);
