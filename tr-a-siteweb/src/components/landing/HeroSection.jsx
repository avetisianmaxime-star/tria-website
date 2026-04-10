import React from 'react';
import { motion } from 'framer-motion';
import ParticlesBackground from './ParticlesBackground';
import HeroPhone from './HeroPhone';

export default function HeroSection() {
  return (
    <section id="hero" className="relative flex items-start overflow-hidden pt-[80px] pb-6 md:items-center md:pt-0 md:pb-0 md:min-h-screen md:h-screen">
      <ParticlesBackground />

      {/* Glow blobs */}
      <div className="absolute top-1/3 left-1/4 w-[500px] h-[500px] bg-cyan/6 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute top-1/3 right-1/4 w-[400px] h-[400px] bg-violet/7 rounded-full blur-[110px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 w-full grid md:grid-cols-2 gap-10 items-center relative z-10">

        {/* Left: Text */}
        <div className="flex flex-col items-start text-left sm:items-start sm:text-left">

          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-neongreen/8 border border-neongreen/20 mb-4 md:mb-8"
          >
            <span className="w-2 h-2 rounded-full bg-neongreen animate-pulse" />
            <span className="text-xs text-neongreen/80 font-semibold tracking-widest uppercase">Bientôt disponible sur iOS</span>
          </motion.div>

          {/* Title */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.45 }}
            className="font-space font-black text-5xl sm:text-6xl md:text-5xl lg:text-7xl leading-[1.05] tracking-tight mb-4 md:mb-10" style={{ marginBottom: '16px' }}
          >
            <span className="text-white">Ton </span><span className="text-electricblue">mental</span><span className="text-white">,</span><br />
            <span className="text-white">Ton </span><span className="text-neongreen">corps</span><span className="text-white">,</span><br />
            <span className="text-white">Ton </span><span className="text-violet">argent</span><span className="text-white">.</span>
          </motion.h1>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.7 }}
            className="text-white/75 md:text-white/40 leading-relaxed mb-8 md:mb-10 mt-0 text-balance"
            style={{ fontSize: 'clamp(14px, 3.5vw, 1rem)', maxWidth: '448px' }}
          >
            TRÏA connecte les 3 piliers fondamentaux de ton bien-être, ton mental, ton corps et tes finances. Un stress financier impacte ton sommeil. Un manque d&apos;énergie affecte tes décisions. 5 minutes par jour suffisent pour que TRÏA détecte les connexions invisibles et te révèle ce que personne d&apos;autre ne pouvait te dire sur toi-même.
          </motion.p>

          {/* CTA Button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.9 }}
            className="w-full md:w-auto"
          >
            <motion.a
              href="#pricing"
              whileHover={{ scale: 1.04, boxShadow: '0 0 50px rgba(0,245,212,0.2)' }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center justify-center gap-3 w-full md:w-auto px-8 md:px-10 py-4 md:py-5 rounded-2xl bg-[#0a0f1e] border border-cyan text-white font-bold text-base md:text-lg shadow-xl"
            >
              <svg className="w-5 h-5 md:w-6 md:h-6" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18.71 19.5C17.88 20.74 17 21.95 15.66 21.97C14.32 21.99 13.89 21.18 12.37 21.18C10.84 21.18 10.37 21.95 9.09997 21.99C7.78997 22.03 6.79997 20.68 5.95997 19.47C4.24997 17 2.93997 12.45 4.69997 9.39C5.56997 7.87 7.12997 6.91 8.81997 6.88C10.1 6.86 11.32 7.75 12.11 7.75C12.89 7.75 14.37 6.68 15.92 6.84C16.57 6.87 18.39 7.1 19.56 8.82C19.47 8.88 17.39 10.1 17.41 12.63C17.44 15.65 20.06 16.66 20.09 16.67C20.06 16.74 19.67 18.11 18.71 19.5ZM13 3.5C13.73 2.67 14.94 2.04 15.94 2C16.07 3.17 15.6 4.35 14.9 5.19C14.21 6.04 13.07 6.7 11.95 6.61C11.8 5.46 12.36 4.26 13 3.5Z"/>
              </svg>
              Télécharger sur l'App Store
            </motion.a>
          </motion.div>

        </div>

        {/* Right: Phone */}
        <motion.div
          initial={{ opacity: 0, x: 60 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 1, delay: 0.5 }}
          className="hidden sm:flex justify-center items-center"
        >
          <HeroPhone />
        </motion.div>

      </div>
    </section>
  );
}