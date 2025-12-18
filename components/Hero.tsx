
import React from 'react';
import { AGENT_NAME, WHATSAPP_URL, THEME } from '../constants';

const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background with subtle zoom */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1549144511-f099e773c147?auto=format&fit=crop&q=80&w=2400" 
          alt="Bali Resort Luxury" 
          className="w-full h-full object-cover animate-[pulse_30s_infinite_alternate]"
        />
        {/* Multilayered Gradient Overlay for better readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-navy-900/70 via-navy-900/40 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#FAF9F6]"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 pt-24 pb-32 flex flex-col items-center lg:items-start text-center lg:text-left">
        <div className="inline-flex items-center gap-3 px-6 py-2 bg-white/10 backdrop-blur-xl border border-white/20 rounded-full mb-10 transition-transform hover:scale-105 cursor-default">
          <span className="w-2.5 h-2.5 bg-gold rounded-full animate-ping"></span>
          <span className="text-[11px] font-extrabold text-white tracking-[0.4em] uppercase">Private Paradise in Tangerang</span>
        </div>
        
        <h1 className="text-6xl md:text-8xl lg:text-[10rem] font-black mb-8 leading-[0.85] text-white italic">
          Island <br /> 
          <span className="text-gold font-serif not-italic">Legacy</span>
        </h1>
        
        <p className="max-w-2xl text-lg md:text-2xl text-white/90 mb-14 font-medium leading-relaxed">
          Experience the pinnacle of Balinese-inspired modern living. <br className="hidden md:block"/> 
          A sanctuary designed for those who seek tranquility without compromise.
        </p>

        <div className="flex flex-col sm:flex-row gap-6 items-center">
          <a 
            href={WHATSAPP_URL}
            className={`group relative flex items-center justify-center gap-5 px-14 py-6 ${THEME.GOLD_BG} hover:bg-gold-dark text-navy font-black rounded-2xl transition-all transform hover:-translate-y-1.5 shadow-[0_20px_40px_rgba(212,175,55,0.3)]`}
          >
            <i className="fa-brands fa-whatsapp text-2xl group-hover:rotate-12 transition-transform"></i>
            <span className="tracking-wider uppercase">Ambil Promo</span>
          </a>
          <a 
            href="#unit-types"
            className="flex items-center justify-center gap-4 px-12 py-6 bg-white/5 hover:bg-white/10 backdrop-blur-md border border-white/30 text-white font-black rounded-2xl transition-all hover:border-white/60"
          >
            EXPLORE UNITS
          </a>
        </div>

        <div className="mt-24 grid grid-cols-2 md:grid-cols-4 gap-12 lg:gap-20">
          {[
            { label: 'Cicilan KPR', val: '5jt-an', sub: 'Mulai dari' },
            { label: 'Booking Fee', val: '2jt', sub: 'Hanya' },
            { label: 'Fasilitas', val: '15+', sub: 'World Class' },
            { label: 'Legalitas', val: 'SHM', sub: 'Terjamin' }
          ].map((stat, i) => (
            <div key={i} className="text-left group border-l border-white/20 pl-6">
              <p className="text-xs text-gold font-black uppercase tracking-[0.2em] mb-1 opacity-80">{stat.label}</p>
              <p className="text-3xl font-black text-white group-hover:text-gold transition-colors">{stat.val}</p>
              <p className="text-[10px] text-white/50 font-bold uppercase tracking-widest mt-1">{stat.sub}</p>
            </div>
          ))}
        </div>
      </div>
      
      {/* Dynamic Scroll Indicator - Moved to left side to avoid overlapping with text */}
      <div className="absolute bottom-24 left-8 lg:left-12 hidden sm:flex flex-col items-center gap-6 group opacity-30 hover:opacity-100 transition-all duration-700">
        <span className="text-[8px] font-black tracking-[0.8em] text-white/60 uppercase [writing-mode:vertical-lr] rotate-180">SCROLL TO DISCOVER</span>
        <div className="w-px h-24 bg-gradient-to-b from-gold to-transparent relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full bg-white animate-[scroll-indicator_2.5s_infinite]"></div>
        </div>
      </div>

      <style>{`
        @keyframes scroll-indicator {
          0% { transform: translateY(-100%); }
          100% { transform: translateY(100%); }
        }
      `}</style>
    </section>
  );
};

export default Hero;
