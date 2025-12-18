
import React, { useState } from 'react';
import { AGENT_NAME, WHATSAPP_URL } from '../constants.ts';

const FloatingWA: React.FC = () => {
  const [showPopup, setShowPopup] = useState(true);

  return (
    <div className="fixed bottom-8 right-8 z-[100] flex flex-col items-end gap-5 pointer-events-none">
      {showPopup && (
        <div className="relative reveal active bg-white p-6 rounded-[2rem] shadow-2xl border border-slate-50 max-w-[280px] pointer-events-auto transition-all hover:scale-105 animate-fade-in">
          {/* Close Button */}
          <button 
            onClick={() => setShowPopup(false)}
            className="absolute top-4 right-5 text-slate-300 hover:text-navy transition-colors p-1"
            aria-label="Close notification"
          >
            <i className="fa-solid fa-xmark text-sm"></i>
          </button>

          <div className="flex items-center gap-3 mb-3">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
            </span>
            <p className="text-[10px] text-gold font-black uppercase tracking-[0.3em]">Agent Online</p>
          </div>
          <p className="text-[13px] text-slate-600 font-medium leading-relaxed pr-4">
            Halo, saya <span className="font-extrabold text-navy underline decoration-gold/30">{AGENT_NAME}</span>. Klik tombol di bawah untuk brosur & pricelist terbaru!
          </p>
        </div>
      )}

      <a 
        href={WHATSAPP_URL}
        className="relative pointer-events-auto group"
        aria-label="Chat on WhatsApp"
      >
        <div className="absolute inset-0 bg-green-500 rounded-[2rem] blur-2xl opacity-20 group-hover:opacity-40 transition-opacity"></div>
        <div className="relative w-20 h-20 bg-[#25D366] text-white rounded-[2rem] flex items-center justify-center shadow-2xl transform transition-all duration-500 group-hover:scale-110 group-hover:rotate-[360deg]">
          <i className="fa-brands fa-whatsapp text-5xl"></i>
          <span className="absolute -top-1 -right-1 w-6 h-6 bg-red-500 border-4 border-white rounded-full flex items-center justify-center shadow-lg">
            <span className="text-[11px] font-black text-white">1</span>
          </span>
        </div>
      </a>
    </div>
  );
};

export default FloatingWA;
