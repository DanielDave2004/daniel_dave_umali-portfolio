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
  ChevronsDown,
  Pause,
  Play,
  RotateCcw,
  RotateCw,
} from "lucide-react";

const COLS = 10;
const ROWS = 20;
const CELL = 24;
const PREVIEW = 20;
const BEST_KEY = "portfolio-tetris-best";

type Phase = "ready" | "playing" | "paused" | "over";
type Matrix = number[][];
type Piece = { kind: number; m: Matrix; x: number; y: number };
type Game = {
  phase: Phase;
  board: Matrix;
  piece: Piece;
  next: number;
  bag: number[];
  score: number;
  lines: number;
  best: number;
  acc: number;
};

// Index 1..7 into COLORS. SHAPES[i - 1] is the spawn orientation.
const SHAPES: Matrix[] = [
  [
    [0, 0, 0, 0],
    [1, 1, 1, 1],
    [0, 0, 0, 0],
    [0, 0, 0, 0],
  ], // I
  [
    [1, 1],
    [1, 1],
  ], // O
  [
    [0, 1, 0],
    [1, 1, 1],
    [0, 0, 0],
  ], // T
  [
    [0, 1, 1],
    [1, 1, 0],
    [0, 0, 0],
  ], // S
  [
    [1, 1, 0],
    [0, 1, 1],
    [0, 0, 0],
  ], // Z
  [
    [1, 0, 0],
    [1, 1, 1],
    [0, 0, 0],
  ], // J
  [
    [0, 0, 1],
    [1, 1, 1],
    [0, 0, 0],
  ], // L
];
const COLORS = [
  "",
  "#4fd1e8",
  "#f4d35e",
  "#b583e8",
  "#7bd17a",
  "#ee6c6c",
  "#5b8def",
  "#f2a14b",
];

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
function emptyBoard(): Matrix {
  return Array.from({ length: ROWS }, () => Array<number>(COLS).fill(0));
}
function rotate(m: Matrix): Matrix {
  const n = m.length;
  return m.map((_, r) => m.map((__, c) => m[n - 1 - c][r]));
}
function collides(board: Matrix, m: Matrix, x: number, y: number) {
  for (let r = 0; r < m.length; r++) {
    for (let c = 0; c < m[r].length; c++) {
      if (!m[r][c]) continue;
      const bx = x + c,
        by = y + r;
      if (bx < 0 || bx >= COLS || by >= ROWS) return true;
      if (by >= 0 && board[by][bx]) return true;
    }
  }
  return false;
}
function refill(bag: number[]) {
  if (bag.length) return;
  const fresh = [1, 2, 3, 4, 5, 6, 7];
  for (let i = fresh.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [fresh[i], fresh[j]] = [fresh[j], fresh[i]];
  }
  bag.push(...fresh);
}
function takeFromBag(bag: number[]) {
  refill(bag);
  return bag.pop() as number;
}
function spawn(kind: number): Piece {
  const m = SHAPES[kind - 1].map((row) => [...row]);
  return { kind, m, x: Math.floor((COLS - m.length) / 2), y: 0 };
}
function newGame(best: number, phase: Phase): Game {
  const bag: number[] = [];
  const first = takeFromBag(bag);
  return {
    phase,
    board: emptyBoard(),
    piece: spawn(first),
    next: takeFromBag(bag),
    bag,
    score: 0,
    lines: 0,
    best,
    acc: 0,
  };
}
function level(g: Game) {
  return Math.floor(g.lines / 10);
}
function dropInterval(g: Game) {
  return Math.max(70, 800 * Math.pow(0.82, level(g)));
}
function ghostY(g: Game) {
  let y = g.piece.y;
  while (!collides(g.board, g.piece.m, g.piece.x, y + 1)) y++;
  return y;
}

