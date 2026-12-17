# ⭐ Estrela Dourada — talent show animado

Vídeo animado (vertical 1080×1920, 30 fps, 28 s) de um concurso de canto **original**, feito em código com [Remotion](https://www.remotion.dev) (React).

O vídeo de pré-visualização está em **`out/estrela-dourada-ep1.mp4`**.

## Cenas

1. **Abertura** — holofotes e revelação do logótipo (estrela dourada com microfone).
2. **Entrada** — a concorrente entra a andar no palco; aparece a barra com nome, idade, cidade e música.
3. **Prova cega** — a concorrente canta; as 4 cadeiras dos jurados estão de costas e rodam uma a uma com uma explosão de luz.
4. **Votação** — notas de cada jurado, média final e carimbo «APURADA!» com confettis.
5. **Fecho** — logótipo e «Próximo episódio».

## Como mudar nomes, cores e notas

Tudo o que muda de episódio para episódio está num só ficheiro:

**`src/episodio1.ts`**

- `showName`, `tagline`, `episode` — nome do programa, frase e episódio.
- `primaryColor`, `accentColor` — cores principais (formato `#RRGGBB`).
- `contestant` — nome, idade, cidade, música, cor da pele, do cabelo, penteado e cor do vestido.
- `judges` — os 4 jurados: nome, cor da cadeira/casaco, pele, cabelo, penteado e **nota** (0 a 10).
- `verdict` e `nextEpisode` — texto do carimbo final e do próximo episódio.

Penteados disponíveis: `"curto"`, `"longo"`, `"careca"`, `"puxo"`, `"caracois"`.

Para um episódio novo: copie `src/episodio1.ts` para `src/episodio2.ts`, altere os valores e, em `src/Root.tsx`, troque `episodio1` por `episodio2`.

Também pode mudar os valores sem tocar no código, no painel do lado direito do Remotion Studio (`npm run dev`).

## Como voltar a gerar o vídeo

Na nuvem (ou num computador com Node.js 22):

```bash
npm install
```

```bash
npx remotion render EstrelaDourada out/estrela-dourada-ep1.mp4
```

Demora cerca de 2 minutos. Para ver uma só imagem (mais rápido), por exemplo o frame 420:

```bash
npx remotion still EstrelaDourada out/frame.png --frame=420
```

Nota: no ambiente na nuvem o download do Chrome do Remotion está bloqueado, por isso o `remotion.config.ts` usa o Chrome já instalado em `/opt/pw-browsers` quando existe. Noutros computadores o Remotion descarrega o seu próprio Chrome automaticamente.

## Estrutura do código

| Ficheiro | O que é |
| --- | --- |
| `src/TalentShow.tsx` | Sequência das cenas, duração de cada uma e transições |
| `src/scenes/` | As 5 cenas |
| `src/components/Stage.tsx` | Palco com LEDs, chão e holofotes |
| `src/components/Spotlight.tsx` | Feixe de luz que balança |
| `src/components/Logo.tsx` | Logótipo do programa |
| `src/components/Contestant.tsx` | Concorrente (andar e cantar) |
| `src/components/JudgeChair.tsx` | Cadeira de jurado que roda |
| `src/components/LowerThird.tsx` | Barra com o nome |
| `src/components/VoteReveal.tsx` | Painel de votação |
| `src/components/Head.tsx`, `JudgeAvatar.tsx` | Caras e bustos das personagens |
| `src/components/Effects.tsx` | Confettis, notas musicais, clarões |
| `public/fonts/` | Fontes Fredoka e Bungee (licença OFL) |
| `.claude/skills/` | Skills oficiais do Remotion para o Claude |

## Licença do Remotion

O Remotion é gratuito para pessoas e equipas até 3 pessoas. Ver <https://www.remotion.dev/docs/license>.
