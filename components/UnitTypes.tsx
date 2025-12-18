
import React from 'react';
import { UNITS, WHATSAPP_URL, UnitType } from '../constants.ts';

interface Props {
  onSelectUnit: (unit: UnitType) => void;
}

const UnitTypes: React.FC<Props> = ({ onSelectUnit }) => {
  return (
    <section id="unit-types" className="py-32 bg-white scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-24 gap-8 reveal">
          <div className="max-w-2xl">
            <p className="text-gold font-black tracking-[0.3em] uppercase text-xs mb-5 italic">Collections</p>
            <h2 className="text-5xl md:text-7xl font-black text-navy leading-none">The Residences</h2>
            <p className="mt-8 text-slate-500 text-lg font-medium leading-relaxed">
              Arsitektur modern dengan sentuhan tropis yang elegan, menghadirkan hunian yang tidak hanya indah dipandang tetapi juga fungsional untuk keluarga Anda.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
          {UNITS.map((unit, idx) => (
            <div 
              key={unit.id} 
              className="reveal group flex flex-col bg-[#FAF9F6] rounded-[3rem] overflow-hidden border border-slate-100 shadow-sm hover:shadow-2xl hover:shadow-navy/5 transition-all duration-700" 
              style={{ transitionDelay: `${idx * 150}ms` }}
            >
              {/* Image Section */}
              <div className="relative aspect-[16/10] overflow-hidden">
                <img 
                  src={unit.image} 
                  alt={unit.name} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-[3s] ease-out"
                />
                <div className="absolute top-8 left-8">
                   <span className="px-6 py-2.5 bg-navy text-gold text-[10px] font-black uppercase tracking-widest rounded-full shadow-2xl border border-white/10">
                     {unit.badge}
                   </span>
                </div>
                <div className="absolute bottom-8 right-8">
                   <div className="px-8 py-4 bg-white/95 backdrop-blur-md rounded-2xl shadow-2xl border border-white/20">
                      <p className="text-2xl font-black text-navy leading-none mb-1">{unit.price}</p>
                      <p className="text-[9px] text-slate-500 font-bold uppercase tracking-widest">Starting Price</p>
                   </div>
                </div>
              </div>
              
              {/* Content Section */}
              <div className="p-10 flex flex-col">
                <div className="mb-10 flex justify-between items-start">
                  <div>
                    <h3 className="text-4xl font-black text-navy mb-3 font-serif italic">{unit.name}</h3>
                    <p className="text-gold font-bold text-[13px] tracking-[0.2em] uppercase">{unit.size}</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-6 mb-12">
                  {unit.mainSpecs.map((spec, sIdx) => (
                    <div key={sIdx} className="flex items-center gap-4 text-slate-700">
                      <div className="w-10 h-10 rounded-xl bg-gold/10 flex items-center justify-center flex-shrink-0 text-gold transition-colors group-hover:bg-gold group-hover:text-white">
                        {spec.includes('Bedroom') && <i className="fa-solid fa-bed text-sm"></i>}
                        {spec.includes('Bathroom') && <i className="fa-solid fa-bath text-sm"></i>}
                        {spec.includes('Floor') && <i className="fa-solid fa-stairs text-sm"></i>}
                        {spec.includes('VA') && <i className="fa-solid fa-bolt text-sm"></i>}
                      </div>
                      <span className="text-[12px] font-black uppercase tracking-widest">{spec}</span>
                    </div>
                  ))}
                </div>

                {/* Technical Specs Trigger - Now navigates to focused view */}
                <button 
                  onClick={() => onSelectUnit(unit)}
                  className="w-full text-center text-[11px] font-black transition-all flex items-center justify-center gap-3 mb-8 uppercase tracking-[0.2em] p-5 rounded-2xl border bg-white text-navy border-slate-200 hover:border-gold hover:shadow-lg hover:bg-navy hover:text-white"
                >
                  <i className="fa-solid fa-magnifying-glass-plus text-[10px]"></i>
                  LIHAT DETAIL & SPEK LENGKAP
                </button>

                <div className="mt-auto">
                  <a 
                    href={WHATSAPP_URL}
                    className="w-full flex items-center justify-center gap-5 py-6 bg-navy text-white rounded-[1.5rem] font-black text-xs transition-all hover:bg-gold hover:text-navy hover:shadow-[0_20px_50px_rgba(212,175,55,0.4)] group/btn relative overflow-hidden"
                  >
                    <div className="absolute inset-0 bg-white/10 translate-y-full group-hover/btn:translate-y-0 transition-transform duration-500"></div>
                    <span className="relative z-10 tracking-[0.2em]">AMBIL PROMO MEI</span>
                    <i className="fa-brands fa-whatsapp text-2xl relative z-10 group-hover/btn:rotate-[360deg] transition-transform duration-700"></i>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default UnitTypes;
