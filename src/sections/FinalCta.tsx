import { motion } from 'framer-motion';
import { useState } from 'react';
import type {  FormEvent } from 'react';
import { Check } from 'lucide-react';

const FinalCta = () => {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitted' | 'error'>('idle');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!email.includes('@')) {
      setStatus('error');
      return;
    }
    setStatus('submitted');
  };

  return (
    <section id="final-cta" className="py-20 px-6 md:px-12 bg-mist">
      <div className="max-w-7xl mx-auto">
        {/* Dark Container for high contrast */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
         className="relative bg-ink rounded-[32px] sm:rounded-[40px] md:rounded-[48px] px-6 py-12 sm:p-12 md:p-24 text-center overflow-hidden"
        >
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-signal/20 rounded-full blur-[100px] pointer-events-none" />

          <div className="relative z-10 max-w-3xl mx-auto min-w-0">
           <h2 className="font-display text-[clamp(1.9rem,7vw,72px)] font-semibold text-white mb-6 tracking-tight break-words">
              Partner in the <br />
              <span className="text-signal">Next Breakthrough.</span>
            </h2>
            <p className="text-base sm:text-lg md:text-xl text-fog mb-10">
              Join us in translating complex biology into life-saving therapies. Let's shape the
              future of human health together.
            </p>

            {status === 'submitted' ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="inline-flex items-center gap-3 px-8 py-5 bg-white/10 rounded-full text-white font-semibold"
              >
                <Check className="w-5 h-5 text-signal" />
                We'll be in touch within one business day.
              </motion.div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto"
                noValidate
              >
                <label htmlFor="contact-email" className="sr-only">
                  Work email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (status === 'error') setStatus('idle');
                  }}
                  placeholder="you@company.com"
                  className="flex-1 px-6 py-4 rounded-full bg-white/10 text-white placeholder:text-fog border border-white/10 focus:border-signal outline-none transition-colors"
                />
                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-10 py-4 text-base font-bold text-ink bg-signal rounded-full hover:bg-white transition-all duration-300 shadow-xl shadow-signal/20 shrink-0"
                >
                  Contact Our Team
                </motion.button>
              </form>
            )}
            {status === 'error' && (
              <p className="mt-3 text-sm text-signal font-medium" role="alert">
                Enter a valid work email so our team can reach you.
              </p>
            )}
          </div>
        </motion.div>

        {/* Minimal Footer */}
        <div className="mt-20 pt-8 border-t border-ink/10 flex flex-col md:flex-row items-center justify-between text-sm font-medium text-slate gap-4">
          <p>© {new Date().getFullYear()} Aetheris Biosciences. All rights reserved.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-signal transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-signal transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-signal transition-colors">LinkedIn</a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FinalCta;