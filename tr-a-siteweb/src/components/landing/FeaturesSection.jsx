import React from 'react';
import { motion } from 'framer-motion';
import ScrollReveal from './ScrollReveal';
import { Gauge, Sparkles, BarChart2, ScanLine, Moon, HeartPulse } from 'lucide-react';

const features = [
  {
    Icon: Gauge, title: 'Score TRÏA global',
    desc: "Un score unique qui reflète l'état de tes 3 piliers en temps réel.",
    color: '#38bdf8', glow: 'rgba(56,189,248,0.08)',
    iconBg: 'linear-gradient(135deg, #38bdf8, #00ff87)',
  },
  {
    Icon: Sparkles, title: 'Coach IA personnalisé',
    desc: "Des recommandations adaptées à ton profil et tes tendances uniques.",
    color: '#9b5de5', glow: 'rgba(155,93,229,0.08)',
    iconBg: 'linear-gradient(135deg, #38bdf8, #9b5de5)',
  },
  {
    Icon: BarChart2, title: 'Graphiques et analyses',
    desc: "Visualise tes données et découvre des corrélations avancées.",
    color: '#00ff87', glow: 'rgba(0,255,135,0.08)',
    iconBg: '#38bdf8',
  },
  {
    Icon: ScanLine, title: 'Suivi nutrition & scanner',
    desc: "Scanne tes repas et suis ton alimentation sans effort.",
    color: '#38bdf8', glow: 'rgba(56,189,248,0.08)',
    iconBg: '#00cc6a',
  },
  {
    Icon: Moon, title: 'Méditations guidées',
    desc: "Des sessions personnalisées pour améliorer ton bien-être mental.",
    color: '#9b5de5', glow: 'rgba(155,93,229,0.08)',
    iconBg: '#9b5de5',
  },
  {
    Icon: HeartPulse, title: 'Détection stress financier',
    desc: "Identifie quand tes finances impactent ta santé et agis dessus.",
    color: '#00ff87', glow: 'rgba(0,255,135,0.08)',
    iconBg: 'linear-gradient(135deg, #9b5de5, #38bdf8)',
  },
];

export default function FeaturesSection() {
  return (
    <section id="fonctionnalites" className="relative py-16 md:py-32">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-2/3 h-px bg-gradient-to-r from-transparent via-violet/20 to-transparent" />

      <div className="max-w-7xl mx-auto px-6">
        <ScrollReveal>
          <div className="text-center mb-16">
            <h2 className="font-space font-black text-4xl sm:text-5xl text-white mb-4">Fonctionnalités</h2>
            <p className="text-white/35 text-lg sm:whitespace-nowrap">
              <span className="sm:hidden">Tout ce dont tu as besoin pour comprendre<br />et améliorer ton bien-être</span>
              <span className="hidden sm:inline">Tout ce dont tu as besoin pour comprendre et améliorer ton bien-être</span>
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
          {features.map((f, i) => (
            <ScrollReveal key={f.title} delay={i * 0.07}>
              <motion.div
                whileHover={{ y: -5, boxShadow: `0 20px 60px ${f.glow}` }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                className="group relative p-7 rounded-2xl border border-white/8 bg-white/[0.02] backdrop-blur-sm h-full"
              >
                <div
                  className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                  style={{ background: `radial-gradient(circle at 50% 0%, ${f.glow} 0%, transparent 70%)` }}
                />
                <div className="relative z-10">
                  <div
                    className="w-12 h-12 flex items-center justify-center mb-5"
                    style={{ background: f.iconBg, borderRadius: '12px' }}
                  >
                    <f.Icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="font-space font-bold text-lg text-white mb-2">{f.title}</h3>
                  <p className="text-white/35 text-sm leading-relaxed">{f.desc}</p>
                  <div className="mt-5 h-[2px] w-10 rounded-full" style={{ background: f.color }} />
                </div>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}