function drawCell(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  size: number,
  color: string,
  alpha = 1,
) {
  ctx.globalAlpha = alpha;
  ctx.fillStyle = color;
  ctx.fillRect(x, y, size, size);
  ctx.fillStyle = "rgba(255,255,255,.28)";
  ctx.fillRect(x, y, size, 3);
  ctx.fillRect(x, y, 3, size);
  ctx.fillStyle = "rgba(0,0,0,.28)";
  ctx.fillRect(x, y + size - 3, size, 3);
  ctx.fillRect(x + size - 3, y, 3, size);
  ctx.globalAlpha = 1;
}

function drawBoard(ctx: CanvasRenderingContext2D, g: Game) {
  const w = COLS * CELL,
    h = ROWS * CELL;
  ctx.fillStyle = "#111a25";
  ctx.fillRect(0, 0, w, h);
  ctx.strokeStyle = "rgba(255,255,255,.045)";
  ctx.lineWidth = 1;
  ctx.beginPath();
  for (let x = 1; x < COLS; x++) {
    ctx.moveTo(x * CELL + 0.5, 0);
    ctx.lineTo(x * CELL + 0.5, h);
  }
  for (let y = 1; y < ROWS; y++) {
    ctx.moveTo(0, y * CELL + 0.5);
    ctx.lineTo(w, y * CELL + 0.5);
  }
  ctx.stroke();
  for (let r = 0; r < ROWS; r++)
    for (let c = 0; c < COLS; c++)
      if (g.board[r][c])
        drawCell(ctx, c * CELL, r * CELL, CELL, COLORS[g.board[r][c]]);
  if (g.phase !== "over") {
    const gy = ghostY(g);
    g.piece.m.forEach((row, r) =>
      row.forEach((v, c) => {
        if (v)
          drawCell(
            ctx,
            (g.piece.x + c) * CELL,
            (gy + r) * CELL,
            CELL,
            COLORS[g.piece.kind],
            0.2,
          );
      }),
    );
    g.piece.m.forEach((row, r) =>
      row.forEach((v, c) => {
        if (v && g.piece.y + r >= 0)
          drawCell(
            ctx,
            (g.piece.x + c) * CELL,
            (g.piece.y + r) * CELL,
            CELL,
            COLORS[g.piece.kind],
          );
      }),
    );
  }
  if (g.phase !== "playing") {
    ctx.fillStyle = "rgba(10,15,22,.68)";
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = "#fff";
    ctx.textAlign = "center";
    ctx.font = "700 22px ui-monospace, Consolas, monospace";
    ctx.fillText(
      g.phase === "ready"
        ? "TETRIS"
        : g.phase === "paused"
          ? "PAUSED"
          : "GAME OVER",
      w / 2,
      h / 2 - 6,
    );
    ctx.font = "600 11px ui-monospace, Consolas, monospace";
    ctx.fillStyle = "#c9d2da";
    ctx.fillText(
      g.phase === "ready"
        ? "Press SPACE to start"
        : g.phase === "paused"
          ? "Press P to resume"
          : "Press SPACE to retry",
      w / 2,
      h / 2 + 18,
    );
  }
}

function drawNext(ctx: CanvasRenderingContext2D, kind: number) {
  const size = PREVIEW * 4;
  ctx.fillStyle = "#111a25";
  ctx.fillRect(0, 0, size, size);
  const m = SHAPES[kind - 1];
  const offset = (4 - m.length) / 2;
  m.forEach((row, r) =>
    row.forEach((v, c) => {
      if (v)
        drawCell(
          ctx,
          (c + offset) * PREVIEW,
          (r + offset) * PREVIEW,
          PREVIEW,
          COLORS[kind],
        );
    }),
  );
}

