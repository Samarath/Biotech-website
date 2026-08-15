import { motion } from 'framer-motion';

const Capabilities = () => {
  return (
  <section id="company" className="py-24 px-4 sm:px-6 md:px-12 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <h2 className="text-sm font-bold tracking-widest text-signal uppercase mb-3">Capabilities</h2>
          <h3 className="font-display text-4xl md:text-5xl font-semibold text-ink">
            Comprehensive <br /> Biotechnological Solutions
          </h3>
        </div>

        {/* Bento Box Grid - Now perfectly squared off with 6 boxes */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[250px]">
          
          {/* 1. Large Featured Item */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            whileHover={{ scale: 0.98 }}
            className="md:col-span-2 p-10 rounded-[32px] bg-ink text-white flex flex-col justify-end relative overflow-hidden group cursor-pointer"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-signal/30 to-transparent rounded-full blur-3xl group-hover:scale-110 transition-transform duration-700" />
            <span className="absolute top-8 left-10 text-xs font-mono uppercase tracking-widest text-fog opacity-0 group-hover:opacity-100 transition-opacity duration-500">
              01 / Discovery
            </span>
            <h4 className="text-3xl font-bold mb-2 relative z-10">Target Identification</h4>
            <p className="text-fog max-w-md relative z-10 opacity-90 group-hover:opacity-100 transition-opacity">
              AI-powered screening of complex biological networks to uncover hidden disease
              pathways before they manifest.
            </p>
          </motion.div>

          {/* 2. Standard Item */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            whileHover={{ y: -6 }}
            className="p-8 rounded-[32px] bg-panel text-ink flex flex-col justify-end transition-shadow hover:shadow-xl hover:shadow-ink/5"
          >
            <h4 className="text-2xl font-bold mb-2">Clinical Analytics</h4>
            <p className="text-slate text-sm">Real-time predictive modeling for trial outcomes.</p>
          </motion.div>

          {/* 3. Standard Item */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            whileHover={{ y: -6 }}
            className="p-8 rounded-[32px] bg-sage text-ink flex flex-col justify-end transition-shadow hover:shadow-xl hover:shadow-ink/5"
          >
            <h4 className="text-2xl font-bold mb-2">Bio-Manufacturing</h4>
            <p className="text-slate text-sm">Scalable, sterile production of advanced biologics.</p>
          </motion.div>

          {/* 4. Wide Item */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            whileHover={{ y: -6 }}
            className="md:col-span-2 p-8 rounded-[40px] bg-white border border-ink/10 shadow-sm flex flex-col justify-end transition-shadow hover:shadow-xl hover:shadow-ink/5"
          >
            <h4 className="text-2xl font-bold text-ink mb-2">Therapeutic Engineering</h4>
            <p className="text-slate">
              Custom synthesis of complex biologics tailored to specific genomic profiles and
              patient needs.
            </p>
          </motion.div>

          {/* 5. Standard Item */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.35 }}
            whileHover={{ y: -6 }}
            className="p-8 rounded-[32px] bg-panel text-ink flex flex-col justify-end transition-shadow hover:shadow-xl hover:shadow-ink/5"
          >
            <h4 className="text-2xl font-bold mb-2">Regulatory Affairs</h4>
            <p className="text-slate text-sm">End-to-end submission support across FDA & EMA pathways.</p>
          </motion.div>

          {/* 6. NEW Wide Item to Complete the Box */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            whileHover={{ y: -6 }}
            className="md:col-span-2 p-8 rounded-[32px] bg-white border border-ink/10 shadow-sm flex flex-col justify-end transition-shadow hover:shadow-xl hover:shadow-ink/5"
          >
            <h4 className="text-2xl font-bold text-ink mb-2">Preclinical Validation</h4>
            <p className="text-slate">
              Digital twin trial simulations bridging the gap between computational models and in-vivo human responses.
            </p>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Capabilities;