import { loadFont } from "@remotion/fonts";
import { staticFile } from "remotion";

// As fontes estão guardadas em public/fonts (licença OFL), para o render
// não depender da internet.

/** Letra arredondada, estilo "cartoon", para textos gerais (fonte variável 300–700). */
export const bodyFont = "Fredoka";
/** Letra de títulos (logótipo, números grandes). */
export const titleFont = "Bungee";

loadFont({
  family: bodyFont,
  url: staticFile("fonts/Fredoka.ttf"),
  weight: "300 700",
});
loadFont({
  family: titleFont,
  url: staticFile("fonts/Bungee-Regular.ttf"),
  weight: "400",
});

export const clamp = {
  extrapolateLeft: "clamp",
  extrapolateRight: "clamp",
} as const;
