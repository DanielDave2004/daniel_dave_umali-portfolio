"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { Play } from "lucide-react";
import { PortfolioModal } from "@/components/portfolio-modal";
import dynamic from "next/dynamic";
import { games, type GameId } from "@/data/game";

const gameLoading = () => (
  <p className="arcade-loading" role="status">
    Loading game…
  </p>
);
const RocketGame = dynamic(
  () => import("@/components/rocket-game").then((module) => module.RocketGame),
  { ssr: false, loading: gameLoading },
);
const SnakeGame = dynamic(
  () => import("@/components/snake-game").then((module) => module.SnakeGame),
  { ssr: false, loading: gameLoading },
);
const DaveRun = dynamic(
  () => import("@/components/dave-run").then((module) => module.DaveRun),
  { ssr: false, loading: gameLoading },
);
const TetrisGame = dynamic(
  () => import("@/components/tetris-game").then((module) => module.TetrisGame),
  { ssr: false, loading: gameLoading },
);

const art: Record<GameId, ReactNode> = {
  "dave-run": (
    <svg viewBox="0 0 160 100" aria-hidden="true">
      <rect width="160" height="100" fill="#111a25" />
      <path d="M0 76H160" stroke="#89959f" strokeWidth="2" />
      <path d="M108 76V53H116V76M120 76V44H128V76" fill="#79c866" />
      <rect x="38" y="34" width="20" height="19" fill="#d6ab8a" />
      <path d="M36 39V31H56V34H60V40H53V37H43V44H36Z" fill="#252a32" />
      <rect x="53" y="43" width="3" height="3" fill="#151515" />
      <path
        d="M39 53H57V67H39Z M39 67H46V76H35V72H39Z M50 67H57V72H63V76H50Z"
        fill="#505e70"
      />
      <path d="M46 53H52V63H46Z" fill="#e6e6e6" />
      <path d="M48 54H50V62H48Z" fill="#1b2029" />
    </svg>
  ),
  rocket: (
    <svg viewBox="0 0 160 100" aria-hidden="true">
      <rect x="0" y="0" width="160" height="100" fill="#111a25" />
      <rect x="104" y="0" width="22" height="30" fill="#535e6c" />
      <rect x="104" y="64" width="22" height="36" fill="#535e6c" />
      <rect x="30" y="42" width="30" height="14" fill="#d8dde0" />
      <rect x="56" y="45" width="8" height="8" fill="#aeb9c3" />
      <rect x="20" y="46" width="10" height="6" fill="#f9b54c" />
    </svg>
  ),
  snake: (
    <svg viewBox="0 0 160 100" aria-hidden="true">
      <rect x="0" y="0" width="160" height="100" fill="#111a25" />
      <g fill="#79c866">
        <rect x="30" y="60" width="14" height="14" />
        <rect x="44" y="60" width="14" height="14" />
        <rect x="58" y="60" width="14" height="14" />
        <rect x="58" y="46" width="14" height="14" />
        <rect x="58" y="32" width="14" height="14" />
        <rect x="72" y="32" width="14" height="14" />
      </g>
      <rect x="86" y="32" width="14" height="14" fill="#d9f7c8" />
      <rect x="122" y="52" width="10" height="10" fill="#f9b54c" />
    </svg>
  ),
  tetris: (
    <svg viewBox="0 0 160 100" aria-hidden="true">
      <rect x="0" y="0" width="160" height="100" fill="#111a25" />
      <g>
        <rect x="62" y="12" width="12" height="12" fill="#b583e8" />
        <rect x="74" y="12" width="12" height="12" fill="#b583e8" />
        <rect x="86" y="12" width="12" height="12" fill="#b583e8" />
        <rect x="74" y="0" width="12" height="12" fill="#b583e8" />
        <rect x="50" y="76" width="12" height="12" fill="#4fd1e8" />
        <rect x="62" y="76" width="12" height="12" fill="#4fd1e8" />
        <rect x="74" y="76" width="12" height="12" fill="#4fd1e8" />
        <rect x="86" y="76" width="12" height="12" fill="#4fd1e8" />
        <rect x="74" y="64" width="12" height="12" fill="#f4d35e" />
        <rect x="86" y="64" width="12" height="12" fill="#f4d35e" />
        <rect x="98" y="76" width="12" height="12" fill="#ee6c6c" />
        <rect x="98" y="64" width="12" height="12" fill="#ee6c6c" />
      </g>
    </svg>
  ),
};

function GameFrame({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  // The modal focuses its close button on open, where Space would close it instead of playing.
  // Move focus into the game once the modal has finished mounting.
  useEffect(() => {
    const container = ref.current;
    if (!container) return;
    const focusStage = () => {
      const stage = container.querySelector<HTMLElement>("[data-arcade-stage]");
      if (!stage) return false;
      stage.focus({ preventScroll: true });
      return true;
    };
    const observer = new MutationObserver(() => {
      if (focusStage()) observer.disconnect();
    });
    const id = window.setTimeout(() => {
      if (!focusStage())
        observer.observe(container, { childList: true, subtree: true });
    }, 30);
    return () => {
      window.clearTimeout(id);
      observer.disconnect();
    };
  }, []);
  return (
    <div className="game-modal-body" ref={ref}>
      {children}
    </div>
  );
}

export function GameArcade() {
  const [active, setActive] = useState<GameId | null>(null);
  const close = useCallback(() => setActive(null), []);
  const current = games.find((game) => game.id === active);

  return (
    <>
      <section className="panel inner-section">
        <div className="inner-section-title">
          <div>
            <span className="eyebrow">CHOOSE A GAME</span>
            <h2>Arcade</h2>
          </div>
        </div>
        <div className="arcade-grid">
          {games.map((game) => (
            <button
              key={game.id}
              type="button"
              className="arcade-card"
              onClick={() => setActive(game.id)}
              aria-haspopup="dialog"
            >
              <span className="arcade-card-art">{art[game.id]}</span>
              <span className="arcade-card-body">
                <strong>{game.title}</strong>
                <span>{game.tagline}</span>
                <small>{game.controls}</small>
                <span className="arcade-card-play">
                  <Play size={14} /> Play
                </span>
              </span>
            </button>
          ))}
        </div>
      </section>
      <PortfolioModal
        open={!!current}
        onClose={close}
        title={current?.title ?? "Game"}
        className="portfolio-modal-game"
      >
        {current && (
          <GameFrame>
            {current.id === "dave-run" && <DaveRun />}
            {current.id === "rocket" && <RocketGame />}
            {current.id === "snake" && <SnakeGame />}
            {current.id === "tetris" && <TetrisGame />}
          </GameFrame>
        )}
      </PortfolioModal>
    </>
  );
}
