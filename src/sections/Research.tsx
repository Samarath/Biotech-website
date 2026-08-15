import { motion, useScroll, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Microscope, Activity, Network, Dna } from 'lucide-react';

const researchSteps = [
  {
    phase: "Phase 01",
    icon: Microscope,
    title: 'Genomic Sequencing',
    stat: '1.2B',
    statLabel: 'base pairs mapped / week',
    description: 'We begin by mapping complex genetic structures to identify hidden therapeutic targets with single-cell resolution, isolating the exact root of the disease state.',
  },
  {
    phase: "Phase 02",
    icon: Activity,
    title: 'Targeted Delivery',
    stat: '94%',
    statLabel: 'on-target payload accuracy',
    description: 'Once the target is identified, we develop precision vectors. These ensure therapies reach exact cellular destinations without off-target effects.',
  },
  {
    phase: "Phase 03",
    icon: Network,
    title: 'Immuno-Modulation',
    stat: '18mo',
    statLabel: 'avg. discovery-to-candidate',
    description: 'We then run simulations to reprogram the body’s natural biological defenses, ensuring the candidate can combat aggressive, treatment-resistant pathologies.',
  },
  {
    phase: "Phase 04",
    icon: Dna,
    title: 'Protein Engineering',
    stat: '340+',
    statLabel: 'variants screened / cycle',
    description: 'Finally, we rapidly prototype and stress-test novel protein folds in silico, cutting the wet-lab validation loop from months to days.',
  },
];

// Extracted Card Component to handle automatic scroll-based active states
const StepCard = ({ step }: { step: typeof researchSteps[0] }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  
  // Triggers "isActive" when the card enters the middle 50% of the screen
  const isActive = useInView(cardRef, { margin: "-25% 0px -25% 0px" });
  const Icon = step.icon;

  return (
    <div ref={cardRef} className="relative z-10 flex flex-row gap-5 md:gap-12 w-full">
      
      {/* Left Column: Icon */}
      <div className="flex flex-col items-center shrink-0">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className={`w-14 h-14 md:w-20 md:h-20 rounded-full bg-white border-[3px] md:border-4 flex items-center justify-center transition-all duration-500 ${
            isActive 
              ? 'border-signal/40 shadow-xl shadow-signal/20 scale-110' 
              : 'border-mist shadow-md shadow-ink/5 scale-100'
          }`}
        >
          <Icon className={`w-5 h-5 md:w-8 md:h-8 transition-colors duration-500 ${
            isActive ? 'text-signal' : 'text-ink'
          }`} />
        </motion.div>
      </div>

      {/* Right Column: Content Card */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.6 }}
        className={`flex-1 bg-white p-6 md:p-12 rounded-[24px] md:rounded-[40px] border transition-all duration-500 origin-left ${
          isActive 
            ? 'border-signal/30 shadow-2xl shadow-signal/10 md:scale-[1.02]' 
            : 'border-ink/5 shadow-md shadow-ink/5 scale-100'
        }`}
      >
        <span className={`text-xs md:text-sm font-mono uppercase tracking-widest mb-3 md:mb-4 block transition-colors duration-500 ${
          isActive ? 'text-signal' : 'text-signal/50'
        }`}>
          {step.phase}
        </span>
        
        <h4 className="font-display text-2xl md:text-4xl font-semibold text-ink mb-3 md:mb-4">
          {step.title}
        </h4>
        
        <p className="text-slate leading-relaxed mb-6 md:mb-10 text-sm md:text-lg">
          {step.description}
        </p>

        {/* Stat Highlight Block */}
        <div className={`p-5 md:p-6 rounded-2xl inline-flex flex-col gap-1 transition-colors duration-500 ${
          isActive ? 'bg-signal/15' : 'bg-panel'
        }`}>
          <span className="font-display text-3xl md:text-5xl font-bold text-ink tracking-tight">
            {step.stat}
          </span>
          <span className="text-[10px] md:text-xs font-mono uppercase tracking-widest text-slate/70">
            {step.statLabel}
          </span>
        </div>
      </motion.div>
      
    </div>
  );
};

const Research = () => {
  const timelineRef = useRef<HTMLDivElement>(null);

  // Tracks the scroll progress through the entire timeline container
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start center", "end center"],
  });

  return (
    <section id="pipeline" className="py-20 md:py-32 px-6 md:px-12 bg-mist relative">
      <div className="max-w-5xl mx-auto">
        
        {/* Narrative Header */}
        <div className="text-center mb-16 md:mb-24">
          <h2 className="text-sm font-bold tracking-widest text-signal uppercase mb-3">The Pipeline</h2>
          <h3 className="font-display text-4xl md:text-5xl lg:text-6xl font-semibold text-ink mb-6">
            The Engine of Discovery
          </h3>
          <p className="text-base md:text-lg text-slate max-w-2xl mx-auto">
            Our Nexus Interface isn't just a database; it's a deterministic pipeline. See how we turn raw genomic noise into clinical-ready therapeutics.
          </p>
        </div>

        {/* Timeline Container */}
        <div ref={timelineRef} className="relative flex flex-col gap-12 md:gap-24">
          
          {/* 
            The Continuous Background Track 
            Math: Left is exactly centered to the icons (28px mobile / 40px desktop) 
            Top/Bottom insets stop the line perfectly inside the first and last circles.
          */}
          <div className="absolute left-[27px] md:left-[39px] top-[28px] md:top-[40px] bottom-[28px] md:bottom-[40px] w-[2px] bg-ink/5 z-0" />

          {/* The Scroll-Driven Animated Fill Line */}
          <motion.div
            style={{ scaleY: scrollYProgress }}
            className="absolute left-[27px] md:left-[39px] top-[28px] md:top-[40px] bottom-[28px] md:bottom-[40px] w-[2px] bg-signal origin-top z-0"
          />

          {/* Render the Steps */}
          {researchSteps.map((step) => (
            <StepCard key={step.phase} step={step} />
          ))}
          
        </div>
        
      </div>
    </section>
  );
};

export default Research;