"use client";

import { useEffect, useRef, useState } from "react";

const WIDTH = 480;
const HEIGHT = 200;
const GROUND = 166;
const PLAYER_X = 52;
const PLAYER_WIDTH = 24;
const PLAYER_HEIGHT = 38;
const GRAVITY = 1100;
const JUMP_SPEED = 440;
const BEST_KEY = "portfolio-dave-run-best";

type Phase = "ready" | "running" | "over";
type Obstacle = { x: number; width: number; height: number };
type Run = {
  phase: Phase;
  lift: number;
  velocity: number;
  distance: number;
  speed: number;
  obstacles: Obstacle[];
  nextObstacle: number;
  elapsed: number;
};

function newRun(): Run {
  return {
    phase: "ready",
    lift: 0,
    velocity: 0,
    distance: 0,
    speed: 190,
    obstacles: [],
    nextObstacle: 0.9,
    elapsed: 0,
  };
}

function drawDave(ctx: CanvasRenderingContext2D, run: Run) {
  const x = PLAYER_X;
  const y = Math.round(GROUND - PLAYER_HEIGHT - run.lift);
  const rect = (
    dx: number,
    dy: number,
    w: number,
    h: number,
    color: string,
  ) => {
    ctx.fillStyle = color;
    ctx.fillRect(x + dx, y + dy, w, h);
  };
  // A stylized Dave: dark hair, white shirt, tie and dark suit.
  rect(3, 2, 19, 15, "#d6ab8a");
  rect(2, 0, 19, 5, "#242831");
  rect(1, 4, 5, 7, "#242831");
  rect(18, 8, 2, 3, "#17191d");
  rect(4, 17, 17, 12, "#536073");
  rect(10, 17, 6, 10, "#f1f1ed");
  rect(12, 18, 2, 8, "#242831");
  const stride =
    run.phase === "running" &&
    run.lift === 0 &&
    Math.floor(run.elapsed * 12) % 2 === 0;
  rect(3, 19, 4, 10, "#384455");
  rect(20, stride ? 17 : 21, 4, 9, "#384455");
  rect(5, 29, 6, stride ? 5 : 8, "#536073");
  rect(15, 29, 6, stride ? 8 : 5, "#536073");
  rect(3, stride ? 33 : 36, 9, 2, "#aeb6be");
  rect(15, stride ? 36 : 33, 9, 2, "#aeb6be");
}

function draw(ctx: CanvasRenderingContext2D, run: Run) {
  ctx.fillStyle = "#111a25";
  ctx.fillRect(0, 0, WIDTH, HEIGHT);
  ctx.fillStyle = "#263646";
  for (let i = 0; i < 5; i++) {
    const x = ((((i * 119 - run.distance * 0.15) % 595) + 595) % 595) - 50;
    ctx.fillRect(Math.round(x), 32 + (i % 3) * 15, 38, 3);
  }
  ctx.fillStyle = "#89959f";
  ctx.fillRect(0, GROUND, WIDTH, 2);
  ctx.fillStyle = "#536073";
  for (let i = 0; i < 18; i++) {
    const x = (((i * 29 - run.distance) % 522) + 522) % 522;
    ctx.fillRect(Math.round(x), 178 + (i % 2) * 7, 12, 2);
  }
  for (const obstacle of run.obstacles) {
    const x = Math.round(obstacle.x);
    const y = GROUND - obstacle.height;
    ctx.fillStyle = "#79c866";
    ctx.fillRect(x, y, obstacle.width, obstacle.height);
    ctx.fillStyle = "#b4de9e";
    ctx.fillRect(x + 3, y + 3, 3, obstacle.height - 3);
  }
  drawDave(ctx, run);
  if (run.phase !== "running") {
    ctx.fillStyle = "#111a25e8";
    ctx.fillRect(100, 50, 280, 72);
    ctx.textAlign = "center";
    ctx.fillStyle = "#f1f1ed";
    ctx.font = "bold 19px monospace";
    ctx.fillText(
      run.phase === "over" ? "GAME OVER" : "DAVE RUN",
      WIDTH / 2,
      79,
    );
    ctx.font = "12px monospace";
    ctx.fillText(
      run.phase === "over" ? "Jump to try again" : "Space / Up / Tap to start",
      WIDTH / 2,
      103,
    );
  }
}

