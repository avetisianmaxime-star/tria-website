import React from 'react';
import { motion } from 'framer-motion';
import ScrollReveal from './ScrollReveal';
import { Check } from 'lucide-react';

const FEATURES_LIST = [
  'Accès illimité aux 3 piliers',
  'Coach IA personnalisé',
  'Graphiques et analyses avancées',
  'Suivi nutrition et scanner',
  'Méditations guidées complètes',
  'Détection stress financier',
];

const CTAButton = () => (
  <motion.button
    whileHover={{ scale: 1.02, boxShadow: '0 0 40px rgba(56,189,248,0.3)' }}
    whileTap={{ scale: 0.98 }}
    className="w-full py-4 font-bold text-base text-[#0a0f1e] transition-all"
    style={{ background: '#38bdf8', borderRadius: '14px' }}
  >
    Commencer gratuitement
  </motion.button>
);

const FreeBadge = () => (
  <span
    className="px-3 py-1 text-xs font-bold text-black"
    style={{ background: '#38bdf8', borderRadius: '20px' }}
  >
    7 jours gratuits
  </span>
);

export default function PricingSection() {
  return (
    <section id="tarifs" className="relative py-32">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-2/3 h-px bg-gradient-to-r from-transparent via-cyan/20 to-transparent" />
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-electricblue/4 rounded-full blur-[140px]" />
      </div>

      <div className="max-w-5xl mx-auto px-6 relative z-10">
        <ScrollReveal>
          <div className="text-center mb-16">
            <h2 className="font-space font-black text-4xl sm:text-5xl text-white mb-4">Débloquer TRÏA</h2>
            <p className="text-white/35 text-lg">Commence gratuitement, sans engagement</p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 max-w-3xl mx-auto">
          {/* Monthly */}
          <ScrollReveal delay={0.1}>
            <motion.div
              whileHover={{ y: -6 }}
              transition={{ type: 'spring', stiffness: 280, damping: 20 }}
              className="relative p-8 rounded-3xl border border-white/10 bg-white/[0.02] flex flex-col h-full"
            >
              <div className="mb-6">
                <FreeBadge />
              </div>
              <h3 className="font-space font-bold text-xl text-white mb-1">Mensuel</h3>
              <div className="flex items-baseline gap-1 mb-8">
                <span className="font-space font-black text-5xl text-white">9,99€</span>
                <span className="text-white/30 text-lg">/mois</span>
              </div>
              <div className="space-y-3 flex-1 mb-8">
                {FEATURES_LIST.map(feat => (
                  <div key={feat} className="flex items-center gap-3">
                    <div className="w-5 h-5 rounded-full bg-white/5 flex items-center justify-center flex-shrink-0">
                      <Check className="w-3 h-3 text-white/35" />
                    </div>
                    <span className="text-white/40 text-sm">{feat}</span>
                  </div>
                ))}
              </div>
              <CTAButton />
              <p className="text-center text-white/20 text-xs mt-3">Annulation possible à tout moment</p>
            </motion.div>
          </ScrollReveal>

          {/* Annual */}
          <ScrollReveal delay={0.2}>
            <motion.div
              whileHover={{ y: -6, boxShadow: '0 30px 80px rgba(56,189,248,0.12)' }}
              transition={{ type: 'spring', stiffness: 280, damping: 20 }}
              className="relative p-8 rounded-3xl border border-cyan/30 bg-gradient-to-b from-cyan/8 to-transparent flex flex-col h-full"
            >
              {/* Glow */}
              <div className="absolute inset-0 rounded-3xl pointer-events-none" style={{ background: 'radial-gradient(circle at 50% 0%, rgba(56,189,248,0.08) 0%, transparent 60%)' }} />

              {/* Recommandé badge — top right */}
              <div
                className="absolute top-0 right-0 z-10 text-black font-bold flex items-center gap-1"
                style={{ background: '#F59E0B', borderRadius: '0px 12px 0px 12px', padding: '6px 14px', fontSize: '13px' }}
              >
                ⭐ Recommandé
              </div>

              <div className="mb-6 relative z-10">
                <FreeBadge />
              </div>

              <div className="relative z-10">
                <h3 className="font-space font-bold text-xl text-white mb-1">Annuel</h3>
                <div className="flex items-baseline gap-3 mb-1">
                  <span className="font-space font-black text-5xl text-white">79,99€</span>
                  <span className="text-white/30 text-lg">/an</span>
                  <span className="font-bold" style={{ color: '#38bdf8', fontSize: '18px' }}>(-33%)</span>
                </div>
                <p className="text-cyan/60 text-sm mb-8">soit 6,67€/mois</p>

                <div className="space-y-3 flex-1 mb-8">
                  {FEATURES_LIST.map(feat => (
                    <div key={feat} className="flex items-center gap-3">
                      <div className="w-5 h-5 rounded-full bg-cyan/15 flex items-center justify-center flex-shrink-0">
                        <Check className="w-3 h-3 text-cyan" />
                      </div>
                      <span className="text-white/50 text-sm">{feat}</span>
                    </div>
                  ))}
                </div>

                <CTAButton />
                <p className="text-center text-white/20 text-xs mt-3">Annulation possible à tout moment</p>
              </div>
            </motion.div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}