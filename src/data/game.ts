/** Editable settings for the "Play Games" arcade page. */
export const gameSettings = {
  gameTitle: "Play Games",
  heading: "Play Games",
  description: "A tiny pixel arcade. Pick a game, play it in a pop-up window, and chase your personal best.",
  playerLabel: "Daniel on a rocket",
} as const;

export type GameId = "rocket" | "snake" | "tetris";

export const games: { id: GameId; title: string; tagline: string; controls: string }[] = [
  { id: "rocket", title: "Rocket Run", tagline: "Fly through the gaps, dodge the towers, and beat your high score.", controls: "Space / ↑ / tap to boost" },
  { id: "snake", title: "Snake", tagline: "Eat, grow, and don't bite your own tail. Walls are deadly.", controls: "Arrow keys / WASD / swipe" },
  { id: "tetris", title: "Tetris", tagline: "Stack falling blocks and clear lines as the pace picks up.", controls: "← → move · ↑ rotate · Space drop" },
];
