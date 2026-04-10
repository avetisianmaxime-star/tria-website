import React, { useRef, useEffect, useState } from 'react';

const DASHBOARD = 'https://media.base44.com/images/public/69c16dc316407f69cced1e39/e7ae53968_TRIA_Dashboard_AppStore.png';

export default function HeroPhone({ large = false }) {
  const ref = useRef(null);
  const [rot, setRot] = useState({ x: 3, y: -6 });

  useEffect(() => {
    const onMove = (e) => {
      if (!ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      setRot({
        x: ((cy - e.clientY) / rect.height) * 12,
        y: ((e.clientX - cx) / rect.width) * 16,
      });
    };
    window.addEventListener('mousemove', onMove);
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  return (
    <div ref={ref} style={{ perspective: '1000px' }} className="relative">
      {/* Glow ring */}
      <div className="absolute -inset-10 bg-gradient-to-br from-cyan/15 via-violet/10 to-neongreen/15 rounded-full blur-3xl animate-pulse" style={{ animationDuration: '4s' }} />

      <div
        className="animate-float relative"
        style={{
          transform: `rotateX(${rot.x}deg) rotateY(${rot.y}deg)`,
          transition: 'transform 0.4s cubic-bezier(0.23,1,0.32,1)',
          transformStyle: 'preserve-3d',
        }}
      >
        {/* Phone shell */}
        <div className={`relative ${large ? 'w-[300px] h-[620px]' : 'w-[270px] h-[560px]'} rounded-[44px] shadow-2xl shadow-cyan/10`}
          style={{ background: 'linear-gradient(145deg, #3a3a4a, #1a1a2a)' }}
        >
          {/* Inner screen */}
          <div className="absolute inset-[3px] rounded-[42px] overflow-hidden bg-[#0a0f1e]">
            {/* Notch */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-28 h-7 bg-black rounded-b-2xl z-10" />
            <img
              src={DASHBOARD}
              alt="TRIA Dashboard"
              className="w-full h-full object-cover object-top"
            />
          </div>

          {/* Side button */}
          <div className="absolute -right-[3px] top-24 w-[4px] h-16 bg-gray-600 rounded-r-full" />
          <div className="absolute -left-[3px] top-20 w-[4px] h-10 bg-gray-600 rounded-l-full" />
          <div className="absolute -left-[3px] top-32 w-[4px] h-10 bg-gray-600 rounded-l-full" />
        </div>
      </div>
    </div>
  );
}