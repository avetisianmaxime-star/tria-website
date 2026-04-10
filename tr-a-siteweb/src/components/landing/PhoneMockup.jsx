import React, { useRef, useEffect, useState } from 'react';

export default function PhoneMockup() {
  const containerRef = useRef(null);
  const [rotation, setRotation] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const rotateY = ((e.clientX - centerX) / rect.width) * 15;
      const rotateX = ((centerY - e.clientY) / rect.height) * 10;
      setRotation({ x: rotateX, y: rotateY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div ref={containerRef} className="relative" style={{ perspective: '1200px' }}>
      <div
        className="relative animate-float"
        style={{
          transform: `rotateX(${rotation.x}deg) rotateY(${rotation.y}deg)`,
          transition: 'transform 0.3s ease-out',
          transformStyle: 'preserve-3d',
        }}
      >
        {/* Glow behind phone */}
        <div className="absolute -inset-8 bg-gradient-to-br from-cyan/20 via-violet/15 to-neongreen/20 rounded-[60px] blur-3xl opacity-60" />
        
        {/* Phone frame */}
        <div className="relative w-[280px] md:w-[300px] h-[570px] md:h-[610px] rounded-[50px] bg-gradient-to-b from-gray-700 to-gray-900 p-[3px] shadow-2xl shadow-cyan/10">
          <div className="w-full h-full rounded-[48px] bg-darkbg overflow-hidden relative">
            {/* Notch */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-7 bg-black rounded-b-2xl z-10" />
            
            {/* Screen content */}
            <div className="w-full h-full bg-gradient-to-b from-darkbg via-[#0d1428] to-darkbg flex flex-col items-center justify-center p-8">
              <div className="text-center">
                <div className="font-space font-bold text-3xl text-white mb-2 tracking-wider">
                  TR<span className="text-cyan">Ï</span>A
                </div>
                <div className="w-16 h-1 bg-gradient-to-r from-cyan via-violet to-neongreen rounded-full mx-auto mb-6" />
                
                {/* Score circle */}
                <div className="relative w-32 h-32 mx-auto mb-6">
                  <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r="42" stroke="#1a2040" strokeWidth="6" fill="none" />
                    <circle
                      cx="50" cy="50" r="42"
                      stroke="url(#scoreGradient)"
                      strokeWidth="6"
                      fill="none"
                      strokeLinecap="round"
                      strokeDasharray="264"
                      strokeDashoffset="66"
                    />
                    <defs>
                      <linearGradient id="scoreGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#00f5d4" />
                        <stop offset="50%" stopColor="#9b5de5" />
                        <stop offset="100%" stopColor="#00ff87" />
                      </linearGradient>
                    </defs>
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-2xl font-bold text-white font-space">78</span>
                    <span className="text-[10px] text-white/40 uppercase tracking-wider">Score</span>
                  </div>
                </div>

                {/* Mini stat bars */}
                <div className="space-y-3 w-full">
                  <div className="flex items-center gap-3">
                    <span className="text-xs text-white/40 w-14 text-left">Mental</span>
                    <div className="flex-1 h-2 bg-white/5 rounded-full overflow-hidden">
                      <div className="h-full w-4/5 bg-gradient-to-r from-cyan to-cyan/60 rounded-full" />
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-xs text-white/40 w-14 text-left">Corps</span>
                    <div className="flex-1 h-2 bg-white/5 rounded-full overflow-hidden">
                      <div className="h-full w-3/5 bg-gradient-to-r from-neongreen to-neongreen/60 rounded-full" />
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-xs text-white/40 w-14 text-left">Argent</span>
                    <div className="flex-1 h-2 bg-white/5 rounded-full overflow-hidden">
                      <div className="h-full w-[70%] bg-gradient-to-r from-violet to-violet/60 rounded-full" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}