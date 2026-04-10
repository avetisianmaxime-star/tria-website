import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

const LOGO = 'https://media.base44.com/images/public/69c16dc316407f69cced1e39/810eaaecf_LOGOTRIA.png';

const NAV_LINKS = [
  ['#piliers', 'Piliers'],
  ['#comment-ca-marche', 'Comment ça marche'],
  ['#fonctionnalites', 'Fonctionnalités'],
  ['#tarifs', 'Tarifs'],
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(`#${entry.target.id}`);
          }
        });
      },
      { threshold: 0.1, rootMargin: '-80px 0px -40% 0px' }
    );

    NAV_LINKS.forEach(([href]) => {
      const element = document.getElementById(href.slice(1));
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled ? 'bg-[#0a0f1e]/90 backdrop-blur-xl border-b border-white/5' : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 py-4 flex items-center justify-between">
          <a href="#hero" className="flex items-center gap-3">
            <img src={LOGO} alt="TRIA" className="w-10 h-10 md:w-14 md:h-14 rounded-xl" />
            <span className="font-space font-bold text-2xl md:text-3xl tracking-wider text-white">
              TR<span className="text-cyan">Ï</span>A
            </span>
          </a>

          {/* Tablet + Desktop nav */}
          <div className="hidden sm:flex items-center gap-1 md:gap-2">
            {NAV_LINKS.map(([href, label]) => (
              <a
                key={href}
                href={href}
                onClick={() => setActiveSection(href)}
                className={`px-3 md:px-4 py-2 rounded-full text-xs md:text-sm font-medium transition-all duration-200 tracking-wide ${
                  activeSection === href
                    ? 'text-cyan bg-cyan/10'
                    : 'text-white/60 hover:text-white hover:bg-white/8'
                }`}
              >
                {label}
              </a>
            ))}
          </div>

          {/* Tablet + Desktop CTA */}
          <a href="#tarifs" className="hidden sm:block px-4 md:px-5 py-2 md:py-2.5 rounded-full bg-cyan/10 border border-cyan/30 text-cyan text-xs md:text-sm font-semibold hover:bg-cyan/20 transition-all">
            Essayer gratuitement
          </a>

          {/* Mobile only: burger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="sm:hidden p-2 rounded-xl text-white/60 hover:text-white hover:bg-white/8 transition-all"
          >
            {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile menu overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 top-[68px] z-40 bg-[#0a0f1e] sm:hidden overflow-y-auto"
          >
            <div className="flex flex-col px-5 py-6 gap-1">
              {NAV_LINKS.map(([href, label]) => (
                <a
                  key={href}
                  href={href}
                  onClick={() => { setMenuOpen(false); setActiveSection(href); }}
                  className={`px-4 py-3 rounded-xl text-base font-medium transition-all ${
                    activeSection === href
                      ? 'text-cyan bg-cyan/10'
                      : 'text-white/60 hover:text-white hover:bg-white/8'
                  }`}
                >
                  {label}
                </a>
              ))}
              <a
                href="#tarifs"
                onClick={() => { setMenuOpen(false); setActiveSection('#tarifs'); }}
                className="mt-4 px-5 py-3.5 rounded-2xl bg-cyan/10 border border-cyan/30 text-cyan text-base font-semibold text-center hover:bg-cyan/20 transition-all"
              >
                Essayer gratuitement
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}