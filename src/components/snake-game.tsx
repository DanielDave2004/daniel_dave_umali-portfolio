"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  Pause,
  Play,
  RotateCcw,
} from "lucide-react";

const COLS = 20;
const ROWS = 20;
const CELL = 20;
const SIZE = COLS * CELL;
const BEST_KEY = "portfolio-snake-best";

type Point = { x: number; y: number };
type Phase = "ready" | "playing" | "paused" | "over";
type Game = {
  phase: Phase;
  snake: Point[];
  dir: Point;
  queue: Point[];
  food: Point;
  score: number;
  best: number;
  acc: number;
  won: boolean;
};

const RIGHT = { x: 1, y: 0 };
const LEFT = { x: -1, y: 0 };
const UP = { x: 0, y: -1 };
const DOWN = { x: 0, y: 1 };

function readBest() {
  try {
    return Number(window.localStorage.getItem(BEST_KEY)) || 0;
  } catch {
    return 0;
  }
}
function saveBest(value: number) {
  try {
    window.localStorage.setItem(BEST_KEY, String(value));
  } catch {
    /* storage unavailable */
  }
}
function placeFood(snake: Point[]): Point | null {
  const taken = new Set(snake.map((p) => `${p.x},${p.y}`));
  const free: Point[] = [];
  for (let y = 0; y < ROWS; y++)
    for (let x = 0; x < COLS; x++)
      if (!taken.has(`${x},${y}`)) free.push({ x, y });
  return free.length ? free[Math.floor(Math.random() * free.length)] : null;
}
function freshGame(best: number): Game {
  const snake = [
    { x: 6, y: 10 },
    { x: 5, y: 10 },
    { x: 4, y: 10 },
  ];
  return {
    phase: "ready",
    snake,
    dir: RIGHT,
    queue: [],
    food: placeFood(snake) ?? { x: 14, y: 10 },
    score: 0,
    best,
    acc: 0,
    won: false,
  };
}
function interval(score: number) {
  return Math.max(62, 140 - Math.floor(score / 10) * 4);
}

function draw(ctx: CanvasRenderingContext2D, g: Game) {
  ctx.fillStyle = "#111a25";
  ctx.fillRect(0, 0, SIZE, SIZE);
  ctx.fillStyle = "#16212e";
  for (let y = 0; y < ROWS; y++)
    for (let x = 0; x < COLS; x++)
      if ((x + y) % 2 === 0) ctx.fillRect(x * CELL, y * CELL, CELL, CELL);
  // food
  ctx.fillStyle = "#f9b54c";
  ctx.fillRect(g.food.x * CELL + 4, g.food.y * CELL + 4, CELL - 8, CELL - 8);
  ctx.fillStyle = "#fff3b0";
  ctx.fillRect(g.food.x * CELL + 6, g.food.y * CELL + 6, 3, 3);
  // snake
  g.snake.forEach((p, i) => {
    ctx.fillStyle = i === 0 ? "#d9f7c8" : i % 2 ? "#79c866" : "#6bb85a";
    ctx.fillRect(p.x * CELL + 1, p.y * CELL + 1, CELL - 2, CELL - 2);
  });
  const head = g.snake[0];
  ctx.fillStyle = "#101820";
  const ex = g.dir.x !== 0 ? (g.dir.x > 0 ? 12 : 4) : null;
  const ey = g.dir.y !== 0 ? (g.dir.y > 0 ? 12 : 4) : null;
  if (ex !== null) {
    ctx.fillRect(head.x * CELL + ex, head.y * CELL + 4, 3, 3);
    ctx.fillRect(head.x * CELL + ex, head.y * CELL + 13, 3, 3);
  } else if (ey !== null) {
    ctx.fillRect(head.x * CELL + 4, head.y * CELL + ey, 3, 3);
    ctx.fillRect(head.x * CELL + 13, head.y * CELL + ey, 3, 3);
  }

  if (g.phase !== "playing") {
    ctx.fillStyle = "rgba(10,15,22,.62)";
    ctx.fillRect(0, 0, SIZE, SIZE);
    ctx.fillStyle = "#fff";
    ctx.textAlign = "center";
    ctx.font = "700 22px ui-monospace, Consolas, monospace";
    const title =
      g.phase === "ready"
        ? "SNAKE"
        : g.phase === "paused"
          ? "PAUSED"
          : g.won
            ? "YOU WIN!"
            : "GAME OVER";
    ctx.fillText(title, SIZE / 2, SIZE / 2 - 6);
    ctx.font = "600 12px ui-monospace, Consolas, monospace";
    ctx.fillStyle = "#c9d2da";
    const sub =
      g.phase === "ready"
        ? "Press SPACE or an arrow key"
        : g.phase === "paused"
          ? "Press P or SPACE to resume"
          : "Press SPACE to play again";
    ctx.fillText(sub, SIZE / 2, SIZE / 2 + 18);
  }
}

