import type { TalentShowProps } from "./schema";

/**
 * EPISÓDIO 1 — altere aqui os nomes, cores e notas.
 * Cores em formato hexadecimal (#RRGGBB). Penteados: "curto", "longo", "careca", "puxo", "caracois".
 */
export const episodio1: TalentShowProps = {
  showName: "Estrela Dourada",
  tagline: "A voz que brilha",
  episode: "Episódio 1 · Provas Cegas",
  primaryColor: "#6b1fb3",
  accentColor: "#ffc83d",
  contestant: {
    name: "Beatriz Rocha",
    age: 19,
    city: "Porto",
    song: "«Luz do Palco» (original)",
    skin: "#f1c27d",
    hair: "#5a2e1a",
    hairStyle: "longo",
    outfit: "#ff3fa4",
  },
  judges: [
    {
      name: "Rita Luz",
      color: "#ff5f7e",
      skin: "#ffdbac",
      hair: "#e8b04a",
      hairStyle: "puxo",
      score: 9.5,
    },
    {
      name: "Duarte Vaz",
      color: "#3fa9ff",
      skin: "#c68642",
      hair: "#1c1c1c",
      hairStyle: "curto",
      score: 9.0,
    },
    {
      name: "Inês Mar",
      color: "#2fe0a8",
      skin: "#8d5524",
      hair: "#2b1a12",
      hairStyle: "caracois",
      score: 9.8,
    },
    {
      name: "Tomás Sol",
      color: "#ff9a2f",
      skin: "#e0ac69",
      hair: "#e0ac69",
      hairStyle: "careca",
      score: 8.7,
    },
  ],
  verdict: "APURADA!",
  nextEpisode: "Batalhas ao vivo",
};
