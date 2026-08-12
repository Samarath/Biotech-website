import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { Microscope, Activity, Network, Dna } from 'lucide-react';

const researchAreas = [
  {
    icon: Microscope,
    title: 'Genomic Sequencing',
    stat: '1.2B',
    statLabel: 'base pairs mapped / week',
    description:
      'Mapping complex genetic structures to identify hidden therapeutic targets with single-cell resolution, across tissue types and disease states.',
  },
  {
    icon: Activity,
    title: 'Targeted Delivery',
    stat: '94%',
    statLabel: 'on-target payload accuracy',
    description:
      'Developing precision vectors that ensure therapies reach exact cellular destinations without off-target effects — reducing dosage and side effects.',
  },
  {
    icon: Network,
    title: 'Immuno-Modulation',
    stat: '18mo',
    statLabel: 'avg. discovery-to-candidate',
    description:
      'Reprogramming the body\u2019s natural biological defenses to combat aggressive, treatment-resistant pathologies at their molecular root.',
  },
  {
    icon: Dna,
    title: 'Protein Engineering',
    stat: '340+',
    statLabel: 'variants screened / cycle',
    description:
      'Rapidly prototyping and stress-testing novel protein folds in silico, cutting the wet-lab validation loop from months to days.',
  },
];

const Research = () => {
  const [active, setActive] = useState(0);
  const area = researchAreas[active];
  const Icon = area.icon;

  return (
    <section id="pipeline" className="py-24 px-6 md:px-12 bg-mist relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <h2 className="text-sm font-bold tracking-widest text-signal uppercase mb-3">Our Technology</h2>
          <h3 className="font-display text-4xl md:text-5xl font-semibold text-ink mb-6">The Engine of Discovery</h3>
          <p className="text-lg text-slate">
            Our proprietary platform, the Nexus Interface, maps millions of protein interactions in
            real-time, allowing us to design precise interventions. Select a discipline to see it in action.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-6 lg:gap-10 items-stretch">
          {/* Tab list */}
          <div className="flex flex-col gap-3" role="tablist" aria-label="Research disciplines">
            {researchAreas.map((item, index) => {
              const ItemIcon = item.icon;
              const isActive = index === active;
              return (
                <button
                  key={item.title}
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActive(index)}
                  className={`group flex items-center gap-4 text-left p-5 rounded-3xl border transition-all duration-300 ${
                    isActive
                      ? 'bg-ink border-ink text-white shadow-xl shadow-ink/10'
                      : 'bg-white border-black/5 text-ink hover:border-signal/40'
                  }`}
                >
                  <div className={`p-3 rounded-xl transition-colors ${isActive ? 'bg-signal/20' : 'bg-panel group-hover:bg-signal/10'}`}>
                    <ItemIcon className={`w-5 h-5 ${isActive ? 'text-signal' : 'text-ink'}`} />
                  </div>
                  <div>
                    <div className="font-semibold">{item.title}</div>
                    <div className={`text-xs font-mono ${isActive ? 'text-fog' : 'text-slate/70'}`}>{item.statLabel}</div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Detail panel */}
          <div className="relative rounded-[40px] bg-ink text-white p-10 md:p-14 overflow-hidden min-h-[420px] flex flex-col justify-between">
            {/* Ambient network pattern */}
            <svg className="absolute inset-0 w-full h-full opacity-[0.15]" preserveAspectRatio="xMidYMid slice">
              <defs>
                <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                  <circle cx="1" cy="1" r="1" fill="#00D4B2" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#grid)" />
            </svg>

            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.4 }}
                className="relative z-10"
              >
                <div className="p-4 inline-flex rounded-2xl bg-signal/10 mb-8">
                  <Icon className="w-9 h-9 text-signal" />
                </div>
                <h4 className="font-display text-3xl md:text-4xl font-semibold mb-4">{area.title}</h4>
                <p className="text-fog leading-relaxed max-w-lg">{area.description}</p>
              </motion.div>
            </AnimatePresence>

            <AnimatePresence mode="wait">
              <motion.div
                key={active + '-stat'}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="relative z-10 mt-10 flex items-end gap-3"
              >
                <span className="font-display text-6xl md:text-7xl font-semibold text-signal tracking-tighter">
                  {area.stat}
                </span>
                <span className="text-sm font-mono uppercase tracking-widest text-fog mb-2">{area.statLabel}</span>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Research;
