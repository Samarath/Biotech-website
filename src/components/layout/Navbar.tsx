import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import { useState } from 'react';
import { Menu, X } from 'lucide-react';

const links = [
  { href: '#platform', label: 'Platform' },
  { href: '#pipeline', label: 'Pipeline' },
  { href: '#services', label: 'Services' },
  { href: '#company', label: 'Company' },
  { href: '#faq', label: 'FAQ' },
];

const Navbar = () => {
  const { scrollY } = useScroll();
  const bg = useTransform(scrollY, [0, 50], ['rgba(255, 255, 255, 0)', 'rgba(255, 255, 255, 0.8)']);
  const backdropBlur = useTransform(scrollY, [0, 50], ['blur(0px)', 'blur(12px)']);
  const [open, setOpen] = useState(false);

  const handleNavigate = (href: string) => {
    setOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <motion.header
        style={{ backgroundColor: bg, backdropFilter: backdropBlur }}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
        className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-5 md:px-12 border-b border-black/5"
      >
        <a href="#top" className="text-2xl font-display font-semibold tracking-tight text-ink cursor-pointer">
          Aetheris<span className="text-signal">.</span>
        </a>

        <nav className="hidden md:flex gap-8 text-sm font-semibold text-slate">
          {links.map((link) => (
            <button
              key={link.href}
              onClick={() => handleNavigate(link.href)}
              className="relative hover:text-signal transition-colors group"
            >
              {link.label}
              <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-signal group-hover:w-full transition-all duration-300" />
            </button>
          ))}
        </nav>

        <button
          onClick={() => handleNavigate('#final-cta')}
          className="hidden md:inline-flex px-6 py-2.5 text-sm font-semibold text-ink border border-ink/20 rounded-full hover:bg-ink hover:text-white transition-all duration-300"
        >
          Talk to Us
        </button>

        <button
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
          className="md:hidden p-2 text-ink"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: 'easeInOut' }}
            className="fixed top-[72px] left-0 right-0 z-40 md:hidden bg-white/95 backdrop-blur-md border-b border-black/5 overflow-hidden"
          >
            <div className="flex flex-col px-6 py-6 gap-5">
              {links.map((link) => (
                <button
                  key={link.href}
                  onClick={() => handleNavigate(link.href)}
                  className="text-left text-lg font-semibold text-ink"
                >
                  {link.label}
                </button>
              ))}
              <button
                onClick={() => handleNavigate('#final-cta')}
                className="mt-2 px-6 py-3 text-sm font-semibold text-white bg-ink rounded-full text-center"
              >
                Talk to Us
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;