import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

/**
 * Signature visual: an interactive double-helix built from SVG primitives.
 * - Continuously rotates on its own (ambient motion)
 * - Tilts toward the cursor within the hero viewport (direct interaction)
 * - Base-pair rungs light up on hover, revealing a data readout —
 *   a nod to how the platform "reads" molecular structure.
 */

const RUNG_COUNT = 22;
const HEIGHT = 560;
const AMPLITUDE = 130;

const READOUTS = ['A-T', 'G-C', 'T-A', 'C-G'];

const Helix = ({ interactive = true }: { interactive?: boolean }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState(0);
  const [activeRung, setActiveRung] = useState<number | null>(null);

  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const rotateY = useSpring(useTransform(mx, [0, 1], [-14, 14]), { stiffness: 60, damping: 15 });
  const rotateX = useSpring(useTransform(my, [0, 1], [10, -10]), { stiffness: 60, damping: 15 });

  useEffect(() => {
    let raf: number;
    const tick = () => {
      setPhase((p) => p + 0.006);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!interactive || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    mx.set((e.clientX - rect.left) / rect.width);
    my.set((e.clientY - rect.top) / rect.height);
  };

  const resetTilt = () => {
    mx.set(0.5);
    my.set(0.5);
  };

  const rungs = Array.from({ length: RUNG_COUNT }, (_, i) => {
    const t = i / (RUNG_COUNT - 1);
    const y = t * HEIGHT;
    const angle = t * Math.PI * 3.4 + phase;
    const x1 = Math.sin(angle) * AMPLITUDE;
    const x2 = Math.sin(angle + Math.PI) * AMPLITUDE;
    const z = Math.cos(angle); // -1..1, used for depth (opacity/scale)
    return { i, y, x1, x2, z, readout: READOUTS[i % READOUTS.length] };
  });

  return (
    <motion.div
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetTilt}
      style={{ perspective: 900 }}
      className="relative w-full h-[560px] flex items-center justify-center select-none"
      role="img"
      aria-label="Interactive animated double-helix, representing Aetheris's molecular discovery platform"
    >
      <motion.svg
        style={{ rotateX, rotateY }}
        viewBox={`-220 0 440 ${HEIGHT}`}
        className="w-full h-full max-w-[440px] overflow-visible"
      >
        {/* Backbone strands */}
        <path
          d={rungs.map((r, idx) => `${idx === 0 ? 'M' : 'L'} ${r.x1} ${r.y}`).join(' ')}
          fill="none"
          stroke="#00D4B2"
          strokeWidth={3}
          strokeLinecap="round"
          opacity={0.85}
        />
        <path
          d={rungs.map((r, idx) => `${idx === 0 ? 'M' : 'L'} ${r.x2} ${r.y}`).join(' ')}
          fill="none"
          stroke="#0A2540"
          strokeWidth={3}
          strokeLinecap="round"
          opacity={0.5}
        />

        {rungs.map((r) => (
          <g
            key={r.i}
            className="cursor-pointer"
            onPointerEnter={() => setActiveRung(r.i)}
            onPointerLeave={() => setActiveRung((cur) => (cur === r.i ? null : cur))}
          >
            {/* Rung connecting the two strands */}
            <line
              x1={r.x1}
              y1={r.y}
              x2={r.x2}
              y2={r.y}
              stroke={activeRung === r.i ? '#00D4B2' : '#4A5568'}
              strokeWidth={activeRung === r.i ? 2.5 : 1.4}
              opacity={0.35 + (r.z + 1) * 0.25}
            />
            {/* Node markers */}
            <circle cx={r.x1} cy={r.y} r={activeRung === r.i ? 6 : 4} fill="#00D4B2" opacity={0.5 + (r.z + 1) * 0.25} />
            <circle cx={r.x2} cy={r.y} r={activeRung === r.i ? 6 : 4} fill="#0A2540" opacity={0.4 + (r.z + 1) * 0.25} />
            {/* Invisible wide hit-area for easier hovering */}
            <line x1={r.x1} y1={r.y} x2={r.x2} y2={r.y} stroke="transparent" strokeWidth={22} />

            {activeRung === r.i && (
              <text
                x={(r.x1 + r.x2) / 2}
                y={r.y - 12}
                textAnchor="middle"
                className="font-mono"
                fontSize={13}
                fill="#0A2540"
                fontWeight={600}
              >
                {r.readout}
              </text>
            )}
          </g>
        ))}
      </motion.svg>

      {/* <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 text-[11px] font-mono uppercase tracking-widest text-slate/70 whitespace-nowrap">
        hover a base pair — move to tilt
      </div> */}
    </motion.div>
  );
};

export default Helix;
