
import React from 'react';
import { THEME } from '../constants';

const facilities = [
  { name: "One Gate System", icon: "fa-shield-halved" },
  { name: "Smart Door Lock", icon: "fa-key" },
  { name: "Club House & Pool", icon: "fa-person-swimming" },
  { name: "Thematic Park", icon: "fa-leaf" },
  { name: "Sport Facility", icon: "fa-volleyball" },
  { name: "Playground", icon: "fa-child-reaching" }
];

const Facilities: React.FC = () => {
  return (
    <section id="facilities" className={`py-32 bg-navy text-white overflow-hidden relative scroll-mt-20`}>
      {/* Subtle Texture/Pattern Overlay */}
      <div className="absolute inset-0 opacity-5 pointer-events-none">
          <div className="w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="reveal">
            <p className="text-gold font-black tracking-[0.4em] uppercase text-xs mb-6 italic">Masterplan</p>
            <h2 className="text-5xl md:text-7xl font-black mb-10 leading-[1.1]">Elite Lifestyle <br/>Facilities</h2>
            <p className="text-slate-300 mb-12 text-lg md:text-xl leading-relaxed font-light">
              Your home extends far beyond your walls. We provide an ecosystem for health, social interaction, and mental well-being.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {facilities.map((fac, idx) => (
                <div key={idx} className="flex items-center gap-5 bg-white/5 p-6 rounded-2xl border border-white/10 hover:bg-white/10 transition-colors group">
                  <div className={`w-12 h-12 flex-shrink-0 flex items-center justify-center rounded-xl bg-gold/10 text-gold group-hover:bg-gold group-hover:text-navy transition-all`}>
                    <i className={`fa-solid ${fac.icon} text-xl`}></i>
                  </div>
                  <span className="font-bold text-sm tracking-wide uppercase">{fac.name}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="relative reveal reveal-delay-2">
            <div className="aspect-[4/5] md:aspect-square rounded-[3rem] overflow-hidden shadow-[0_50px_100px_rgba(0,0,0,0.5)] transform lg:rotate-3 hover:rotate-0 transition-transform duration-700">
              <img 
                src="https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&q=80&w=1400" 
                alt="Luxury Pool Facility" 
                className="w-full h-full object-cover transition-transform duration-[5s] hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy/60 to-transparent"></div>
            </div>
            {/* Decoration Floating Card */}
            <div className="absolute -bottom-8 -left-8 bg-white p-10 rounded-[2rem] shadow-2xl hidden md:block group hover:-translate-y-2 transition-transform">
              <div className="flex items-center gap-4 mb-4">
                 <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                 <p className="text-[10px] text-gold font-black uppercase tracking-[0.2em]">Ready to Use</p>
              </div>
              <p className="text-navy font-black text-2xl italic font-serif">Clubhouse Ready</p>
              <p className="text-slate-500 text-xs mt-2 font-medium">Join our growing community today.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Facilities;
