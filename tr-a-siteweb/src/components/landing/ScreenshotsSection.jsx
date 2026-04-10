import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import ScrollReveal from './ScrollReveal';

const SCREENSHOTS = [
  { src: 'https://media.base44.com/images/public/69c16dc316407f69cced1e39/e7ae53968_TRIA_Dashboard_AppStore.png', label: 'Dashboard' },
  { src: 'https://media.base44.com/images/public/69c16dc316407f69cced1e39/01551e152_TRIA_Mental_AppStore.png', label: 'Mental' },
  { src: 'https://media.base44.com/images/public/69c16dc316407f69cced1e39/60872ac0a_TRIA_Corps_AppStore.png', label: 'Corps' },
  { src: 'https://media.base44.com/images/public/69c16dc316407f69cced1e39/032a80536_TRIA_Argent_AppStore.png', label: 'Argent' },
  { src: 'https://media.base44.com/images/public/69c16dc316407f69cced1e39/f877c1406_tria_screenshot_1242x2688.png', label: 'Premium' },
];

function PhoneFrame({ src, label, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="flex-shrink-0 flex flex-col items-center"
    >
      <motion.div
        whileHover={{ scale: 1.05, rotateY: 5, rotateX: -3 }}
        transition={{ type: 'spring', stiffness: 200 }}
        style={{ transformStyle: 'preserve-3d', perspective: '800px' }}
        className="w-[200px]"
      >
        <div className="w-[200px] h-[406px] rounded-[36px] shadow-2xl relative"
          style={{ background: 'linear-gradient(145deg,#3a3a4a,#1a1a2a)' }}
        >
          <div className="absolute inset-[2px] rounded-[34px] overflow-hidden bg-[#0a0f1e]">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-20 h-5 bg-black rounded-b-xl z-10" />
            <img src={src} alt={label} className="w-full h-full object-cover object-top" />
          </div>
        </div>
      </motion.div>
      <p className="text-center text-white font-medium mt-4 uppercase" style={{ fontSize: '12px', letterSpacing: '2px' }}>{label}</p>
    </motion.div>
  );
}

export default function ScreenshotsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const scrollRef = useRef(null);

  const handleScroll = () => {
    const el = scrollRef.current;
    if (!el) return;
    const cardWidth = el.offsetWidth;
    const index = Math.round(el.scrollLeft / cardWidth);
    setActiveIndex(Math.min(index, SCREENSHOTS.length - 1));
  };

  const scrollTo = (i) => {
    const el = scrollRef.current;
    if (el) el.scrollTo({ left: i * el.offsetWidth, behavior: 'smooth' });
    setActiveIndex(i);
  };

  return (
    <section id="screenshots" className="relative py-32 overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-2/3 h-px bg-gradient-to-r from-transparent via-neongreen/20 to-transparent" />

      <div className="max-w-7xl mx-auto">
        <div className="px-6">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className="font-space font-black text-4xl sm:text-5xl text-white mb-4">L'app en images</h2>
              <p className="text-white/35 text-lg max-w-xl mx-auto">Une expérience pensée pour être belle, simple et efficace</p>
            </div>
          </ScrollReveal>
        </div>

        {/* Mobile: single-item carousel */}
        <div className="lg:hidden">
          <div
            ref={scrollRef}
            onScroll={handleScroll}
            className="flex overflow-x-auto snap-x snap-mandatory"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {SCREENSHOTS.map((s, i) => (
              <div
                key={s.label}
                className="snap-center flex-shrink-0 flex justify-center items-center"
                style={{ width: '90vw', marginLeft: i === 0 ? '5vw' : '0', marginRight: i === SCREENSHOTS.length - 1 ? '5vw' : '0' }}
              >
                <PhoneFrame src={s.src} label={s.label} index={i} />
              </div>
            ))}
          </div>

          {/* Pagination dots */}
          <div className="flex justify-center items-center mt-6" style={{ gap: '8px' }}>
            {SCREENSHOTS.map((_, i) => (
              <button
                key={i}
                onClick={() => scrollTo(i)}
                className="rounded-full transition-all duration-300"
                style={{
                  width: activeIndex === i ? '8px' : '6px',
                  height: activeIndex === i ? '8px' : '6px',
                  background: activeIndex === i ? '#38bdf8' : 'rgba(255,255,255,0.3)',
                }}
              />
            ))}
          </div>
        </div>

        {/* Desktop: multi-column */}
        <div className="hidden lg:flex gap-8 justify-center px-6">
          {SCREENSHOTS.map((s, i) => (
            <PhoneFrame key={s.label} src={s.src} label={s.label} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}