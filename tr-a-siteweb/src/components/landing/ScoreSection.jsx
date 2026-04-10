import React, { useState, useEffect, useRef } from 'react';
import ScrollReveal from './ScrollReveal';

const BARS = [
  { label: 'Mental', value: 100, color: '#38bdf8' },
  { label: 'Corps', value: 100, color: '#00ff87' },
  { label: 'Argent', value: 57, color: '#9b5de5' },
];

function AnimatedScore() {
  const [score, setScore] = useState(0);
  const [bars, setBars] = useState([0, 0, 0]);
  const ref = useRef(null);
  const canvasRef = useRef(null);
  const triggered = useRef(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const size = canvas.width;
    const cx = size / 2;
    const cy = size / 2;
    const radius = size * 0.42;
    const lineWidth = size * 0.07;

    ctx.clearRect(0, 0, size, size);

    // Background track
    ctx.beginPath();
    ctx.arc(cx, cy, radius, 0, 2 * Math.PI);
    ctx.strokeStyle = '#1a2040';
    ctx.lineWidth = lineWidth;
    ctx.stroke();

    if (score <= 0) return;

    // Conic gradient: starts at top, goes clockwise
    // 0% (0°) = top = blue, 25% (90°) = right = green, 50% (180°) = bottom = violet
    const grad = ctx.createConicGradient(-Math.PI / 2, cx, cy);
    grad.addColorStop(0, '#38bdf8');      // top = blue
    grad.addColorStop(0.25, '#00ff87');   // right = green
    grad.addColorStop(0.5, '#9b5de5');    // bottom = violet
    grad.addColorStop(1, '#38bdf8');      // full circle back to blue

    const startAngle = -Math.PI / 2;
    const endAngle = startAngle + (score / 100) * 2 * Math.PI;

    ctx.beginPath();
    ctx.arc(cx, cy, radius, startAngle, endAngle);
    ctx.strokeStyle = grad;
    ctx.lineWidth = lineWidth;
    ctx.lineCap = 'round';
    ctx.stroke();
  }, [score]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !triggered.current) {
          triggered.current = true;
          let s = 0;
          const t = setInterval(() => {
            s += 1;
            setScore(s);
            setBars(BARS.map(b => Math.min(b.value, Math.round((s / 86) * b.value))));
            if (s >= 86) clearInterval(t);
          }, 18);
        }
      },
      { threshold: 0.4 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className="flex flex-col items-center">
      {/* Score ring via Canvas with conic gradient */}
      <div className="relative w-48 h-48 mb-8">
        <canvas ref={canvasRef} width={192} height={192} className="absolute inset-0 w-full h-full" />
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="font-space font-black text-5xl text-white">{score}</span>
          <span className="text-xs text-white/30 uppercase tracking-widest font-medium mt-1">SCORE TRÏA</span>
        </div>
      </div>

      {/* Bars */}
      <div className="w-full max-w-sm space-y-4">
        {BARS.map((bar, i) => (
          <div key={bar.label}>
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm text-white/50 font-medium">{bar.label}</span>
              <span className="text-sm font-bold" style={{ color: bar.color }}>{bars[i]}/100</span>
            </div>
            <div className="h-2 bg-white/5 rounded-full overflow-hidden">
              <div
                className="h-full rounded-full transition-all"
                style={{
                  width: `${bars[i]}%`,
                  background: `linear-gradient(90deg, ${bar.color}, ${bar.color}88)`,
                  transition: 'width 0.05s linear',
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function ScoreSection() {
  return (
    <section className="relative py-32">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-2/3 h-px bg-gradient-to-r from-transparent via-electricblue/20 to-transparent" />
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-violet/5 rounded-full blur-[120px]" />
      </div>

      <div className="max-w-5xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-center">
          <ScrollReveal>
            <AnimatedScore />
          </ScrollReveal>

          <ScrollReveal delay={0.2}>
            <div>
              <h2 className="font-space font-black text-white mb-6 leading-tight sm:text-4xl" style={{ fontSize: 'clamp(26px, 6vw, 2.25rem)' }}>
                Le Score TRÏA n'est pas une note. <span className="text-cyan" style={{ whiteSpace: 'nowrap' }}>C'est un miroir.</span>
              </h2>
              <p className="text-white/40 text-lg leading-relaxed">
                Plus tu l'alimentes, plus il te reflète fidèlement. Chaque donnée que tu entres devient une fenêtre sur toi-même, tes forces, tes connexions cachées, et ce que tu peux améliorer dès aujourd'hui.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}