export function DaveRun() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const runRef = useRef<Run>(newRun());
  const bestRef = useRef(0);
  const [score, setScore] = useState(0);
  const [best, setBest] = useState(0);
  const [phase, setPhase] = useState<Phase>("ready");

  function jump() {
    if (runRef.current.phase !== "running") {
      runRef.current = newRun();
      runRef.current.phase = "running";
      setScore(0);
      setPhase("running");
    }
    const run = runRef.current;
    if (run.lift === 0) run.velocity = JUMP_SPEED;
  }

  useEffect(() => {
    try {
      bestRef.current = Math.max(
        0,
        Number(localStorage.getItem(BEST_KEY)) || 0,
      );
      setBest(bestRef.current);
    } catch {
      /* The game still works without local storage. */
    }
    const ctx = canvasRef.current?.getContext("2d");
    if (!ctx) return;
    let frame = 0;
    let lastTime = 0;
    let lastScore = 0;
    let lastPhase: Phase | null = null;

    function tick(time: number) {
      const dt = lastTime ? Math.min((time - lastTime) / 1000, 0.035) : 0;
      lastTime = time;
      const run = runRef.current;
      if (document.hidden) {
        lastTime = 0;
        frame = requestAnimationFrame(tick);
        return;
      }
      if (run.phase === "running") {
        if (lastPhase !== "running") lastScore = 0;
        run.elapsed += dt;
        run.speed = Math.min(350, 190 + run.elapsed * 3);
        run.distance += run.speed * dt;
        run.velocity -= GRAVITY * dt;
        run.lift = Math.max(0, run.lift + run.velocity * dt);
        if (run.lift === 0) run.velocity = 0;
        run.nextObstacle -= dt;
        if (run.nextObstacle <= 0) {
          run.obstacles.push({
            x: WIDTH,
            width: 12 + Math.random() * 12,
            height: 18 + Math.random() * 15,
          });
          run.nextObstacle = 1.15 + Math.random() * 0.65;
        }
        for (const obstacle of run.obstacles) obstacle.x -= run.speed * dt;
        run.obstacles = run.obstacles.filter(
          (obstacle) => obstacle.x + obstacle.width > 0,
        );
        const collision = run.obstacles.some(
          (obstacle) =>
            PLAYER_X + PLAYER_WIDTH - 4 > obstacle.x &&
            PLAYER_X + 4 < obstacle.x + obstacle.width &&
            run.lift < obstacle.height - 3,
        );
        const points = Math.floor(run.distance / 10);
        if (points !== lastScore) {
          lastScore = points;
          setScore(points);
        }
        if (collision) {
          run.phase = "over";
          setPhase("over");
          if (points > bestRef.current) {
            bestRef.current = points;
            setBest(points);
            try {
              localStorage.setItem(BEST_KEY, String(points));
            } catch {
              /* Optional persistence. */
            }
          }
        }
      }
      if (run.phase === "running" || run.phase !== lastPhase) draw(ctx!, run);
      lastPhase = run.phase;
      frame = requestAnimationFrame(tick);
    }
    frame = requestAnimationFrame(tick);
    const resetTime = () => {
      lastTime = 0;
    };
    document.addEventListener("visibilitychange", resetTime);
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("visibilitychange", resetTime);
    };
  }, []);

  return (
    <div className="arcade-game dave-run">
      <div className="arcade-top">
        <span className="arcade-indicator">ENDLESS RUNNER</span>
        <span className="arcade-indicator">
          {phase === "over"
            ? "GAME OVER"
            : phase === "running"
              ? "RUNNING"
              : "READY"}
        </span>
      </div>
      <div
        className="arcade-stage dave-run-stage"
        data-arcade-stage
        tabIndex={0}
        aria-label="Dave Run game. Press Space or Up to jump."
        onKeyDown={(event) => {
          if (event.key === " " || event.key === "ArrowUp") {
            event.preventDefault();
            if (!event.repeat) jump();
          }
        }}
      >
        <canvas
          ref={canvasRef}
          width={WIDTH}
          height={HEIGHT}
          onPointerDown={(event) => {
            event.currentTarget.parentElement?.focus({ preventScroll: true });
            jump();
          }}
        />
      </div>
      <div className="arcade-scoreboard cols-2">
        <div>
          <span>SCORE</span>
          <strong>{score}</strong>
        </div>
        <div>
          <span>BEST</span>
          <strong>{best}</strong>
        </div>
      </div>
      <div className="arcade-controls">
        <button
          type="button"
          className="button button-outline"
          onClick={() => {
            jump();
            canvasRef.current?.parentElement?.focus({ preventScroll: true });
          }}
        >
          {phase === "ready"
            ? "Start Game"
            : phase === "over"
              ? "Play Again"
              : "Jump"}
        </button>
      </div>
      <p className="dave-run-hint">
        Press Space or Up, or tap the game to jump over obstacles.
      </p>
    </div>
  );
}