export function TetrisGame() {
  const boardRef = useRef<HTMLCanvasElement>(null);
  const nextRef = useRef<HTMLCanvasElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const gameRef = useRef<Game>(newGame(0, "ready"));
  const rafRef = useRef(0);
  const lastRef = useRef(0);
  const [phase, setPhase] = useState<Phase>("ready");
  const [score, setScore] = useState(0);
  const [lines, setLines] = useState(0);
  const [lvl, setLvl] = useState(1);
  const [best, setBest] = useState(0);

  const focusStage = useCallback(
    () => stageRef.current?.focus({ preventScroll: true }),
    [],
  );
  const sync = useCallback(() => {
    const g = gameRef.current;
    setScore(g.score);
    setLines(g.lines);
    setLvl(level(g) + 1);
  }, []);

  const lockPiece = useCallback(() => {
    const g = gameRef.current;
    g.piece.m.forEach((row, r) =>
      row.forEach((v, c) => {
        const y = g.piece.y + r;
        if (v && y >= 0) g.board[y][g.piece.x + c] = g.piece.kind;
      }),
    );
    const kept = g.board.filter((row) => row.some((cell) => !cell));
    const cleared = ROWS - kept.length;
    if (cleared) {
      g.score += [0, 100, 300, 500, 800][cleared] * (level(g) + 1);
      g.board = [
        ...Array.from({ length: cleared }, () => Array<number>(COLS).fill(0)),
        ...kept,
      ];
      g.lines += cleared;
    }
    g.piece = spawn(g.next);
    g.next = takeFromBag(g.bag);
    g.acc = 0;
    if (collides(g.board, g.piece.m, g.piece.x, g.piece.y)) {
      g.phase = "over";
      if (g.score > g.best) {
        g.best = g.score;
        saveBest(g.best);
        setBest(g.best);
      }
      setPhase("over");
    }
    sync();
  }, [sync]);

  const move = useCallback((dx: number) => {
    const g = gameRef.current;
    if (g.phase !== "playing") return;
    if (!collides(g.board, g.piece.m, g.piece.x + dx, g.piece.y))
      g.piece.x += dx;
  }, []);

  const softDrop = useCallback(() => {
    const g = gameRef.current;
    if (g.phase !== "playing") return;
    if (!collides(g.board, g.piece.m, g.piece.x, g.piece.y + 1)) {
      g.piece.y += 1;
      g.score += 1;
      g.acc = 0;
      sync();
    } else lockPiece();
  }, [lockPiece, sync]);

  const hardDrop = useCallback(() => {
    const g = gameRef.current;
    if (g.phase !== "playing") return;
    const target = ghostY(g);
    g.score += (target - g.piece.y) * 2;
    g.piece.y = target;
    lockPiece();
  }, [lockPiece]);

  const rotatePiece = useCallback(() => {
    const g = gameRef.current;
    if (g.phase !== "playing" || g.piece.kind === 2) return;
    const turned = rotate(g.piece.m);
    for (const kick of [0, -1, 1, -2, 2]) {
      if (!collides(g.board, turned, g.piece.x + kick, g.piece.y)) {
        g.piece.m = turned;
        g.piece.x += kick;
        return;
      }
    }
  }, []);

  const start = useCallback(() => {
    const g = gameRef.current;
    if (g.phase === "over") {
      gameRef.current = newGame(g.best, "playing");
      sync();
    } else g.phase = "playing";
    lastRef.current = 0;
    setPhase("playing");
  }, [sync]);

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
    if (gameRef.current.phase === "playing") togglePause();
    else start();
  }, [start, togglePause]);

  useEffect(() => {
    gameRef.current.best = readBest();
    setBest(gameRef.current.best);
    const bctx = boardRef.current?.getContext("2d");
    const nctx = nextRef.current?.getContext("2d");
    if (!bctx || !nctx) return;
    let lastPaint = -Infinity;
    const tick = (time: number) => {
      const g = gameRef.current;
      const dt = lastRef.current ? Math.min(100, time - lastRef.current) : 0;
      lastRef.current = time;
      if (g.phase === "playing") {
        g.acc += dt;
        if (g.acc >= dropInterval(g)) {
          g.acc = 0;
          if (!collides(g.board, g.piece.m, g.piece.x, g.piece.y + 1))
            g.piece.y += 1;
          else lockPiece();
        }
      }
      if (time - lastPaint >= 32) {
        lastPaint = time;
        drawBoard(bctx, gameRef.current);
        drawNext(nctx, gameRef.current.next);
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
  }, [lockPiece]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const target = event.target;
      if (
        target instanceof HTMLElement &&
        (target.isContentEditable ||
          ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName))
      )
        return;
      switch (event.code) {
        case "ArrowLeft":
        case "KeyA":
          event.preventDefault();
          move(-1);
          break;
        case "ArrowRight":
        case "KeyD":
          event.preventDefault();
          move(1);
          break;
        case "ArrowDown":
        case "KeyS":
          event.preventDefault();
          softDrop();
          break;
        case "ArrowUp":
        case "KeyW":
        case "KeyX":
          event.preventDefault();
          if (!event.repeat) rotatePiece();
          break;
        case "Space":
          event.preventDefault();
          if (!event.repeat) {
            if (gameRef.current.phase === "playing") hardDrop();
            else start();
          }
          break;
        case "KeyP":
          if (!event.repeat) togglePause();
          break;
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [move, softDrop, rotatePiece, hardDrop, start, togglePause]);

  const pad = (label: string, icon: ReactNode, fn: () => void) => (
    <button
      type="button"
      className="arcade-pad-btn"
      aria-label={label}
      onPointerDown={(e) => {
        e.preventDefault();
        fn();
      }}
    >
      {icon}
    </button>
  );

  return (
    <div className="arcade-game tetris-game">
      <div className="arcade-top">
        <div className="arcade-indicator">
          <span className="rocket-game-pixel" /> 8-BIT ARCADE{" "}
          <span className="rocket-game-separator">/</span> TETRIS
        </div>
        <span className="rocket-game-chip">
          {phase === "playing"
            ? "STACKING"
            : phase === "paused"
              ? "PAUSED"
              : phase === "over"
                ? "GAME OVER"
                : "READY"}
        </span>
      </div>
      <div className="tetris-layout">
        <div
          className="arcade-stage tetris-stage"
          ref={stageRef}
          tabIndex={-1}
          data-arcade-stage
        >
          <canvas
            ref={boardRef}
            width={COLS * CELL}
            height={ROWS * CELL}
            role="img"
            aria-label="Tetris board"
            onPointerDown={(e) => {
              e.preventDefault();
              focusStage();
              if (gameRef.current.phase !== "playing") action();
            }}
          />
        </div>
        <div className="tetris-side" aria-live="polite">
          <div className="tetris-card">
            <span>NEXT</span>
            <canvas
              ref={nextRef}
              width={PREVIEW * 4}
              height={PREVIEW * 4}
              aria-label="Next piece"
            />
          </div>
          <div className="tetris-card">
            <span>SCORE</span>
            <strong>{score}</strong>
          </div>
          <div className="tetris-card">
            <span>LINES</span>
            <strong>{lines}</strong>
          </div>
          <div className="tetris-card">
            <span>LEVEL</span>
            <strong>{lvl}</strong>
          </div>
          <div className="tetris-card">
            <span>BEST</span>
            <strong>{best}</strong>
          </div>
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
      <div
        className="arcade-dpad arcade-dpad--five"
        aria-label="On-screen controls"
      >
        {pad("Move left", <ArrowLeft size={20} />, () => move(-1))}
        {pad("Rotate", <RotateCw size={20} />, rotatePiece)}
        {pad("Move right", <ArrowRight size={20} />, () => move(1))}
        {pad("Soft drop", <ArrowDown size={20} />, softDrop)}
        {pad("Hard drop", <ChevronsDown size={20} />, hardDrop)}
      </div>
      <p className="rocket-game-hint">
        <strong>HOW TO PLAY:</strong> <kbd>←</kbd> <kbd>→</kbd> move,{" "}
        <kbd>↑</kbd> rotate, <kbd>↓</kbd> soft drop, <kbd>SPACE</kbd> hard drop,{" "}
        <kbd>P</kbd> pause. Complete rows to clear them; every 10 lines speeds
        things up.
      </p>
    </div>
  );
}
