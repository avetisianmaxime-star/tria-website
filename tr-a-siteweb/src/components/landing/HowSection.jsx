import React from 'react';
import { motion } from 'framer-motion';
import ScrollReveal from './ScrollReveal';

const steps = [
  {
    num: '01', icon: '☀️', time: 'Le matin', duration: '2 minutes',
    text: "Commence ta journée en 2 minutes. Dis à TRÏA comment tu te sens : ton humeur, ton niveau d'énergie, ton sommeil de la nuit. C'est tout. TRÏA fait le reste.",
    color: '#38bdf8', border: 'border-cyan/15', bg: 'from-cyan/6',
  },
  {
    num: '02', icon: '⛅', time: 'Dans la journée', duration: 'À tout moment',
    text: "Scanne tes repas au fur et à mesure pour suivre ta nutrition sans effort. Accède à une méditation guidée quand tu en as besoin, que ce soit à midi, en pause ou entre deux rendez-vous. TRÏA s'adapte à ton rythme, pas l'inverse.",
    color: '#00cc6a', border: 'border-cyan/15', bg: 'from-cyan/6',
  },
  {
    num: '03', icon: '🌙', time: 'Le soir', duration: '3 minutes',
    text: "Avant de dormir, complète ta journée : ton activité physique, ton hydratation, une dépense ou une épargne du jour. Au bout de 7 jours, TRÏA croise toutes tes données et révèle ce que tu ne pouvais pas voir seul, pourquoi tu dépenses plus quand tu dors mal, pourquoi ton énergie chute en fin de semaine. Des insights que personne d'autre ne pouvait te donner.",
    color: '#9b5de5', border: 'border-violet/15', bg: 'from-violet/6',
  },
];

export default function HowSection() {
  return (
    <section id="comment-ca-marche" className="relative py-16 md:py-32">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-2/3 h-px bg-gradient-to-r from-transparent via-violet/20 to-transparent" />

      <div className="max-w-4xl mx-auto px-6">
        <ScrollReveal>
          <div className="text-center mb-20">
            <h2 className="font-space font-black text-[32px] sm:text-5xl text-white mb-3">Comment ça marche</h2>
            <p className="text-white/35 text-base">3 moments simples qui changent tout</p>
          </div>
        </ScrollReveal>

        <div className="space-y-6">
          {steps.map((s, i) => (
            <ScrollReveal key={s.num} delay={i * 0.12}>
              <motion.div
                whileHover={{ x: 6 }}
                transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                className={`relative flex gap-5 md:gap-8 items-start p-6 md:p-10 rounded-3xl border ${s.border} bg-gradient-to-r ${s.bg} to-transparent`}
              >
                <div className="flex-shrink-0 text-center">
                  <div className="text-4xl mb-2">{s.icon}</div>
                  <span className="text-white/15 font-space font-bold text-sm">{s.num}</span>
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-3 mb-3">
                    <span className="font-space font-bold text-xl" style={{ color: s.color }}>{s.time}</span>
                    <span className="px-3 py-1 rounded-full bg-white/5 text-white/30 text-xs font-medium border border-white/5">{s.duration}</span>
                  </div>
                  <p className="text-white/40 text-base md:text-lg leading-relaxed">{s.text}</p>
                </div>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}