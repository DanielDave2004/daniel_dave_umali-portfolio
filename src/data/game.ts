/** Editable settings for the "Play Games" arcade page. */
export const gameSettings = {
  gameTitle: "Play Games",
  heading: "Play Games",
  description:
    "Take a break and play games while visiting my portfolio. Choose a game and try to beat your personal best.",
  playerLabel: "Daniel on a rocket",
} as const;

export type GameId = "rocket" | "snake" | "tetris" | "dave-run";

export const games: {
  id: GameId;
  title: string;
  tagline: string;
  controls: string;
}[] = [
  {
    id: "rocket",
    title: "Rocket Rush",
    tagline:
      "Fly through the gaps, dodge the towers, and beat your high score.",
    controls: "Space / ↑ / tap to boost",
  },
  {
    id: "snake",
    title: "Snake",
    tagline: "Eat, grow, and don't bite your own tail. Walls are deadly.",
    controls: "Arrow keys / WASD / swipe",
  },
  {
    id: "dave-run",
    title: "Dave Run",
    tagline:
      "Run as pixel-art Dave, jump over obstacles, and see how far you can go.",
    controls: "Space / ↑ / tap to jump",
  },
  {
    id: "tetris",
    title: "Tetris",
    tagline: "Stack falling blocks and clear lines as the pace picks up.",
    controls: "← → move · ↑ rotate · Space drop",
  },
];
