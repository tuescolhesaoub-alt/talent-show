import React from "react";
import type { Judge } from "../schema";
import { Head } from "./Head";

type JudgeAvatarProps = {
  judge: Judge;
  mouthOpen?: number;
  blink?: boolean;
};

/** Busto do jurado (cabeça + ombros), desenhado em SVG à volta de (0,0). */
export const JudgeAvatar: React.FC<JudgeAvatarProps> = ({
  judge,
  mouthOpen = 0,
  blink = false,
}) => {
  return (
    <g>
      {/* Casaco */}
      <path
        d="M -95 160 Q -92 80 -40 70 L 40 70 Q 92 80 95 160 Z"
        fill={judge.color}
      />
      <path
        d="M -95 160 Q -92 80 -40 70 L 40 70 Q 92 80 95 160 Z"
        fill="#000"
        opacity={0.25}
      />
      {/* Camisa / gola */}
      <path d="M -24 70 L 0 112 L 24 70 Z" fill="#f4f1ff" />
      <rect x={-12} y={50} width={24} height={26} rx={6} fill={judge.skin} />
      <Head
        skin={judge.skin}
        hair={judge.hair}
        hairStyle={judge.hairStyle}
        mouthOpen={mouthOpen}
        blink={blink}
      />
    </g>
  );
};
