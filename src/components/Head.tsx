import React from "react";
import type { HairStyle } from "../schema";

type HeadProps = {
  skin: string;
  hair: string;
  hairStyle: HairStyle;
  /** 0 = boca fechada (sorriso), 1 = boca totalmente aberta */
  mouthOpen?: number;
  blink?: boolean;
  /** Desvio horizontal do olhar, -1 a 1 */
  lookX?: number;
};

/**
 * Cabeça estilizada (estilo cartoon 3D: cabeça grande, olhos grandes).
 * Desenhada à volta de (0,0), com raio aproximado de 60.
 */
export const Head: React.FC<HeadProps> = ({
  skin,
  hair,
  hairStyle,
  mouthOpen = 0,
  blink = false,
  lookX = 0,
}) => {
  const curls = Array.from({ length: 11 }, (_, i) => i);
  return (
    <g>
      {/* Cabelo de trás */}
      {hairStyle === "longo" ? (
        <path
          d="M -66 -10 Q -72 -78 0 -80 Q 72 -78 66 -10 L 74 90 Q 0 110 -74 90 Z"
          fill={hair}
        />
      ) : null}
      {hairStyle === "caracois"
        ? curls.map((i) => {
            const a = Math.PI * (0.95 + (i / 10) * 1.1);
            return (
              <circle
                key={i}
                cx={Math.cos(a) * 66}
                cy={Math.sin(a) * 66 + 4}
                r={26}
                fill={hair}
              />
            );
          })
        : null}
      {hairStyle === "puxo" ? (
        <circle cx={0} cy={-78} r={30} fill={hair} />
      ) : null}

      {/* Orelhas */}
      <circle cx={-58} cy={8} r={12} fill={skin} />
      <circle cx={58} cy={8} r={12} fill={skin} />
      {/* Cara */}
      <ellipse cx={0} cy={4} rx={58} ry={62} fill={skin} />
      {/* Sombra suave no queixo para dar volume */}
      <ellipse cx={0} cy={44} rx={40} ry={18} fill="#000" opacity={0.07} />
      {/* Luz suave na testa */}
      <ellipse cx={-14} cy={-30} rx={26} ry={14} fill="#fff" opacity={0.15} />

      {/* Cabelo da frente */}
      {hairStyle === "curto" ? (
        <path
          d="M -60 -6 Q -66 -70 0 -66 Q 62 -70 60 -8 Q 40 -40 6 -38 Q -30 -44 -60 -6 Z"
          fill={hair}
        />
      ) : null}
      {hairStyle === "longo" ? (
        <path
          d="M -60 20 Q -70 -70 0 -66 Q 70 -70 60 20 Q 52 -26 20 -36 Q -10 -20 -40 -30 Q -56 -10 -60 20 Z"
          fill={hair}
        />
      ) : null}
      {hairStyle === "puxo" ? (
        <path
          d="M -58 -6 Q -62 -66 0 -64 Q 62 -66 58 -6 Q 40 -44 0 -44 Q -40 -44 -58 -6 Z"
          fill={hair}
        />
      ) : null}
      {hairStyle === "caracois"
        ? [-44, -22, 0, 22, 44].map((x) => (
            <circle
              key={x}
              cx={x}
              cy={-50 + Math.abs(x) * 0.25}
              r={18}
              fill={hair}
            />
          ))
        : null}
      {hairStyle === "careca" ? (
        <ellipse cx={-18} cy={-44} rx={16} ry={8} fill="#fff" opacity={0.3} />
      ) : null}

      {/* Sobrancelhas */}
      <path
        d="M -36 -20 Q -24 -28 -12 -21"
        stroke={hair === skin ? "#3b2416" : hair}
        strokeWidth={5}
        fill="none"
        strokeLinecap="round"
      />
      <path
        d="M 12 -21 Q 24 -28 36 -20"
        stroke={hair === skin ? "#3b2416" : hair}
        strokeWidth={5}
        fill="none"
        strokeLinecap="round"
      />

      {/* Olhos */}
      {blink ? (
        <>
          <path
            d="M -34 2 Q -23 8 -12 2"
            stroke="#2a1a12"
            strokeWidth={4}
            fill="none"
            strokeLinecap="round"
          />
          <path
            d="M 12 2 Q 23 8 34 2"
            stroke="#2a1a12"
            strokeWidth={4}
            fill="none"
            strokeLinecap="round"
          />
        </>
      ) : (
        [-23, 23].map((x) => (
          <g key={x}>
            <ellipse cx={x} cy={2} rx={13} ry={16} fill="#fff" />
            <circle cx={x + lookX * 4} cy={4} r={9} fill="#2a1a12" />
            <circle cx={x + lookX * 4 + 3} cy={0} r={3.2} fill="#fff" />
          </g>
        ))
      )}

      {/* Bochechas */}
      <circle cx={-36} cy={24} r={9} fill="#ff6f91" opacity={0.35} />
      <circle cx={36} cy={24} r={9} fill="#ff6f91" opacity={0.35} />
      {/* Nariz */}
      <ellipse cx={0} cy={18} rx={6} ry={4.5} fill="#000" opacity={0.12} />

      {/* Boca */}
      {mouthOpen > 0.08 ? (
        <g>
          <ellipse
            cx={0}
            cy={36}
            rx={12 + mouthOpen * 4}
            ry={4 + mouthOpen * 12}
            fill="#5a1020"
          />
          <ellipse
            cx={0}
            cy={40 + mouthOpen * 6}
            rx={7}
            ry={3 + mouthOpen * 3}
            fill="#ff6f7d"
          />
        </g>
      ) : (
        <path
          d="M -14 32 Q 0 44 14 32"
          stroke="#5a1020"
          strokeWidth={4.5}
          fill="none"
          strokeLinecap="round"
        />
      )}
    </g>
  );
};

/** Pisca os olhos durante 4 frames a cada ~3 segundos. */
export const isBlinking = (frame: number, offset = 0) =>
  (frame + offset) % 95 < 4;
