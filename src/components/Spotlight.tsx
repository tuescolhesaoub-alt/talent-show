import React from "react";
import { useCurrentFrame } from "remotion";

type SpotlightProps = {
  /** Posição horizontal da lâmpada, em px */
  x: number;
  /** Posição vertical da lâmpada, em px (normalmente acima do ecrã) */
  y?: number;
  color: string;
  /** Ângulo base em graus (0 = aponta para baixo) */
  angle?: number;
  /** Amplitude do balanço em graus */
  sway?: number;
  /** Velocidade do balanço */
  speed?: number;
  phase?: number;
  length?: number;
  width?: number;
  intensity?: number;
};

/** Feixe de luz cónico que balança. Usa mix-blend-mode "screen" para somar luz. */
export const Spotlight: React.FC<SpotlightProps> = ({
  x,
  y = -80,
  color,
  angle = 0,
  sway = 14,
  speed = 0.035,
  phase = 0,
  length = 2300,
  width = 520,
  intensity = 0.55,
}) => {
  const frame = useCurrentFrame();
  const rot = angle + Math.sin(frame * speed + phase) * sway;
  return (
    <div
      style={{
        position: "absolute",
        left: x - width / 2,
        top: y,
        width,
        height: length,
        transformOrigin: "50% 0%",
        rotate: `${rot}deg`,
        clipPath: "polygon(46% 0%, 54% 0%, 100% 100%, 0% 100%)",
        background: `linear-gradient(to bottom, ${color} 0%, ${color}88 35%, transparent 95%)`,
        opacity: intensity,
        filter: "blur(18px)",
        mixBlendMode: "screen",
        pointerEvents: "none",
      }}
    />
  );
};
