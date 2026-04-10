import React from 'react';

const LOGO = 'https://media.base44.com/images/public/69c16dc316407f69cced1e39/810eaaecf_LOGOTRIA.png';

export default function Footer() {
  return (
    <footer className="relative border-t border-white/5 py-10">
      <div className="max-w-7xl mx-auto px-6 flex flex-col items-center gap-5 text-center">
        <div className="flex flex-col items-center gap-2">
          <img src={LOGO} alt="TRIA" className="w-[72px] h-[72px] rounded-xl" />
          <span className="font-space font-bold tracking-wider text-white" style={{ fontSize: '28px' }}>
            TR<span className="text-cyan">Ï</span>A
          </span>
          <p style={{ fontSize: '16px', color: 'rgba(255,255,255,0.70)' }}>Ton mental, ton corps, ton argent.</p>
          <a href="https://tria-app.carrd.co" target="_blank" rel="noopener noreferrer" style={{ fontSize: '14px', color: 'rgba(255,255,255,0.40)', marginTop: '8px' }} className="hover:text-cyan transition-colors">
            Politique de confidentialité
          </a>
        </div>

        <div className="w-full border-t border-white/5 pt-6">
          <p style={{ fontSize: '12px', color: 'rgba(255,255,255,0.30)' }}>© 2026 TRÏA. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  );
}