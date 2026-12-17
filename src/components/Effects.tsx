import React from "react";
import { AbsoluteFill, interpolate, random, useCurrentFrame } from "remotion";
import { clamp } from "../theme";

/** Confettis determinísticos (iguais em cada render). */
export const Confetti: React.FC<{
  colors: string[];
  count?: number;
  startAt?: number;
}> = ({ colors, count = 90, startAt = 0 }) => {
  const frame = useCurrentFrame() - startAt;
  if (frame < 0) return null;
  return (
    <AbsoluteFill style={{ pointerEvents: "none", overflow: "hidden" }}>
      {Array.from({ length: count }, (_, i) => {
        const x = random(`cx${i}`) * 1080;
        const speed = 9 + random(`cs${i}`) * 10;
        const delay = random(`cd${i}`) * 25;
        const y = -60 + (frame - delay) * speed;
        const wobble = Math.sin((frame + i * 10) * 0.15) * 40;
        const spin = (frame + i * 13) * (6 + random(`cr${i}`) * 8);
        if (frame < delay) return null;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: x + wobble,
              top: y,
              width: 18,
              height: 30,
              borderRadius: 4,
              background: colors[i % colors.length],
              rotate: `${spin}deg`,
              scale: `${Math.abs(Math.cos(spin / 40))} 1`,
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};

/** Notas musicais a flutuar (enquanto o concorrente canta). */
export const MusicNotes: React.FC<{ x: number; y: number; color: string }> = ({
  x,
  y,
  color,
}) => {
  const frame = useCurrentFrame();
  return (
    <>
      {Array.from({ length: 6 }, (_, i) => {
        const cycle = 70;
        const f = (frame + i * (cycle / 6)) % cycle;
        const dir = i % 2 === 0 ? 1 : -1;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: x + dir * (40 + f * 2.2) + Math.sin(f * 0.15) * 20,
              top: y - f * 5,
              fontSize: 64 + (i % 3) * 16,
              color: i % 3 === 0 ? "#ffffff" : color,
              opacity: interpolate(
                f,
                [0, 10, cycle - 20, cycle],
                [0, 1, 1, 0],
                clamp,
              ),
              rotate: `${dir * f * 0.5}deg`,
              textShadow: `0 0 20px ${color}`,
            }}
          >
            {i % 2 === 0 ? "♪" : "♫"}
          </div>
        );
      })}
    </>
  );
};

/** Clarão branco rápido (ex.: quando uma cadeira roda). */
export const Flash: React.FC<{
  at: number;
  color?: string;
  strength?: number;
}> = ({ at, color = "#ffffff", strength = 0.45 }) => {
  const frame = useCurrentFrame();
  const o = interpolate(frame - at, [0, 2, 12], [0, strength, 0], clamp);
  if (o <= 0) return null;
  return (
    <AbsoluteFill
      style={{ backgroundColor: color, opacity: o, mixBlendMode: "screen" }}
    />
  );
};
