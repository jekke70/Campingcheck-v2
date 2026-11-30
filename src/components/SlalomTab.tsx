import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  Caravan,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  RotateCcw,
  Trophy,
  Truck,
  Volume2,
  VolumeX,
} from 'lucide-react';
import type { TranslationBundle } from '../i18n/translations';
import type { SeasonType, VehicleType } from '../types';
import { slalomSound } from '../utils/sound';

type GamePhase = 'TITLE_MENU' | 'PLAYING' | 'PAUSED' | 'GAME_OVER';

interface ObstacleRig {
  id: number;
  x: number;
  y: number;
  w: number;
  h: number;
  kind: 'motorhome' | 'caravan';
  color: string;
  passed: boolean;
}

interface SlalomTabProps {
  t: TranslationBundle;
  season: SeasonType;
  defaultVehicle: VehicleType;
  highScore: number;
  onNewHighScore: (score: number) => void;
  onRunFinished: () => void;
  onPlayingStateChange: (isPlaying: boolean) => void;
}

const CANVAS_W = 420;
const CANVAS_H = 560;
const ROAD_LEFT = 52;
const ROAD_RIGHT = CANVAS_W - 52;
const PLAYER_Y = CANVAS_H - 135;

export const SlalomTab: React.FC<SlalomTabProps> = ({
  t,
  season,
  defaultVehicle,
  highScore,
  onNewHighScore,
  onRunFinished,
  onPlayingStateChange,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [gameState, setGameState] = useState<GamePhase>('TITLE_MENU');
  const [rigType, setRigType] = useState<VehicleType>(defaultVehicle);
  const [score, setScore] = useState(0);
  const [speedKmh, setSpeedKmh] = useState(25);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [isNewRecord, setIsNewRecord] = useState(false);

  // Mutable simulation refs for crisp 60fps loop
  const stateRef = useRef<GamePhase>('TITLE_MENU');
  const rigRef = useRef<VehicleType>(defaultVehicle);
  const highScoreRef = useRef(highScore);
  const seasonRef = useRef(season);

  const playerXRef = useRef(CANVAS_W / 2);
  const playerVxRef = useRef(0);
  const trailerXRef = useRef(CANVAS_W / 2);
  const trailerAngleRef = useRef(0);
  const steerInputRef = useRef(0); // -1 left, 0 neutral, 1 right
  const dragTargetXRef = useRef<number | null>(null);
  const roadOffsetRef = useRef(0);
  const speedRef = useRef(190);
  const scoreRef = useRef(0);
  const spawnTimerRef = useRef(0);
  const nextObsIdRef = useRef(1);
  const obstaclesRef = useRef<ObstacleRig[]>([]);
  const lastFrameRef = useRef(0);

  useEffect(() => {
    highScoreRef.current = highScore;
  }, [highScore]);

  useEffect(() => {
    seasonRef.current = season;
  }, [season]);

  useEffect(() => {
    slalomSound.setEnabled(soundEnabled);
  }, [soundEnabled]);

  useEffect(() => {
    onPlayingStateChange(gameState === 'PLAYING');
    return () => {
      onPlayingStateChange(false);
    };
  }, [gameState, onPlayingStateChange]);

  const resetSimulation = useCallback((selectedRig: VehicleType) => {
    rigRef.current = selectedRig;
    playerXRef.current = CANVAS_W / 2;
    playerVxRef.current = 0;
    trailerXRef.current = CANVAS_W / 2;
    trailerAngleRef.current = 0;
    steerInputRef.current = 0;
    dragTargetXRef.current = null;
    roadOffsetRef.current = 0;
    speedRef.current = 195;
    scoreRef.current = 0;
    spawnTimerRef.current = 0.6;
    obstaclesRef.current = [];
    setScore(0);
    setSpeedKmh(25);
    setIsNewRecord(false);
  }, []);

  const startRun = useCallback(() => {
    resetSimulation(rigType);
    stateRef.current = 'PLAYING';
    setGameState('PLAYING');
    lastFrameRef.current = performance.now();
    slalomSound.playStart();
  }, [resetSimulation, rigType]);

  const togglePause = useCallback(() => {
    if (stateRef.current === 'PLAYING') {
      stateRef.current = 'PAUSED';
      setGameState('PAUSED');
    } else if (stateRef.current === 'PAUSED') {
      stateRef.current = 'PLAYING';
      setGameState('PLAYING');
      lastFrameRef.current = performance.now();
    }
  }, []);

  // Keyboard controls (ArrowLeft / ArrowRight / A / D / Space / P)
  useEffect(() => {
    const keysDown = new Set<string>();

    const updateSteer = () => {
      const left = keysDown.has('ArrowLeft') || keysDown.has('KeyA');
      const right = keysDown.has('ArrowRight') || keysDown.has('KeyD');
      steerInputRef.current = (right ? 1 : 0) - (left ? 1 : 0);
      if (left || right) dragTargetXRef.current = null;
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement
      ) {
        return;
      }
      if (['ArrowLeft', 'ArrowRight', 'KeyA', 'KeyD'].includes(e.code)) {
        if (stateRef.current === 'PLAYING') e.preventDefault();
        keysDown.add(e.code);
        updateSteer();
      } else if (e.code === 'KeyP' || (e.code === 'Space' && stateRef.current === 'PLAYING')) {
        e.preventDefault();
        togglePause();
      }
    };

    const onKeyUp = (e: KeyboardEvent) => {
      if (keysDown.has(e.code)) {
        keysDown.delete(e.code);
        updateSteer();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
    };
  }, [togglePause]);

  // Main Canvas Animation Loop
  useEffect(() => {
    let rafId = 0;

    const drawTree = (ctx: CanvasRenderingContext2D, x: number, y: number, winter: boolean) => {
      ctx.save();
      ctx.fillStyle = winter ? '#1e3a5f' : '#14532d';
      ctx.beginPath();
      ctx.arc(x, y, 16, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = winter ? '#e2eef8' : '#166534';
      ctx.beginPath();
      ctx.arc(x - 3, y - 3, 10, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    };

    const drawMotorhome = (
      ctx: CanvasRenderingContext2D,
      cx: number,
      cy: number,
      w: number,
      h: number,
      angle: number,
      bodyColor: string,
      stripeColor: string,
      isPlayer: boolean
    ) => {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(angle);

      // Soft shadow
      ctx.fillStyle = 'rgba(0,0,0,0.22)';
      ctx.beginPath();
      ctx.roundRect(-w / 2 + 4, -h / 2 + 5, w, h, 9);
      ctx.fill();

      // Main hull
      ctx.fillStyle = bodyColor;
      ctx.strokeStyle = '#1e293b';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.roundRect(-w / 2, -h / 2, w, h, 8);
      ctx.fill();
      ctx.stroke();

      // Windshield
      ctx.fillStyle = '#334155';
      ctx.beginPath();
      ctx.roundRect(-w / 2 + 4, isPlayer ? -h / 2 + 5 : h / 2 - 15, w - 8, 10, 3);
      ctx.fill();

      // Roof skylight & accent stripe
      ctx.fillStyle = stripeColor;
      ctx.fillRect(-w / 2 + 3, -4, w - 6, 5);
      ctx.fillStyle = '#cbd5e1';
      ctx.beginPath();
      ctx.roundRect(-w / 4, -h / 5, w / 2, 12, 3);
      ctx.fill();

      // Headlights for player
      if (isPlayer) {
        ctx.fillStyle = '#fef08a';
        ctx.fillRect(-w / 2 + 4, -h / 2 - 1, 6, 3);
        ctx.fillRect(w / 2 - 10, -h / 2 - 1, 6, 3);
      }

      ctx.restore();
    };

    const drawCaravanRig = (
      ctx: CanvasRenderingContext2D,
      carX: number,
      carY: number,
      carAngle: number,
      trailerX: number,
      trailerAngle: number
    ) => {
      const carW = 30;
      const carH = 48;
      const hitchY = carY + carH / 2 + 4;
      const trailerW = 34;
      const trailerH = 66;
      const trailerY = hitchY + 12 + trailerH / 2;

      // Draw tow bar connecting car rear to trailer front
      ctx.save();
      ctx.strokeStyle = '#475569';
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.moveTo(carX, carY + carH / 2 - 2);
      ctx.lineTo(trailerX, trailerY - trailerH / 2 + 2);
      ctx.stroke();
      ctx.restore();

      // Caravan trailer body
      ctx.save();
      ctx.translate(trailerX, trailerY);
      ctx.rotate(trailerAngle);

      ctx.fillStyle = 'rgba(0,0,0,0.22)';
      ctx.beginPath();
      ctx.roundRect(-trailerW / 2 + 4, -trailerH / 2 + 5, trailerW, trailerH, 9);
      ctx.fill();

      ctx.fillStyle = '#ffffff';
      ctx.strokeStyle = '#1e293b';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.roundRect(-trailerW / 2, -trailerH / 2, trailerW, trailerH, 8);
      ctx.fill();
      ctx.stroke();

      // Caravan stripes & roof vent
      ctx.fillStyle = '#d97706';
      ctx.fillRect(-trailerW / 2 + 2, -trailerH / 2 + 12, trailerW - 4, 4);
      ctx.fillRect(-trailerW / 2 + 2, trailerH / 2 - 16, trailerW - 4, 4);
      ctx.fillStyle = '#e2e8f0';
      ctx.beginPath();
      ctx.roundRect(-8, -7, 16, 14, 3);
      ctx.fill();

      // Tail lights
      ctx.fillStyle = '#ef4444';
      ctx.fillRect(-trailerW / 2 + 4, trailerH / 2 - 2, 6, 3);
      ctx.fillRect(trailerW / 2 - 10, trailerH / 2 - 2, 6, 3);
      ctx.restore();

      // Tow car
      drawMotorhome(ctx, carX, carY, carW, carH, carAngle, '#155e3d', '#86efac', true);
    };

    const drawScene = (ctx: CanvasRenderingContext2D) => {
      const winter = seasonRef.current === 'winter';

      // Verge grass / winter pine snow
      ctx.fillStyle = winter ? '#294350' : '#2D6A4F';
      ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);

      // Asphalt camp lane
      ctx.fillStyle = winter ? '#475569' : '#374151';
      ctx.fillRect(ROAD_LEFT, 0, ROAD_RIGHT - ROAD_LEFT, CANVAS_H);

      // Subtle snowy tire tracks or road shoulders
      ctx.fillStyle = winter ? '#cbd5e1' : '#d1d5db';
      ctx.fillRect(ROAD_LEFT, 0, 4, CANVAS_H);
      ctx.fillRect(ROAD_RIGHT - 4, 0, 4, CANVAS_H);

      // Scrolling dashed lane lines
      ctx.save();
      ctx.strokeStyle = winter ? 'rgba(241,245,249,0.55)' : 'rgba(255,255,255,0.45)';
      ctx.lineWidth = 2.5;
      ctx.setLineDash([22, 26]);
      ctx.lineDashOffset = -roadOffsetRef.current;
      const laneW = (ROAD_RIGHT - ROAD_LEFT) / 3;
      for (let i = 1; i <= 2; i++) {
        ctx.beginPath();
        ctx.moveTo(ROAD_LEFT + laneW * i, 0);
        ctx.lineTo(ROAD_LEFT + laneW * i, CANVAS_H);
        ctx.stroke();
      }
      ctx.restore();

      // Trees along both sides
      const treeSpacing = 88;
      const offsetMod = roadOffsetRef.current % treeSpacing;
      for (let y = -treeSpacing + offsetMod; y < CANVAS_H + treeSpacing; y += treeSpacing) {
        drawTree(ctx, 24, y, winter);
        drawTree(ctx, CANVAS_W - 24, y + 40, winter);
      }

      // Parked obstacles
      for (const obs of obstaclesRef.current) {
        drawMotorhome(
          ctx,
          obs.x,
          obs.y,
          obs.w,
          obs.h,
          0,
          obs.color,
          obs.kind === 'caravan' ? '#2563eb' : '#d97706',
          false
        );
      }

      // Player vehicle
      const steerAngle = Math.max(-0.22, Math.min(0.22, playerVxRef.current * 0.00075));
      if (rigRef.current === 'motorhome') {
        drawMotorhome(
          ctx,
          playerXRef.current,
          PLAYER_Y,
          36,
          72,
          steerAngle,
          '#ffffff',
          '#155e3d',
          true
        );
      } else {
        drawCaravanRig(
          ctx,
          playerXRef.current,
          PLAYER_Y - 12,
          steerAngle,
          trailerXRef.current,
          trailerAngleRef.current
        );
      }
    };

    const tick = (now: number) => {
      const canvas = canvasRef.current;
      if (canvas) {
        const ctx = canvas.getContext('2d');
        if (ctx) {
          if (stateRef.current === 'PLAYING') {
            const dt = Math.min(0.05, Math.max(0.001, (now - lastFrameRef.current) / 1000));
            lastFrameRef.current = now;

            // Speed ramps gently with score
            const targetSpeed = Math.min(390, 195 + scoreRef.current * 5.2);
            speedRef.current += (targetSpeed - speedRef.current) * dt * 2;
            roadOffsetRef.current += speedRef.current * dt;

            // Player horizontal control
            const isCaravan = rigRef.current === 'caravan';
            const maxLatSpeed = isCaravan ? 235 : 300;
            let desiredVx = steerInputRef.current * maxLatSpeed;

            if (dragTargetXRef.current !== null) {
              const diff = dragTargetXRef.current - playerXRef.current;
              desiredVx = Math.max(-maxLatSpeed, Math.min(maxLatSpeed, diff * 7.5));
            }

            const responsiveness = isCaravan ? 9.5 : 14;
            playerVxRef.current += (desiredVx - playerVxRef.current) * Math.min(1, dt * responsiveness);
            playerXRef.current += playerVxRef.current * dt;

            const halfW = isCaravan ? 20 : 21;
            const minX = ROAD_LEFT + halfW + 4;
            const maxX = ROAD_RIGHT - halfW - 4;
            if (playerXRef.current < minX) {
              playerXRef.current = minX;
              playerVxRef.current = 0;
            } else if (playerXRef.current > maxX) {
              playerXRef.current = maxX;
              playerVxRef.current = 0;
            }

            // Articulated trailer follow physics for Caravan
            if (isCaravan) {
              const followRate = 4.6;
              const prevTrailerX = trailerXRef.current;
              trailerXRef.current +=
                (playerXRef.current - trailerXRef.current) * Math.min(1, dt * followRate);
              // Slight outward pendulum inertia when turning sharply
              trailerXRef.current -= playerVxRef.current * dt * 0.14;
              trailerXRef.current = Math.max(minX, Math.min(maxX, trailerXRef.current));
              const dx = playerXRef.current - trailerXRef.current;
              const lateralVel = (trailerXRef.current - prevTrailerX) / dt;
              trailerAngleRef.current = Math.max(
                -0.36,
                Math.min(0.36, Math.atan2(dx, 68) - lateralVel * 0.00035)
              );
            } else {
              trailerXRef.current = playerXRef.current;
              trailerAngleRef.current = 0;
            }

            // Spawn parked obstacles
            spawnTimerRef.current -= dt;
            if (spawnTimerRef.current <= 0) {
              const kind: 'motorhome' | 'caravan' =
                Math.random() > 0.45 ? 'motorhome' : 'caravan';
              const w = kind === 'motorhome' ? 38 : 36;
              const h = kind === 'motorhome' ? 76 : 68;
              const palette = ['#f8fafc', '#e2e8f0', '#fef3c7', '#e0f2fe', '#dcfce7'];
              const color = palette[Math.floor(Math.random() * palette.length)];

              // Choose a lane position that leaves a fair passable slalom gap
              const lanes = 3;
              const laneWidth = (ROAD_RIGHT - ROAD_LEFT) / lanes;
              const laneIdx = Math.floor(Math.random() * lanes);
              const jitter = (Math.random() - 0.5) * 24;
              const obsX = Math.max(
                ROAD_LEFT + w / 2 + 8,
                Math.min(ROAD_RIGHT - w / 2 - 8, ROAD_LEFT + laneWidth * (laneIdx + 0.5) + jitter)
              );

              obstaclesRef.current.push({
                id: nextObsIdRef.current++,
                x: obsX,
                y: -h,
                w,
                h,
                kind,
                color,
                passed: false,
              });

              const baseGapSec = isCaravan ? 1.25 : 1.08;
              spawnTimerRef.current = Math.max(
                0.56,
                baseGapSec - scoreRef.current * 0.012 + Math.random() * 0.25
              );
            }

            // Advance obstacles & check score / collision
            let crashed = false;
            const playerBoxes = isCaravan
              ? [
                  { x: playerXRef.current, y: PLAYER_Y - 12, w: 26, h: 42 },
                  { x: trailerXRef.current, y: PLAYER_Y + 60, w: 30, h: 60 },
                ]
              : [{ x: playerXRef.current, y: PLAYER_Y, w: 32, h: 66 }];

            for (const obs of obstaclesRef.current) {
              obs.y += speedRef.current * dt;

              // Check passed
              if (!obs.passed && obs.y - obs.h / 2 > PLAYER_Y + (isCaravan ? 88 : 34)) {
                obs.passed = true;
                scoreRef.current += 1;
                setScore(scoreRef.current);
                setSpeedKmh(Math.round(speedRef.current * 0.14));
                slalomSound.playPass();
              }

              // AABB collision check with forgiving hitbox padding
              for (const box of playerBoxes) {
                const overlapX = Math.abs(box.x - obs.x) < (box.w + obs.w - 8) / 2;
                const overlapY = Math.abs(box.y - obs.y) < (box.h + obs.h - 10) / 2;
                if (overlapX && overlapY) {
                  crashed = true;
                  break;
                }
              }
              if (crashed) break;
            }

            obstaclesRef.current = obstaclesRef.current.filter(
              (o) => o.y < CANVAS_H + 120
            );

            if (crashed) {
              stateRef.current = 'GAME_OVER';
              setGameState('GAME_OVER');
              if (scoreRef.current > highScoreRef.current) {
                setIsNewRecord(true);
                onNewHighScore(scoreRef.current);
                slalomSound.playNewRecord();
              } else {
                slalomSound.playCrash();
              }
              onRunFinished();
            }
          }

          drawScene(ctx);
        }
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [onNewHighScore, onRunFinished]);

  const handleCanvasPointer = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (stateRef.current !== 'PLAYING') return;
    const rect = e.currentTarget.getBoundingClientRect();
    const scaleX = CANVAS_W / rect.width;
    const x = (e.clientX - rect.left) * scaleX;
    dragTargetXRef.current = x;
  };

  const stopSteerButton = () => {
    steerInputRef.current = 0;
  };

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div className="space-y-1">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#F8F5F0]">
            {t.slalom.title}
          </h2>
          <p className="text-sm text-[#B7C4BE]">{t.slalom.subtitle}</p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setSoundEnabled((v) => !v)}
            className="min-h-[40px] px-3 py-1.5 rounded-xl border border-[#D4A373]/25 bg-[#1A312A] hover:border-[#E09F3E]/60 text-xs font-semibold text-[#F8F5F0] inline-flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            {soundEnabled ? <Volume2 className="w-4 h-4 text-[#E09F3E]" /> : <VolumeX className="w-4 h-4 text-[#8FA39B]" />}
            <span>{soundEnabled ? t.slalom.soundOn : t.slalom.soundOff}</span>
          </button>

          {(gameState === 'PLAYING' || gameState === 'PAUSED') && (
            <button
              type="button"
              onClick={togglePause}
              className="min-h-[40px] px-3 py-1.5 rounded-xl border border-[#D4A373]/25 bg-[#1A312A] hover:border-[#E09F3E]/60 text-xs font-semibold text-[#F8F5F0] inline-flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              {gameState === 'PAUSED' ? (
                <>
                  <Play className="w-4 h-4 text-[#E09F3E]" />
                  <span>{t.slalom.resume}</span>
                </>
              ) : (
                <>
                  <Pause className="w-4 h-4 text-[#E09F3E]" />
                  <span>{t.slalom.pause}</span>
                </>
              )}
            </button>
          )}
        </div>
      </div>

      {/* Main Game Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left/Top: Game Arena */}
        <div className="lg:col-span-7 flex flex-col items-center space-y-3">
          {/* Tidy Unobtrusive HUD */}
          <div className="w-full max-w-[420px] grid grid-cols-3 gap-2 rounded-2xl border border-[#D4A373]/25 bg-[#1A312A] px-4 py-3">
            <div>
              <span className="block text-[11px] text-[#8FA39B]">{t.slalom.score}</span>
              <span className="font-mono-num text-xl font-bold text-[#F8F5F0]">
                {score}
              </span>
            </div>
            <div className="text-center border-x border-[#D4A373]/25">
              <span className="block text-[11px] text-[#8FA39B]">{t.slalom.best}</span>
              <span className="font-mono-num text-xl font-bold text-[#E09F3E]">
                {Math.max(highScore, score)}
              </span>
            </div>
            <div className="text-right">
              <span className="block text-[11px] text-[#8FA39B]">{t.slalom.speed}</span>
              <span className="font-mono-num text-xl font-bold text-[#F8F5F0]">
                {speedKmh} <span className="text-xs font-normal text-[#8FA39B]">km/h</span>
              </span>
            </div>
          </div>

          {/* Canvas Container */}
          <div className="relative w-full max-w-[420px] rounded-2xl overflow-hidden border border-[#D4A373]/25 shadow-lg select-none touch-none bg-[#0F1E19]">
            <canvas
              ref={canvasRef}
              width={CANVAS_W}
              height={CANVAS_H}
              onPointerDown={(e) => {
                e.currentTarget.setPointerCapture(e.pointerId);
                handleCanvasPointer(e);
              }}
              onPointerMove={(e) => {
                if (e.buttons > 0 || e.pointerType === 'touch') {
                  handleCanvasPointer(e);
                }
              }}
              onPointerUp={() => {
                dragTargetXRef.current = null;
              }}
              onPointerCancel={() => {
                dragTargetXRef.current = null;
              }}
              className="w-full h-auto block cursor-grab active:cursor-grabbing"
            />

            {/* Title Menu Overlay */}
            {gameState === 'TITLE_MENU' && (
              <div className="absolute inset-0 bg-[#0F1E19]/75 backdrop-blur-[2px] flex items-center justify-center p-5">
                <div className="w-full max-w-xs rounded-2xl border border-[#D4A373]/25 bg-[#1A312A] text-[#F8F5F0] p-5 shadow-2xl space-y-4 text-center">
                  <h3 className="font-display text-xl font-bold">{t.slalom.title}</h3>
                  <p className="text-xs text-[#B7C4BE] leading-relaxed">
                    {t.slalom.controlsHint}
                  </p>
                  <button
                    type="button"
                    onClick={startRun}
                    className="w-full min-h-[48px] px-4 py-3 rounded-xl bg-[#E09F3E] hover:bg-[#D4A373] text-[#0F1E19] font-bold text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer"
                  >
                    <Play className="w-4 h-4" />
                    <span>{t.slalom.startGame}</span>
                  </button>
                </div>
              </div>
            )}

            {/* Paused Overlay */}
            {gameState === 'PAUSED' && (
              <div className="absolute inset-0 bg-[#0F1E19]/70 backdrop-blur-[2px] flex items-center justify-center p-5">
                <div className="w-full max-w-xs rounded-2xl border border-[#D4A373]/25 bg-[#1A312A] text-[#F8F5F0] p-5 shadow-2xl space-y-4 text-center">
                  <h3 className="font-display text-xl font-bold">{t.slalom.pausedTitle}</h3>
                  <button
                    type="button"
                    onClick={togglePause}
                    className="w-full min-h-[48px] px-4 py-3 rounded-xl bg-[#E09F3E] hover:bg-[#D4A373] text-[#0F1E19] font-bold text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer"
                  >
                    <Play className="w-4 h-4" />
                    <span>{t.slalom.resume}</span>
                  </button>
                </div>
              </div>
            )}

            {/* Game Over Overlay */}
            {gameState === 'GAME_OVER' && (
              <div className="absolute inset-0 bg-[#0F1E19]/80 backdrop-blur-[2px] flex items-center justify-center p-5">
                <div className="w-full max-w-xs rounded-2xl border border-[#D4A373]/25 bg-[#1A312A] text-[#F8F5F0] p-5 shadow-2xl space-y-4 text-center">
                  {isNewRecord && (
                    <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#E09F3E]">
                      <Trophy className="w-4 h-4" />
                      <span>{t.slalom.newRecord}</span>
                    </div>
                  )}
                  <h3 className="font-display text-xl font-bold leading-snug">
                    {t.slalom.gameOverTitle}
                  </h3>
                  <p className="font-mono-num text-3xl font-bold text-[#E09F3E]">
                    {score}{' '}
                    <span className="text-xs font-sans font-medium text-[#B7C4BE]">
                      {t.slalom.passedRigs}
                    </span>
                  </p>
                  <button
                    type="button"
                    onClick={startRun}
                    className="w-full min-h-[48px] px-4 py-3 rounded-xl bg-[#E09F3E] hover:bg-[#D4A373] text-[#0F1E19] font-bold text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>{t.slalom.playAgain}</span>
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Large Touch-Friendly On-Screen Steering Buttons */}
          <div className="w-full max-w-[420px] grid grid-cols-2 gap-3">
            <button
              type="button"
              onPointerDown={() => {
                dragTargetXRef.current = null;
                steerInputRef.current = -1;
              }}
              onPointerUp={stopSteerButton}
              onPointerLeave={stopSteerButton}
              onPointerCancel={stopSteerButton}
              className="min-h-[54px] rounded-2xl border border-[#D4A373]/25 bg-[#1A312A] active:bg-[#2D6A4F]/50 text-[#F8F5F0] font-semibold text-sm flex items-center justify-center gap-2 select-none touch-none transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5 text-[#E09F3E]" />
              <span>{t.slalom.steerLeft}</span>
            </button>
            <button
              type="button"
              onPointerDown={() => {
                dragTargetXRef.current = null;
                steerInputRef.current = 1;
              }}
              onPointerUp={stopSteerButton}
              onPointerLeave={stopSteerButton}
              onPointerCancel={stopSteerButton}
              className="min-h-[54px] rounded-2xl border border-[#D4A373]/25 bg-[#1A312A] active:bg-[#2D6A4F]/50 text-[#F8F5F0] font-semibold text-sm flex items-center justify-center gap-2 select-none touch-none transition-colors cursor-pointer"
            >
              <span>{t.slalom.steerRight}</span>
              <ChevronRight className="w-5 h-5 text-[#E09F3E]" />
            </button>
          </div>
        </div>

        {/* Right Column: Rig Selector & Controls Info */}
        <div className="lg:col-span-5 space-y-4">
          <section className="rounded-2xl border border-[#D4A373]/25 bg-[#1A312A] p-5 space-y-3.5">
            <h3 className="font-display text-base font-bold text-[#F8F5F0]">
              {t.slalom.selectVehicle}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5">
              <button
                type="button"
                onClick={() => {
                  setRigType('motorhome');
                  rigRef.current = 'motorhome';
                  if (gameState !== 'PLAYING') resetSimulation('motorhome');
                }}
                className={`p-4 rounded-2xl border text-left transition-all flex items-start gap-3 cursor-pointer ${
                  rigType === 'motorhome'
                    ? 'border-[#E09F3E] bg-[#2D6A4F]/30'
                    : 'border-[#D4A373]/25 bg-[#0F1E19] hover:border-[#D4A373]/50'
                }`}
              >
                <Truck className="w-5 h-5 mt-0.5 text-[#E09F3E] shrink-0" />
                <div>
                  <span className="block text-sm font-semibold text-[#F8F5F0]">
                    {t.slalom.motorhomeTitle}
                  </span>
                  <span className="block text-xs text-[#B7C4BE] mt-0.5">
                    {t.slalom.motorhomeDesc}
                  </span>
                </div>
              </button>

              <button
                type="button"
                onClick={() => {
                  setRigType('caravan');
                  rigRef.current = 'caravan';
                  if (gameState !== 'PLAYING') resetSimulation('caravan');
                }}
                className={`p-4 rounded-2xl border text-left transition-all flex items-start gap-3 cursor-pointer ${
                  rigType === 'caravan'
                    ? 'border-[#E09F3E] bg-[#2D6A4F]/30'
                    : 'border-[#D4A373]/25 bg-[#0F1E19] hover:border-[#D4A373]/50'
                }`}
              >
                <Caravan className="w-5 h-5 mt-0.5 text-[#E09F3E] shrink-0" />
                <div>
                  <span className="block text-sm font-semibold text-[#F8F5F0]">
                    {t.slalom.caravanTitle}
                  </span>
                  <span className="block text-xs text-[#B7C4BE] mt-0.5">
                    {t.slalom.caravanDesc}
                  </span>
                </div>
              </button>
            </div>
          </section>

          <section className="rounded-2xl border border-[#D4A373]/25 bg-[#1A312A] p-5 space-y-2">
            <p className="text-xs text-[#B7C4BE] leading-relaxed">
              {t.slalom.controlsHint}
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};
