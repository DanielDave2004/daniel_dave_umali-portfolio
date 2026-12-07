import type { Metadata } from "next";
import { InnerShell } from "@/components/inner-shell";
import { GameArcade } from "@/components/game-arcade";
import { gameSettings } from "@/data/game";

export const metadata: Metadata = {
  title: `${gameSettings.gameTitle} | Daniel Dave M. Umali`,
  description: gameSettings.description,
  alternates: { canonical: "/games" },
};

export default function GamesPage() {
  return (
    <InnerShell
      title={gameSettings.heading}
      description={gameSettings.description}
      eyebrow="PIXEL ARCADE"
    >
      <GameArcade />
    </InnerShell>
  );
}
