import React from 'react';
import { motion } from 'framer-motion';
import ScrollReveal from './ScrollReveal';
import { Brain, Dumbbell, Wallet } from 'lucide-react';

const MENTAL = 'https://media.base44.com/images/public/69c16dc316407f69cced1e39/01551e152_TRIA_Mental_AppStore.png';
const CORPS = 'https://media.base44.com/images/public/69c16dc316407f69cced1e39/60872ac0a_TRIA_Corps_AppStore.png';
const ARGENT = 'https://media.base44.com/images/public/69c16dc316407f69cced1e39/032a80536_TRIA_Argent_AppStore.png';

const pillars = [
  {
    Icon: Brain, title: 'Mental', desc: 'Humeur, sommeil, méditations guidées',
    color: '#38bdf8', border: 'border-cyan/20', bg: 'bg-cyan/5', glow: 'rgba(56,189,248,0.12)', img: MENTAL, iconBg: '#2da8e0',
  },
  {
    Icon: Dumbbell, title: 'Corps', desc: 'Énergie, activité physique, nutrition',
    color: '#00ff87', border: 'border-neongreen/20', bg: 'bg-neongreen/5', glow: 'rgba(0,255,135,0.12)', img: CORPS, iconBg: '#00cc6a',
  },
  {
    Icon: Wallet, title: 'Argent', desc: 'Budget, dépenses, stress financier',
    color: '#9b5de5', border: 'border-violet/20', bg: 'bg-violet/5', glow: 'rgba(155,93,229,0.12)', img: ARGENT, iconBg: '#7c4bc2',
  },
];

export default function PillarsSection() {
  return (
    <section id="piliers" className="relative py-32">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-2/3 h-px bg-gradient-to-r from-transparent via-cyan/20 to-transparent" />

      <div className="max-w-7xl mx-auto px-6">
        <ScrollReveal>
          <div className="text-center mb-16">
            <h2 className="font-space font-black text-4xl sm:text-5xl text-white mb-4">Les 3 piliers</h2>
            <p className="text-white/35 text-lg max-w-xl mx-auto">Trois dimensions interconnectées qui définissent ton bien-être global</p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 md:gap-8">
          {pillars.map((p, i) => (
            <ScrollReveal key={p.title} delay={i * 0.15}>
              <motion.div
                whileHover={{ y: -10, boxShadow: `0 30px 80px ${p.glow}` }}
                transition={{ type: 'spring', stiffness: 250, damping: 18 }}
                className={`group relative rounded-3xl border ${p.border} ${p.bg} overflow-hidden cursor-default`}
              >
                {/* Hover glow */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-3xl"
                  style={{ background: `radial-gradient(circle at 50% 0%, ${p.glow} 0%, transparent 65%)` }}
                />

                {/* Header: icon + title — visible first on mobile */}
                <div className="p-7 pb-0 md:hidden">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-12 h-12 flex-shrink-0 flex items-center justify-center" style={{ background: p.iconBg, borderRadius: '12px' }}>
                      <p.Icon className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="font-space font-bold text-lg text-white">{p.title}</h3>
                  </div>
                </div>

                {/* Phone preview */}
                <div className="relative h-72 overflow-hidden flex items-center justify-center pt-4">
                  <div className="relative w-[130px] h-[260px] rounded-[28px] overflow-hidden shadow-xl"
                    style={{ background: 'linear-gradient(145deg,#2a2a3a,#111120)' }}
                  >
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-16 h-4 bg-black rounded-b-xl z-10" />
                    <img src={p.img} alt={p.title} className="w-full h-full object-cover object-top" />
                  </div>
                </div>

                <div className="p-7">
                  <div className="hidden md:flex items-center gap-3 mb-3">
                    <div className="w-12 h-12 flex-shrink-0 flex items-center justify-center" style={{ background: p.iconBg, borderRadius: '12px' }}>
                      <p.Icon className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="font-space font-bold text-lg text-white">{p.title}</h3>
                  </div>
                  <p className="text-white/40 text-sm leading-relaxed">{p.desc}</p>
                  <div className="mt-5 h-[2px] w-12 rounded-full" style={{ background: p.color }} />
                </div>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}