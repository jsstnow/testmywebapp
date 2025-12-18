
import React from 'react';
import { AGENT_NAME, AGENT_PHONE_FORMATTED, WHATSAPP_URL, THEME } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-navy-900 text-white py-32 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="flex flex-col lg:flex-row justify-between gap-20">
          <div className="lg:max-w-lg">
            <div className="flex items-center gap-4 mb-10 group cursor-pointer">
              <div className={`w-14 h-14 ${THEME.GOLD_BG} flex items-center justify-center rounded-2xl shadow-xl shadow-gold/20 group-hover:scale-105 transition-transform`}>
                  <span className="text-navy font-black text-3xl italic">BR</span>
              </div>
              <div>
                <h2 className="text-2xl font-black tracking-tight leading-none">BALI RESORT</h2>
                <p className="text-[10px] tracking-[0.4em] font-black uppercase text-gold mt-1">Tangerang Official</p>
              </div>
            </div>
            
            <p className="text-slate-400 mb-12 text-lg leading-relaxed font-light">
              A masterpiece residential developed by MAS Group. Combining timeless Balinese serenity with contemporary luxury convenience.
            </p>

            <div className="space-y-6">
              <div className="flex gap-6 items-start">
                <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center flex-shrink-0">
                    <i className="fa-solid fa-location-dot text-gold"></i>
                </div>
                <div>
                  <p className="font-bold text-white uppercase text-xs tracking-widest mb-1">Marketing Gallery</p>
                  <p className="text-slate-400 text-sm font-medium">Jl. Raya Mauk KM 10, Tangerang, Banten 15520.</p>
                </div>
              </div>
              <div className="flex gap-6 items-start">
                <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center flex-shrink-0">
                    <i className="fa-solid fa-clock text-gold"></i>
                </div>
                <div>
                  <p className="font-bold text-white uppercase text-xs tracking-widest mb-1">Visiting Hours</p>
                  <p className="text-slate-400 text-sm font-medium">Daily 09:00 AM - 06:00 PM</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white p-12 rounded-[3rem] shadow-2xl lg:w-full lg:max-w-md transform lg:-translate-y-12">
            <p className="text-gold font-black text-[11px] uppercase tracking-[0.3em] mb-6 italic">Inquiry Center</p>
            <h3 className="text-4xl font-black mb-10 text-navy leading-tight">Secure Your <br/>Private Viewing</h3>
            
            <div className="flex items-center gap-5 mb-12 p-5 bg-navy/5 rounded-3xl border border-navy/5 hover:border-gold/30 transition-all cursor-default group">
              <div className="relative">
                <div className="w-20 h-20 rounded-2xl overflow-hidden bg-navy group-hover:scale-105 transition-transform shadow-lg shadow-navy/20">
                  <img src="https://ui-avatars.com/api/?name=Arena&background=002B5B&color=D4AF37&bold=true" alt={AGENT_NAME} className="w-full h-full object-cover" />
                </div>
                <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-green-500 border-4 border-white rounded-full"></div>
              </div>
              <div>
                <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest">Marketing Partner</p>
                <p className="text-2xl font-black text-navy">{AGENT_NAME}</p>
              </div>
            </div>

            <a 
              href={WHATSAPP_URL}
              className={`w-full flex items-center justify-center gap-4 py-6 ${THEME.GOLD_BG} hover:bg-gold-dark text-navy font-black rounded-2xl transition-all transform hover:scale-[1.02] shadow-xl shadow-gold/20 mb-6`}
            >
              <i className="fa-brands fa-whatsapp text-2xl"></i>
              <span className="tracking-widest">{AGENT_PHONE_FORMATTED}</span>
            </a>
            
            <p className="text-center text-[10px] text-slate-400 font-bold uppercase tracking-[0.2em] leading-relaxed">
              *Exclusive discounts available for direct online booking
            </p>
          </div>
        </div>

        <div className="mt-32 pt-12 border-t border-white/5 text-center">
          <p className="text-slate-500 text-[10px] font-bold uppercase tracking-[0.3em]">&copy; 2024 MAS Group Development. Exclusive Agent: {AGENT_NAME}</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
