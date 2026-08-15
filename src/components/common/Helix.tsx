import { useEffect, useMemo, useRef, useState } from 'react';
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from 'framer-motion';

/**
 * Signature visual: an interactive molecular discovery interface.
 *
 * Layers:
 * - Ambient breathing + continuous rotation
 * - Cursor-driven 3D tilt and subtle strand distortion
 * - A travelling discovery signal that activates base pairs
 * - Hover inspection readouts
 * - A faint secondary "ghost" helix for depth
 * - Radial pulses emitted from discovered base pairs
 */

const RUNG_COUNT = 22;
const HEIGHT = 560;
const BASE_AMPLITUDE = 130;
const GHOST_AMPLITUDE = 168;
const READOUTS = ['A-T', 'G-C', 'T-A', 'C-G'];

type Rung = {
  i: number;
  y: number;
  x1: number;
  x2: number;
  z: number;
  readout: string;
};

const clamp01 = (value: number) => Math.max(0, Math.min(1, value));

const Helix = ({ interactive = true }: { interactive?: boolean }) => {
  const containerRef = useRef<HTMLDivElement>(null);

  const [phase, setPhase] = useState(0);
  const [activeRung, setActiveRung] = useState<number | null>(null);
  const [signalRung, setSignalRung] = useState(0);
  const [pulseKey, setPulseKey] = useState(0);

  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);

  const rotateY = useSpring(
    useTransform(mx, [0, 1], [-14, 14]),
    { stiffness: 60, damping: 15 }
  );

  const rotateX = useSpring(
    useTransform(my, [0, 1], [10, -10]),
    { stiffness: 60, damping: 15 }
  );

  // Cursor proximity becomes a subtle horizontal "pull" on the molecule.
  const cursorPull = useSpring(
    useTransform(mx, [0, 1], [-10, 10]),
    { stiffness: 70, damping: 18 }
  );

  // Ambient motion: rotation + breathing without changing the visual language.
  useEffect(() => {
    let raf = 0;
    const tick = () => {
      setPhase((p) => p + 0.006);
      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  // Discovery signal travels through the molecule repeatedly.
  useEffect(() => {
    if (!interactive) return;

    const interval = window.setInterval(() => {
      setSignalRung((current) => {
        const next = (current + 1) % RUNG_COUNT;

        if (next === 0) {
          setPulseKey((key) => key + 1);
        }

        return next;
      });
    }, 145);

    return () => window.clearInterval(interval);
  }, [interactive]);

  const rungs = useMemo<Rung[]>(() => {
    const breathing = Math.sin(phase * 0.75) * 7;
    const amplitude = BASE_AMPLITUDE + breathing;

    return Array.from({ length: RUNG_COUNT }, (_, i) => {
      const t = i / (RUNG_COUNT - 1);
      const y = t * HEIGHT;

      // Cursor proximity gently bends the helix instead of only rotating it.
      const centerBias = (0.5 - t) * 8;
      const angle = t * Math.PI * 3.4 + phase;

      const x1 = Math.sin(angle) * amplitude + centerBias;
      const x2 = Math.sin(angle + Math.PI) * amplitude + centerBias;
      const z = Math.cos(angle);

      return {
        i,
        y,
        x1,
        x2,
        z,
        readout: READOUTS[i % READOUTS.length],
      };
    });
  }, [phase]);

  const ghostRungs = useMemo(() => {
    return Array.from({ length: RUNG_COUNT }, (_, i) => {
      const t = i / (RUNG_COUNT - 1);
      const y = t * HEIGHT;
      const angle = t * Math.PI * 3.4 - phase * 0.52 + Math.PI * 0.2;

      return {
        y,
        x1: Math.sin(angle) * GHOST_AMPLITUDE,
        x2: Math.sin(angle + Math.PI) * GHOST_AMPLITUDE,
        z: Math.cos(angle),
      };
    });
  }, [phase]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!interactive || !containerRef.current) return;

    const rect = containerRef.current.getBoundingClientRect();

    mx.set(clamp01((e.clientX - rect.left) / rect.width));
    my.set(clamp01((e.clientY - rect.top) / rect.height));
  };

  const resetTilt = () => {
    mx.set(0.5);
    my.set(0.5);
  };

  return (
    <motion.div
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetTilt}
      style={{ perspective: 900 }}
      className="relative w-full h-[560px] flex items-center justify-center select-none"
      role="img"
      aria-label="Interactive animated double-helix representing molecular discovery"
    >
      {/* Soft ambient rings: visually connect the molecule to the hero background. */}
      <motion.div
        key={pulseKey}
        initial={{ opacity: 0, scale: 0.72 }}
        animate={{ opacity: [0, 0.28, 0], scale: [0.72, 1.08, 1.2] }}
        transition={{ duration: 1.15, ease: 'easeOut' }}
        className="pointer-events-none absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full border border-signal/30"
      />

      <motion.div
        style={{ x: cursorPull }}
        className="pointer-events-none absolute left-1/2 top-1/2 h-[430px] w-[430px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-signal/10"
      />

      {/* Faint ghost molecule creates depth without introducing another color. */}
      <motion.svg
        viewBox={`-240 0 480 ${HEIGHT}`}
        className="pointer-events-none absolute h-full w-full max-w-[480px] overflow-visible"
        style={{ rotateX, rotateY, opacity: 0.16, scale: 1.03 }}
      >
        <path
          d={ghostRungs
            .map((r, idx) => `${idx === 0 ? 'M' : 'L'} ${r.x1} ${r.y}`)
            .join(' ')}
          fill="none"
          stroke="#00D4B2"
          strokeWidth={1.5}
        />
        <path
          d={ghostRungs
            .map((r, idx) => `${idx === 0 ? 'M' : 'L'} ${r.x2} ${r.y}`)
            .join(' ')}
          fill="none"
          stroke="#0A2540"
          strokeWidth={1.5}
        />
      </motion.svg>

      <motion.svg
        style={{ rotateX, rotateY, x: cursorPull }}
        viewBox={`-220 0 440 ${HEIGHT}`}
        className="relative z-10 h-full w-full max-w-[440px] overflow-visible"
      >
        {/* Main backbone strands. */}
        <path
          d={rungs
            .map((r, idx) => `${idx === 0 ? 'M' : 'L'} ${r.x1} ${r.y}`)
            .join(' ')}
          fill="none"
          stroke="#00D4B2"
          strokeWidth={3}
          strokeLinecap="round"
          opacity={0.85}
        />

        <path
          d={rungs
            .map((r, idx) => `${idx === 0 ? 'M' : 'L'} ${r.x2} ${r.y}`)
            .join(' ')}
          fill="none"
          stroke="#0A2540"
          strokeWidth={3}
          strokeLinecap="round"
          opacity={0.5}
        />

        {rungs.map((r) => {
          const isHovered = activeRung === r.i;
          const isSignal = signalRung === r.i;
          const signalDistance = Math.abs(signalRung - r.i);
          const nearbySignal = signalDistance <= 1 || signalDistance >= RUNG_COUNT - 1;

          return (
            <g
              key={r.i}
              className="cursor-pointer"
              onPointerEnter={() => setActiveRung(r.i)}
              onPointerLeave={() =>
                setActiveRung((current) => (current === r.i ? null : current))
              }
            >
              {/* Discovery glow behind the active travelling signal. */}
              {isSignal && (
                <circle
                  cx={(r.x1 + r.x2) / 2}
                  cy={r.y}
                  r={18}
                  fill="#00D4B2"
                  opacity={0.12}
                />
              )}

              <line
                x1={r.x1}
                y1={r.y}
                x2={r.x2}
                y2={r.y}
                stroke={isHovered || isSignal ? '#00D4B2' : '#4A5568'}
                strokeWidth={isHovered ? 2.8 : isSignal ? 2.4 : 1.4}
                opacity={
                  isHovered
                    ? 0.95
                    : isSignal
                      ? 0.9
                      : nearbySignal
                        ? 0.55
                        : 0.35 + (r.z + 1) * 0.25
                }
              />

              <circle
                cx={r.x1}
                cy={r.y}
                r={isHovered || isSignal ? 6 : 4}
                fill="#00D4B2"
                opacity={isHovered || isSignal ? 0.95 : 0.5 + (r.z + 1) * 0.25}
              />

              <circle
                cx={r.x2}
                cy={r.y}
                r={isHovered || isSignal ? 6 : 4}
                fill="#0A2540"
                opacity={isHovered || isSignal ? 0.9 : 0.4 + (r.z + 1) * 0.25}
              />

              {/* Wide invisible hit-area preserves easy interaction. */}
              <line
                x1={r.x1}
                y1={r.y}
                x2={r.x2}
                y2={r.y}
                stroke="transparent"
                strokeWidth={22}
              />

              {(isHovered || isSignal) && (
                <motion.g
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                >
                  <text
                    x={(r.x1 + r.x2) / 2}
                    y={r.y - 15}
                    textAnchor="middle"
                    className="font-mono"
                    fontSize={12}
                    fill="#0A2540"
                    fontWeight={600}
                  >
                    {r.readout}
                  </text>

                  {isHovered && (
                    <text
                      x={(r.x1 + r.x2) / 2}
                      y={r.y - 2}
                      textAnchor="middle"
                      className="font-mono"
                      fontSize={7}
                      fill="#4A5568"
                      letterSpacing="1.5"
                    >
                      BASE {String(r.i + 1).padStart(2, '0')}
                    </text>
                  )}
                </motion.g>
              )}
            </g>
          );
        })}

        {/* Travelling discovery particle on the active strand. */}
        {rungs[signalRung] && (
          <>
            <circle
              cx={rungs[signalRung].x1}
              cy={rungs[signalRung].y}
              r={11}
              fill="#00D4B2"
              opacity={0.09}
            />
            <circle
              cx={rungs[signalRung].x1}
              cy={rungs[signalRung].y}
              r={5.5}
              fill="#00D4B2"
              opacity={0.95}
            />
          </>
        )}
      </motion.svg>

      <div className="pointer-events-none absolute bottom-1 left-1/2 -translate-x-1/2 whitespace-nowrap text-[9px] font-mono uppercase tracking-[0.22em] text-slate/40">
        Molecular signal active
      </div>
    </motion.div>
  );
};

export default Helix;