import { z } from "zod";

export const hairStyles = [
  "curto",
  "longo",
  "careca",
  "puxo",
  "caracois",
] as const;

export const judgeSchema = z.object({
  name: z.string(),
  /** Cor da luz LED da cadeira e do casaco */
  color: z.string(),
  skin: z.string(),
  hair: z.string(),
  hairStyle: z.enum(hairStyles),
  /** Nota de 0 a 10 dada no fim */
  score: z.number().min(0).max(10),
});

export const contestantSchema = z.object({
  name: z.string(),
  age: z.number(),
  city: z.string(),
  song: z.string(),
  skin: z.string(),
  hair: z.string(),
  hairStyle: z.enum(hairStyles),
  outfit: z.string(),
});

export const talentShowSchema = z.object({
  showName: z.string(),
  tagline: z.string(),
  episode: z.string(),
  primaryColor: z.string(),
  accentColor: z.string(),
  contestant: contestantSchema,
  judges: z.array(judgeSchema).length(4),
  verdict: z.string(),
  nextEpisode: z.string(),
});

export type Judge = z.infer<typeof judgeSchema>;
export type ContestantInfo = z.infer<typeof contestantSchema>;
export type HairStyle = (typeof hairStyles)[number];
export type TalentShowProps = z.infer<typeof talentShowSchema>;
