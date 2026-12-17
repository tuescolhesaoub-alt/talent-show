import React from "react";
import { Composition } from "remotion";
import { TalentShow, FPS, TOTAL_FRAMES } from "./TalentShow";
import { talentShowSchema } from "./schema";
import { episodio1 } from "./episodio1";

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="EstrelaDourada"
      component={TalentShow}
      durationInFrames={TOTAL_FRAMES}
      fps={FPS}
      width={1080}
      height={1920}
      schema={talentShowSchema}
      defaultProps={episodio1}
    />
  );
};
