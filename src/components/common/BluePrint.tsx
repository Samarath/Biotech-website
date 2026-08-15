import { useMemo, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

const W = 620;
const H = 760;
const CONNECTION_DISTANCE = 42; // How close dots need to be to draw a line between them

const SYSTEMS = [
  { id: 'neural', label: 'NEURAL SYSTEM', sublabel: 'Signal pathways', count: '08 active nodes', x: 455, y: 125, icon: 'brain' },
  { id: 'cardio', label: 'CARDIOVASCULAR', sublabel: 'Signal pathways', count: '12 active nodes', x: 475, y: 300, icon: 'heart' },
  { id: 'metabolic', label: 'METABOLIC SYSTEM', sublabel: 'Signal pathways', count: '09 active nodes', x: 485, y: 465, icon: 'cells' },
  { id: 'immune', label: 'IMMUNE SYSTEM', sublabel: 'Signal pathways', count: '14 active nodes', x: 470, y: 615, icon: 'shield' },
];

const systemZones = [
  { id: 'neural', cx: 310, cy: 118, rx: 52, ry: 58 },
  { id: 'cardio', cx: 310, cy: 290, rx: 78, ry: 92 },
  { id: 'metabolic', cx: 308, cy: 445, rx: 82, ry: 110 },
  { id: 'immune', cx: 307, cy: 590, rx: 72, ry: 105 },
];

// Pseudo-random generator for consistent node placement
const seededRandom = (seed: number) => {
  const x = Math.sin(seed * 999.123) * 43758.5453;
  return x - Math.floor(x);
};

// Generates the points in a highly accurate human silhouette
const generateMesh = () => {
  const nodes = [];
  const edges = [];
  const nodeCount = 350; // Increased dot density for the web effect

  for (let i = 0; i < nodeCount; i++) {
    const y = 45 + seededRandom(i + 11) * 680;
    let halfWidth = 0;

    // Refined mathematical silhouette
    if (y < 80) halfWidth = 32 * Math.sin(((y - 45) / 35) * Math.PI / 2); // Top of head curve
    else if (y < 120) halfWidth = 32; // Face
    else if (y < 150) halfWidth = 18 + 14 * (1 - (y - 120) / 30); // Neck
    else if (y < 210) halfWidth = 18 + 82 * ((y - 150) / 60); // Shoulders
    else if (y < 350) halfWidth = 100 - 15 * ((y - 210) / 140); // Chest tapering to waist
    else if (y < 460) halfWidth = 85; // Waist
    else if (y < 540) halfWidth = 85 + 15 * ((y - 460) / 80); // Hips
    else halfWidth = 100 - 45 * ((y - 540) / 185); // Legs

    const side = seededRandom(i * 3 + 7) > 0.5 ? 1 : -1;
    const x = 310 + side * (seededRandom(i * 7 + 3) * halfWidth);

    nodes.push({ id: i, x, y, r: 1 + seededRandom(i) * 1.5 });
  }

  // Calculate connections (Plexus effect)
  for (let i = 0; i < nodes.length; i++) {
    for (let j = i + 1; j < nodes.length; j++) {
      const dx = nodes[i].x - nodes[j].x;
      const dy = nodes[i].y - nodes[j].y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      
      // If dots are close enough, draw a line between them
      if (dist < CONNECTION_DISTANCE) {
        edges.push({
          id: `e-${i}-${j}`,
          x1: nodes[i].x,
          y1: nodes[i].y,
          x2: nodes[j].x,
          y2: nodes[j].y,
          opacity: 1 - (dist / CONNECTION_DISTANCE) // Lines fade out as distance increases
        });
      }
    }
  }

  return { nodes, edges };
};

const HumanBlueprint = ({ interactive = true }: { interactive?: boolean }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [hoveredSystem, setHoveredSystem] = useState<string | null>(null);
  
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);

  const rotateY = useSpring(useTransform(mx, [0, 1], [-6, 6]), { stiffness: 50, damping: 20 });
  const rotateX = useSpring(useTransform(my, [0, 1], [6, -6]), { stiffness: 50, damping: 20 });
  
  const glowX = useTransform(mx, [0, 1], [0, W]);
  const glowY = useTransform(my, [0, 1], [0, H]);

  const { nodes, edges } = useMemo(generateMesh, []);

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!interactive || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    mx.set((event.clientX - rect.left) / rect.width);
    my.set((event.clientY - rect.top) / rect.height);
  };

  const resetPointer = () => {
    mx.set(0.5);
    my.set(0.5);
  };

  const getOpacity = (sysId: string, defaultOpacity: number) => {
    if (!hoveredSystem) return defaultOpacity;
    return hoveredSystem === sysId ? 1 : 0.1;
  };

  return (
    <motion.div
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetPointer}
      className="relative h-[760px] w-full max-w-[650px] select-none"
      style={{ perspective: 1100 }}
    >
      <motion.div style={{ rotateX, rotateY }} className="relative z-10 h-full w-full transform-gpu">
        
        <svg viewBox={`0 0 ${W} ${H}`} className="h-full w-full overflow-visible">
          <defs>
            <filter id="human-glow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="8" result="blur" />
              <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
            </filter>
            <filter id="soft-glow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
            </filter>
          </defs>

          {/* Interactive Flashlight Glow */}
          {interactive && (
            <motion.circle
              cx={glowX}
              cy={glowY}
              r="140"
              fill="#00D4B2"
              opacity="0.12"
              filter="url(#human-glow)"
              className="pointer-events-none mix-blend-screen"
            />
          )}

          <motion.g animate={{ opacity: hoveredSystem ? 0.2 : 1 }} transition={{ duration: 0.4 }}>
            
            {/* The Plexus Mesh (Edges) */}
            <g>
              {edges.map((edge) => (
                <line
                  key={edge.id}
                  x1={edge.x1}
                  y1={edge.y1}
                  x2={edge.x2}
                  y2={edge.y2}
                  stroke="#00D4B2"
                  strokeWidth="0.6"
                  strokeOpacity={edge.opacity * 0.3} // Keeps the web delicate
                />
              ))}
            </g>

            {/* The Plexus Nodes (Dots) */}
            <g>
              {nodes.map((node) => (
                <circle
                  key={node.id}
                  cx={node.x}
                  cy={node.y}
                  r={node.r}
                  fill={node.id % 4 === 0 ? '#00D4B2' : '#0A2540'}
                  opacity={node.id % 4 === 0 ? 0.8 : 0.4}
                />
              ))}
            </g>

            {/* Glowing System Cores */}
            <motion.circle cx="310" cy="118" r="8" fill="#00D4B2" filter="url(#soft-glow)" animate={{ opacity: [0.4, 0.8, 0.4] }} transition={{ duration: 3, repeat: Infinity }} />
            <motion.circle cx="310" cy="290" r="12" fill="#00D4B2" filter="url(#soft-glow)" animate={{ opacity: [0.3, 0.7, 0.3], scale: [1, 1.1, 1] }} transition={{ duration: 1.5, repeat: Infinity }} />
            <motion.circle cx="308" cy="445" r="9" fill="#00D4B2" filter="url(#soft-glow)" animate={{ opacity: [0.2, 0.6, 0.2] }} transition={{ duration: 4, repeat: Infinity }} />
          </motion.g>

          {/* Cardiovascular Highlight */}
          <motion.g style={{ transformOrigin: '310px 290px' }} animate={{ opacity: getOpacity('cardio', 1) }} transition={{ duration: 0.3 }}>
             <motion.g animate={{ scale: [1, 1.08, 1, 1.05, 1] }} transition={{ duration: 1.1, repeat: Infinity, times: [0, 0.1, 0.2, 0.3, 1] }}>
                <circle cx="310" cy="290" r="28" fill="#00D4B2" opacity="0.15" filter="url(#human-glow)" />
                <circle cx="310" cy="290" r="6" fill="#00D4B2" />
             </motion.g>
          </motion.g>

          {/* Neural Highlight */}
          <motion.g animate={{ opacity: getOpacity('neural', 1) }} transition={{ duration: 0.3 }}>
            <circle cx="310" cy="118" r="24" fill="#00D4B2" opacity="0.15" filter="url(#human-glow)" />
            <motion.path d="M310 145 C290 162 273 180 252 191 M310 145 C330 162 347 180 368 191" fill="none" stroke="#00D4B2" strokeWidth="1.5" strokeDasharray="1 6" animate={{ strokeDashoffset: [0, -20], opacity: [0.2, 1, 0.2] }} transition={{ duration: 1, repeat: Infinity, ease: 'linear' }} />
          </motion.g>

          {/* UI System Lines */}
          {SYSTEMS.map((system) => {
            const zone = systemZones.find((z) => z.id === system.id)!;
            const active = hoveredSystem === system.id;

            return (
              <g key={system.id} className="cursor-pointer" onPointerEnter={() => setHoveredSystem(system.id)} onPointerLeave={() => setHoveredSystem(null)}>
                <motion.path
                  d={`M ${zone.cx + zone.rx * 0.8} ${zone.cy} C ${zone.cx + 110} ${zone.cy}, ${system.x - 75} ${system.y}, ${system.x - 18} ${system.y}`}
                  fill="none" stroke={active ? '#00D4B2' : '#0A2540'} strokeOpacity={active ? 0.8 : 0.2} strokeWidth={active ? 1.5 : 1} strokeDasharray={active ? '0' : '3 6'}
                />
                <circle cx={zone.cx + zone.rx * 0.8} cy={zone.cy} r={active ? 5 : 3} fill="#00D4B2" />
                <g transform={`translate(${system.x}, ${system.y - 18})`}>
                  <text x="0" y="0" fill={active ? '#0A2540' : '#4A5568'} fontSize="11" fontWeight="700" letterSpacing="1.2">{system.label}</text>
                  <text x="0" y="20" fill="#4A5568" fontSize="9" letterSpacing="0.3">{system.sublabel}</text>
                  <text x="0" y="35" fill="#4A5568" fontSize="9" letterSpacing="0.3">{system.count}</text>
                </g>
                <circle cx={system.x + 105} cy={system.y - 8} r="19" fill="white" fillOpacity={active ? "1" : "0.4"} stroke={active ? '#00D4B2' : '#0A2540'} strokeOpacity={active ? 0.5 : 0.15} />
              </g>
            );
          })}
        </svg>

        {/* UI Overlay Card */}
        <motion.div
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute left-[8%] top-[56%] w-[180px] rounded-2xl border border-ink/10 bg-white/80 p-5 shadow-2xl shadow-signal/5 backdrop-blur-xl"
        >
          <div className="mb-4 flex items-center justify-between">
            <span className="font-mono text-[9px] font-bold tracking-[0.16em] text-ink">CELLULAR READOUT</span>
            <motion.span className="h-1.5 w-1.5 rounded-full bg-signal" animate={{ opacity: [0.3, 1, 0.3] }} transition={{ duration: 1, repeat: Infinity }} />
          </div>
          <div className="mb-3 h-px bg-ink/5" />
          <div className="space-y-4 font-mono">
            <div>
              <div className="mb-1 text-[8px] tracking-widest text-slate/60">BASE PAIR</div>
              <div className="text-[15px] font-bold tracking-wider text-signalDeep">A — T</div>
            </div>
            <div>
              <div className="mb-1 text-[8px] tracking-widest text-slate/60">CONFIDENCE</div>
              <div className="text-[13px] font-semibold text-ink">98.7%</div>
            </div>
          </div>
        </motion.div>

      </motion.div>
    </motion.div>
  );
};

export default HumanBlueprint;