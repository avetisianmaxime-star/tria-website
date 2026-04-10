import React from 'react';
import { motion } from 'framer-motion';
import ScrollReveal from './ScrollReveal';

export default function PresentationSection() {
  return (
    <section className="relative py-32 overflow-hidden">
      {/* Subtle divider glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-px bg-gradient-to-r from-transparent via-cyan/30 to-transparent" />

      <div className="max-w-4xl mx-auto px-6 text-center">
        <ScrollReveal>
          <h2 className="font-space font-bold text-3xl md:text-5xl text-white mb-8 leading-tight">
            Pourquoi <span className="text-cyan">tout</span> est lié
          </h2>
        </ScrollReveal>

        <ScrollReveal delay={0.15}>
          <p className="text-white/40 text-lg md:text-xl leading-relaxed max-w-3xl mx-auto">
            <span className="text-white/70 font-medium">TRÏA</span> est une application mobile qui connecte les{' '}
            <span className="text-cyan">3 piliers fondamentaux</span> de ton bien-être :{' '}
            ta santé mentale, ton corps et tes finances.
          </p>
        </ScrollReveal>

        <ScrollReveal delay={0.3}>
          <p className="text-white/35 text-lg md:text-xl leading-relaxed max-w-3xl mx-auto mt-6">
            Parce que tout est lié — un stress financier impacte ton sommeil,
            un manque d'énergie affecte tes décisions. TRÏA t'aide à voir ces connexions et à agir dessus.
          </p>
        </ScrollReveal>

        {/* Connection visualization */}
        <ScrollReveal delay={0.45}>
          <div className="mt-16 flex items-center justify-center gap-4 md:gap-8">
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 rounded-2xl bg-cyan/10 border border-cyan/20 flex items-center justify-center text-2xl">
                🧠
              </div>
              <span className="text-xs text-cyan/60 mt-2 font-medium">Mental</span>
            </div>
            <div className="flex-1 max-w-20 h-px bg-gradient-to-r from-cyan/40 to-neongreen/40" />
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 rounded-2xl bg-neongreen/10 border border-neongreen/20 flex items-center justify-center text-2xl">
                💪
              </div>
              <span className="text-xs text-neongreen/60 mt-2 font-medium">Corps</span>
            </div>
            <div className="flex-1 max-w-20 h-px bg-gradient-to-r from-neongreen/40 to-violet/40" />
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 rounded-2xl bg-violet/10 border border-violet/20 flex items-center justify-center text-2xl">
                💰
              </div>
              <span className="text-xs text-violet/60 mt-2 font-medium">Argent</span>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}