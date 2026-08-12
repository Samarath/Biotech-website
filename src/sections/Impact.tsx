import { motion, useInView } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';

// Reliable React-based animated counter
const Counter = ({ to, duration = 2000 }: { to: number; duration?: number }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const increment = to / (duration / 16);
      const timer = setInterval(() => {
        start += increment;
        if (start >= to) {
          setCount(to);
          clearInterval(timer);
        } else {
          setCount(Math.ceil(start));
        }
      }, 16);
      return () => clearInterval(timer);
    }
  }, [isInView, to, duration]);

  return <span ref={ref}>{count}</span>;
};

const stats = [
  { value: 12, suffix: '+', label: 'Novel Compounds' },
  { value: 45, suffix: 'M', label: 'Data Points Daily' },
  { value: 3, suffix: '', label: 'Phase II Trials' },
  { value: 99, suffix: '%', label: 'Accuracy Rate' },
];

const pipelineData = [
  { year: '2022', candidates: 4 },
  { year: '2023', candidates: 9 },
  { year: '2024', candidates: 15 },
  { year: '2025', candidates: 22 },
  { year: '2026', candidates: 31 },
];

const Impact = () => {
  const [hoverIndex, setHoverIndex] = useState<number | null>(null);
  const maxVal = Math.max(...pipelineData.map((d) => d.candidates));

  return (
    <section className="py-24 px-6 md:px-12 bg-ink text-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-center mb-24">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.5 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1, type: 'spring' }}
              className="flex flex-col items-center"
            >
              <div className="font-display text-5xl md:text-7xl font-semibold text-signal mb-3 tracking-tighter">
                <Counter to={stat.value} />
                <span>{stat.suffix}</span>
              </div>
              <div className="text-sm font-semibold text-fog uppercase tracking-widest">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Interactive pipeline growth chart */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="border-t border-white/10 pt-16"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <h3 className="font-display text-2xl md:text-3xl font-semibold">Active Pipeline Growth</h3>
              <p className="text-fog text-sm mt-2">Candidates advanced from discovery to preclinical, by year.</p>
            </div>
            <div className="text-sm font-mono text-signal">
              {hoverIndex !== null
                ? `${pipelineData[hoverIndex].year} — ${pipelineData[hoverIndex].candidates} candidates`
                : 'hover a bar for detail'}
            </div>
          </div>

          <div className="flex items-end gap-4 md:gap-8 h-56">
            {pipelineData.map((d, i) => (
              <div key={d.year} className="flex-1 flex flex-col items-center gap-3 h-full justify-end">
                <motion.div
                  initial={{ height: 0 }}
                  whileInView={{ height: `${(d.candidates / maxVal) * 100}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: i * 0.08, ease: 'easeOut' }}
                  onHoverStart={() => setHoverIndex(i)}
                  onHoverEnd={() => setHoverIndex(null)}
                  className={`w-full rounded-t-xl cursor-pointer transition-colors duration-300 ${
                    hoverIndex === i ? 'bg-signal' : 'bg-white/15'
                  }`}
                />
                <span className="text-xs font-mono text-fog">{d.year}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Impact;
