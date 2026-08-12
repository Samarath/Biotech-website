import { motion } from 'framer-motion';

const partners = [
  'Meridian Health',
  'Cascade Therapeutics',
  'Ionic Labs',
  'Vantage Genomics',
  'Northwind Pharma',
  'Halcyon Bio',
];

const Partners = () => {
  return (
    <section className="py-20 bg-mist border-y border-ink/5 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <p className="text-center text-xs font-mono uppercase tracking-widest text-slate/70 mb-10">
          Trusted by research teams at
        </p>
      </div>

      {/* Infinite marquee of partner wordmarks */}
      <div className="relative flex overflow-hidden mb-16">
        <div className="flex animate-marquee whitespace-nowrap gap-16 pr-16">
          {[...partners, ...partners].map((name, i) => (
            <span key={i} className="text-2xl md:text-3xl font-display font-medium text-ink/25 select-none">
              {name}
            </span>
          ))}
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 md:px-12">
        <motion.blockquote
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <p className="font-display text-2xl md:text-4xl font-light italic text-ink leading-snug mb-8">
            "Aetheris compressed our target validation timeline from fourteen months to five —
            without a single wasted synthesis run."
          </p>
          <footer className="text-sm font-semibold text-slate">
            VP of Research, Meridian Health
          </footer>
        </motion.blockquote>
      </div>
    </section>
  );
};

export default Partners;
