import { motion } from 'framer-motion';
import { useRef } from 'react';
import Helix from '../components/common/Helix';

const Hero = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  // const { scrollYProgress } = useScroll({ target: containerRef, offset: ['start start', 'end start'] });

  return (
    <section
      id="top"
      ref={containerRef}
      className="relative min-h-screen bg-mist text-ink overflow-hidden flex flex-col pt-16 pb-16 px-6 md:px-12"
    >
      {/* Main Content Grid */}
      <div className="relative z-10 w-full max-w-7xl mx-auto grid lg:grid-cols-[1.1fr_0.9fr] gap-10 items-center mt-auto md:mt-10">
        <div className="flex flex-col items-start text-left min-w-0">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="px-4 py-1.5 mb-8 rounded-full border border-ink/10 bg-white/60 backdrop-blur-md text-xs font-bold tracking-widest uppercase text-ink shadow-sm"
          >
            Aetheris Biosciences <span className="text-signal">© 2026</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
           className="font-display text-[clamp(2.1rem,8vw,80px)] font-semibold tracking-tight leading-[1.08] mb-6 text-ink break-words max-w-full"
          >
            Engineering the <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-signal to-signalDeep">
              future of human health.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-base sm:text-lg md:text-xl font-medium text-slate max-w-xl leading-relaxed mb-10"
          >
            We decode cellular complexity at the molecular level, turning terabytes of
            biological noise into targeted biologics. No assumptions — just precision,
            validated in silico before it ever touches a bench.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
          >
            <motion.a
              href="#pipeline"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="group relative px-6 sm:px-8 py-4 bg-ink text-white rounded-full overflow-hidden text-base font-semibold shadow-xl shadow-ink/20 text-center w-full sm:w-auto"
            >
              <div className="absolute inset-0 bg-signal translate-y-[100%] group-hover:translate-y-0 transition-transform duration-300 ease-out" />
              <span className="relative z-10 flex items-center justify-center gap-2">
                Explore the Pipeline
                <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </span>
            </motion.a>
            <motion.a
              href="#final-cta"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="px-6 sm:px-8 py-4 rounded-full text-base font-semibold border border-ink/20 text-ink hover:bg-white transition-colors duration-300 text-center w-full sm:w-auto"
            >
              Partner With Us
            </motion.a>
          </motion.div>
        </div>

        {/* Signature interactive visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="hidden lg:flex justify-center"
        >
         <Helix />
        </motion.div>
      </div>

      {/* Stats row moved BELOW the grid so it never overlaps */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.7 }}
        className="relative z-10 w-full max-w-7xl mx-auto mt-16 lg:mt-auto pt-8 border-t border-ink/5 flex flex-col md:flex-row items-center justify-between gap-6 text-xs font-mono uppercase tracking-widest text-slate/70"
      >
        <div className="flex items-center gap-4">
          <span>12 Compounds in Discovery</span>
          <span className="hidden md:block w-1 h-1 rounded-full bg-signal shrink-0" />
          <span>3 Active Phase II Trials</span>
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;