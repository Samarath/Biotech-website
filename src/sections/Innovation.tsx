import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { useRef, useState } from 'react';
import { Plus } from 'lucide-react';

const contentBlocks = [
  {
    step: '01',
    title: 'Algorithmic Discovery',
    desc: 'Our proprietary AI doesn\u2019t just guess; it simulates millions of molecular interactions per second, identifying viable compounds years faster than traditional wet labs.',
    detail: 'The discovery engine ingests structural, genomic, and proteomic datasets, then runs parallel binding-affinity simulations across candidate libraries — surfacing the top 0.1% for synthesis.',
    color: 'bg-panel',
  },
  {
    step: '02',
    title: 'Synthetic Biology',
    desc: 'We don\u2019t just find molecules; we build them. Our synthetic pipelines allow for the rapid prototyping of complex proteins designed specifically to lock onto disease markers.',
    detail: 'Automated benches synthesize and screen hundreds of protein variants per week, feeding results back into the model so each design cycle outperforms the last.',
    color: 'bg-sage',
  },
  {
    step: '03',
    title: 'Clinical Translation',
    desc: 'Moving from in-silico to in-vivo. Our seamless transition protocol ensures computational models mirror actual human biological responses with 99.4% accuracy.',
    detail: 'Digital twins of trial cohorts let us pressure-test dosing and safety scenarios before a single patient is enrolled, shortening time-to-first-dose.',
    color: 'bg-panel',
  },
];

const Innovation = () => {
  const targetRef = useRef<HTMLDivElement>(null);

  return (
    <section id="platform" ref={targetRef} className="relative bg-white text-ink py-32 px-6 md:px-12">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-20 items-start">
        {/* Left Side: Sticky Header */}
        <div className="lg:w-1/2 lg:sticky top-40">
          <h2 className="text-sm font-bold tracking-widest text-signal uppercase mb-4">Our Platform</h2>
          <motion.h3
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="font-display text-5xl md:text-6xl font-semibold tracking-tight leading-tight"
          >
            Redefining <br />
            <span className="text-slate font-light italic">the pipeline.</span>
          </motion.h3>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mt-6 text-xl text-slate max-w-md"
          >
            Traditional drug discovery is broken. We replaced trial-and-error with determinism —
            three stages, one continuous feedback loop.
          </motion.p>
        </div>

        {/* Right Side: Scrolling Cards */}
        <div className="lg:w-1/2 flex flex-col gap-12 lg:gap-24 pb-20">
          {contentBlocks.map((block, index) => (
            <Card key={index} block={block} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

const Card = ({ block }: { block: (typeof contentBlocks)[number]; index: number }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [expanded, setExpanded] = useState(false);
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ['0 1', '1.2 1'],
  });

  const scale = useTransform(scrollYProgress, [0, 1], [0.85, 1]);
  const opacity = useTransform(scrollYProgress, [0, 1], [0.3, 1]);

  return (
    <motion.div
      ref={cardRef}
      style={{ scale, opacity }}
      className={`${block.color} p-10 md:p-12 rounded-[40px] shadow-sm border border-black/5`}
    >
      <span className="text-signal font-mono text-lg font-bold mb-6 block">{block.step} // Phase</span>
      <h3 className="font-display text-3xl md:text-4xl font-semibold mb-4">{block.title}</h3>
      <p className="text-lg text-slate leading-relaxed">{block.desc}</p>

      <button
        onClick={() => setExpanded((e) => !e)}
        aria-expanded={expanded}
        className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-ink hover:text-signal transition-colors"
      >
        <motion.span animate={{ rotate: expanded ? 45 : 0 }} transition={{ duration: 0.25 }}>
          <Plus size={16} />
        </motion.span>
        {expanded ? 'Show less' : 'How it works'}
      </button>

      <AnimatePresence initial={false}>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <p className="pt-5 text-sm md:text-base text-slate/90 leading-relaxed border-t border-black/10 mt-5">
              {block.detail}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default Innovation;