export function SnakeGame() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const gameRef = useRef<Game>(freshGame(0));
  const rafRef = useRef(0);
  const lastRef = useRef(0);
  const swipeRef = useRef<Point | null>(null);
  const [phase, setPhase] = useState<Phase>("ready");
  const [score, setScore] = useState(0);
  const [best, setBest] = useState(0);

  const focusStage = useCallback(
    () => stageRef.current?.focus({ preventScroll: true }),
    [],
  );

  const finish = useCallback((won: boolean) => {
    const g = gameRef.current;
    g.phase = "over";
    g.won = won;
    if (g.score > g.best) {
      g.best = g.score;
      saveBest(g.best);
      setBest(g.best);
    }
    setPhase("over");
  }, []);

  const step = useCallback(() => {
    const g = gameRef.current;
    const next = g.queue.shift();
    if (next) g.dir = next;
    const head = { x: g.snake[0].x + g.dir.x, y: g.snake[0].y + g.dir.y };
    const eats = head.x === g.food.x && head.y === g.food.y;
    // The tail moves away this tick unless we are growing, so it is not an obstacle.
    const body = eats ? g.snake : g.snake.slice(0, -1);
    if (
      head.x < 0 ||
      head.y < 0 ||
      head.x >= COLS ||
      head.y >= ROWS ||
      body.some((p) => p.x === head.x && p.y === head.y)
    ) {
      finish(false);
      return;
    }
    g.snake.unshift(head);
    if (eats) {
      g.score += 10;
      setScore(g.score);
      const food = placeFood(g.snake);
      if (!food) {
        finish(true);
        return;
      }
      g.food = food;
    } else {
      g.snake.pop();
    }
  }, [finish]);

  const start = useCallback(() => {
    const g = gameRef.current;
    if (g.phase === "over") {
      gameRef.current = { ...freshGame(g.best), phase: "playing" };
      setScore(0);
    } else {
      g.phase = "playing";
    }
    lastRef.current = 0;
    setPhase("playing");
  }, []);

  const togglePause = useCallback(() => {
    const g = gameRef.current;
    if (g.phase === "playing") {
      g.phase = "paused";
      setPhase("paused");
    } else if (g.phase === "paused") {
      g.phase = "playing";
      lastRef.current = 0;
      setPhase("playing");
    }
  }, []);

  const action = useCallback(() => {
    const p = gameRef.current.phase;
    if (p === "playing") togglePause();
    else start();
  }, [start, togglePause]);

  const turn = useCallback(
    (dir: Point) => {
      if (
        gameRef.current.phase === "paused" ||
        gameRef.current.phase === "over"
      )
        return;
      if (gameRef.current.phase === "ready") start();
      const g = gameRef.current;
      const last = g.queue.length ? g.queue[g.queue.length - 1] : g.dir;
      const opposite = dir.x === -last.x && dir.y === -last.y;
      const same = dir.x === last.x && dir.y === last.y;
      if (!opposite && !same && g.queue.length < 2) g.queue.push(dir);
    },
    [start],
  );

  useEffect(() => {
    const g = gameRef.current;
    g.best = readBest();
    setBest(g.best);
    const ctx = canvasRef.current?.getContext("2d");
    if (!ctx) return;
    let lastPaint = -Infinity;
    const tick = (time: number) => {
      const game = gameRef.current;
      const dt = lastRef.current ? Math.min(100, time - lastRef.current) : 0;
      lastRef.current = time;
      if (game.phase === "playing") {
        game.acc += dt;
        while (
          game.acc >= interval(game.score) &&
          gameRef.current.phase === "playing"
        ) {
          game.acc -= interval(game.score);
          step();
        }
      }
      if (time - lastPaint >= 32) {
        lastPaint = time;
        draw(ctx, gameRef.current);
      }
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
    const autoPause = () => {
      if (gameRef.current.phase === "playing") {
        gameRef.current.phase = "paused";
        setPhase("paused");
      }
      lastRef.current = 0;
    };
    const onHidden = () => {
      if (document.hidden) autoPause();
    };
    document.addEventListener("visibilitychange", onHidden);
    window.addEventListener("blur", autoPause);
    return () => {
      cancelAnimationFrame(rafRef.current);
      document.removeEventListener("visibilitychange", onHidden);
      window.removeEventListener("blur", autoPause);
    };
  }, [step]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const target = event.target;
      if (
        target instanceof HTMLElement &&
        (target.isContentEditable ||
          ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName))
      )
        return;
      const map: Record<string, Point> = {
        ArrowUp: UP,
        KeyW: UP,
        ArrowDown: DOWN,
        KeyS: DOWN,
        ArrowLeft: LEFT,
        KeyA: LEFT,
        ArrowRight: RIGHT,
        KeyD: RIGHT,
      };
      if (map[event.code]) {
        event.preventDefault();
        turn(map[event.code]);
      } else if (event.code === "Space") {
        event.preventDefault();
        if (!event.repeat) action();
      } else if (event.code === "KeyP") {
        if (!event.repeat) togglePause();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [action, turn, togglePause]);

  const dpad = (dir: Point, label: string, icon: ReactNode) => (
    <button
      type="button"
      className="arcade-pad-btn"
      aria-label={label}
      onPointerDown={(e) => {
        e.preventDefault();
        turn(dir);
      }}
    >
      {icon}
    </button>
  );

  return (
    <div className="arcade-game snake-game">
      <div className="arcade-top">
        <div className="arcade-indicator">
          <span className="rocket-game-pixel" /> 8-BIT ARCADE{" "}
          <span className="rocket-game-separator">/</span> SNAKE
        </div>
        <span className="rocket-game-chip">
          {phase === "playing"
            ? "SLITHERING"
            : phase === "paused"
              ? "PAUSED"
              : phase === "over"
                ? "GAME OVER"
                : "READY"}
        </span>
      </div>
      <div
        className="arcade-stage snake-stage"
        ref={stageRef}
        tabIndex={-1}
        data-arcade-stage
      >
        <canvas
          ref={canvasRef}
          width={SIZE}
          height={SIZE}
          role="img"
          aria-label="Snake game board. Steer the snake to eat food without hitting the walls or yourself."
          onPointerDown={(e) => {
            e.preventDefault();
            swipeRef.current = { x: e.clientX, y: e.clientY };
            focusStage();
          }}
          onPointerUp={(e) => {
            const s = swipeRef.current;
            swipeRef.current = null;
            if (!s) return;
            const dx = e.clientX - s.x,
              dy = e.clientY - s.y;
            if (Math.max(Math.abs(dx), Math.abs(dy)) < 24) {
              action();
              return;
            }
            turn(
              Math.abs(dx) > Math.abs(dy)
                ? dx > 0
                  ? RIGHT
                  : LEFT
                : dy > 0
                  ? DOWN
                  : UP,
            );
          }}
        />
      </div>
      <div className="arcade-scoreboard cols-2" aria-live="polite">
        <div>
          <span>SCORE</span>
          <strong>{String(score).padStart(3, "0")}</strong>
        </div>
        <div>
          <span>PERSONAL BEST</span>
          <strong>{String(best).padStart(3, "0")}</strong>
        </div>
      </div>
      <div className="arcade-controls">
        <button
          type="button"
          className="rocket-game-primary"
          onClick={() => {
            action();
            focusStage();
          }}
        >
          {phase === "over" ? (
            <RotateCcw size={16} />
          ) : phase === "playing" ? (
            <Pause size={16} />
          ) : (
            <Play size={16} />
          )}{" "}
          {phase === "over"
            ? "Play Again"
            : phase === "ready"
              ? "Start Game"
              : phase === "paused"
                ? "Resume"
                : "Pause"}
        </button>
      </div>
      <div className="arcade-dpad" aria-label="On-screen controls">
        <span />
        {dpad(UP, "Up", <ArrowUp size={20} />)}
        <span />
        {dpad(LEFT, "Left", <ArrowLeft size={20} />)}
        {dpad(DOWN, "Down", <ArrowDown size={20} />)}
        {dpad(RIGHT, "Right", <ArrowRight size={20} />)}
      </div>
      <p className="rocket-game-hint">
        <strong>HOW TO PLAY:</strong> Steer with <kbd>←</kbd> <kbd>↑</kbd>{" "}
        <kbd>↓</kbd> <kbd>→</kbd> or <kbd>W</kbd> <kbd>A</kbd> <kbd>S</kbd>{" "}
        <kbd>D</kbd>, or swipe on the board. Eat the gold food to grow. Hitting
        a wall or your own tail ends the run. <kbd>SPACE</kbd> starts,{" "}
        <kbd>P</kbd> pauses.
      </p>
    </div>
  );
}
