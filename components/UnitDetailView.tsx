
import React, { useEffect } from 'react';
import { UnitType, WHATSAPP_URL, AGENT_NAME, AGENT_PHONE_FORMATTED, THEME } from '../constants';

interface Props {
  unit: UnitType;
  onBack: () => void;
}

const UnitDetailView: React.FC<Props> = ({ unit, onBack }) => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const unitWaUrl = `https://wa.me/6281293465066?text=Halo%20Arena,%20saya%20tertarik%20dengan%20unit%20${unit.name}%20di%20Bali%20Resort%20Tangerang.%20Boleh%20minta%20info%20cicilan%20dan%20ketersediaan%20unit?`;

  return (
    <div className="min-h-screen bg-white animate-fade-in">
      {/* Navigation Header */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass-nav h-20 border-b border-navy/5 px-6">
        <div className="max-w-7xl mx-auto h-full flex items-center justify-between">
          <button 
            onClick={onBack}
            className="flex items-center gap-3 text-navy font-black text-xs tracking-widest uppercase hover:text-gold transition-colors group"
          >
            <i className="fa-solid fa-arrow-left transition-transform group-hover:-translate-x-1"></i>
            Kembali
          </button>
          <div className="hidden sm:flex items-center gap-4">
             <span className="text-[10px] font-black uppercase tracking-widest text-gold">{unit.badge}</span>
             <h1 className="text-xl font-black text-navy italic font-serif">{unit.name}</h1>
          </div>
          <a 
            href={unitWaUrl}
            className="bg-navy text-white px-6 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-gold transition-colors"
          >
            Tanya Stok
          </a>
        </div>
      </nav>

      <main className="pt-20">
        {/* Hero Section */}
        <div className="relative h-[60vh] md:h-[75vh] w-full overflow-hidden">
          <img 
            src={unit.image} 
            alt={unit.name} 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent"></div>
          
          <div className="absolute bottom-0 left-0 right-0 p-6 md:p-12">
            <div className="max-w-7xl mx-auto">
              <span className="inline-block px-5 py-2 bg-gold text-navy text-[10px] font-black uppercase tracking-[0.2em] rounded-full mb-6">
                {unit.badge}
              </span>
              <h2 className="text-5xl md:text-8xl font-black text-navy mb-4 font-serif italic">{unit.name}</h2>
              <p className="text-xl md:text-2xl text-navy/60 font-medium uppercase tracking-widest">{unit.size}</p>
            </div>
          </div>
        </div>

        {/* Spesifikasi & Denah Unit Section */}
        <section className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-6 md:px-12">
            <h2 className="text-4xl md:text-7xl font-black text-navy/90 mb-16 font-serif">Spesifikasi</h2>
            
            {/* Iconic Stats Row - Matching Screenshot Style */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-12 mb-24 max-w-4xl">
               {/* Kamar Tidur */}
               <div className="flex items-center gap-8">
                  <div className="w-20 h-20 flex-shrink-0 flex items-center justify-center">
                    <img src="https://img.icons8.com/ios/100/D4AF37/bed.png" className="w-full h-full object-contain opacity-80" alt="Icon Kamar Tidur" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-5xl font-black text-navy/80 leading-tight">{unit.bedrooms}</span>
                    <p className="text-slate-500 font-bold text-base whitespace-nowrap">Kamar Tidur</p>
                  </div>
               </div>

               {/* Kamar Mandi */}
               <div className="flex items-center gap-8">
                  <div className="w-20 h-20 flex-shrink-0 flex items-center justify-center">
                    <img src="https://img.icons8.com/ios/100/D4AF37/bathtub.png" className="w-full h-full object-contain opacity-80" alt="Icon Kamar Mandi" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-5xl font-black text-navy/80 leading-tight">{unit.bathrooms}</span>
                    <p className="text-slate-500 font-bold text-base whitespace-nowrap">Kamar Mandi</p>
                  </div>
               </div>

               {/* Carport */}
               <div className="flex items-center gap-8">
                  <div className="w-20 h-20 flex-shrink-0 flex items-center justify-center">
                    <img src="https://img.icons8.com/ios/100/D4AF37/garage.png" className="w-full h-full object-contain opacity-80" alt="Icon Carport" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-5xl font-black text-navy/80 leading-tight">{unit.carport}</span>
                    <p className="text-slate-500 font-bold text-base whitespace-nowrap">Carport</p>
                  </div>
               </div>
            </div>

            {/* Floor Plan Images Layout - Matching Screenshot Gray Bar */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
               {unit.floorPlans.map((plan, idx) => (
                 <div key={idx} className="group relative flex flex-col">
                    <div className="bg-white border border-slate-100 p-8 min-h-[500px] flex items-center justify-center overflow-hidden">
                       <img 
                          src={plan} 
                          alt={`Denah Lantai ${idx + 1}`} 
                          className="max-w-full max-h-[600px] object-contain group-hover:scale-[1.02] transition-transform duration-700" 
                        />
                    </div>
                    {/* The Gray Magnifying Glass Footer Bar from Screenshot */}
                    <div className="bg-[#E5E5E5] px-6 py-4 flex justify-between items-center">
                       <span className="text-slate-600 font-bold uppercase tracking-widest text-sm">LANTAI {idx + 1}</span>
                       <div className="w-10 h-10 flex items-center justify-center text-slate-500 hover:text-navy cursor-zoom-in transition-colors">
                          <i className="fa-solid fa-magnifying-glass-plus text-xl"></i>
                       </div>
                    </div>
                 </div>
               ))}
            </div>
          </div>
        </section>

        {/* Existing Content Section - Repurposed for Tech Specs & Agent */}
        <div className="max-w-7xl mx-auto px-6 md:px-12 mt-20 mb-32">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-20">
            {/* Left Column: Description */}
            <div className="lg:col-span-7">
              <div className="mb-16">
                <h3 className="text-sm font-black text-gold uppercase tracking-[0.4em] mb-8">Informasi Unit</h3>
                <p className="text-2xl md:text-3xl font-medium text-slate-700 leading-relaxed mb-12">
                  {unit.description}
                </p>
              </div>

              {/* Price CTA */}
              <div className="bg-[#FAF9F6] p-10 md:p-16 rounded-[3rem] border border-slate-100 flex flex-col md:flex-row items-center justify-between gap-10">
                <div>
                  <p className="text-[11px] text-slate-400 font-black uppercase tracking-[0.3em] mb-2">Penawaran Eksklusif</p>
                  <p className="text-4xl md:text-6xl font-black text-navy mb-2">{unit.price}</p>
                  <p className="text-sm text-gold font-bold italic">*Harga dapat berubah sewaktu-waktu</p>
                </div>
                <a 
                  href={unitWaUrl}
                  className="w-full md:w-auto px-12 py-6 bg-navy text-white rounded-2xl font-black tracking-widest text-xs hover:bg-gold transition-all hover:shadow-2xl hover:shadow-gold/20 flex items-center justify-center gap-4"
                >
                  DAPATKAN PRICELIST
                  <i className="fa-solid fa-download"></i>
                </a>
              </div>
            </div>

            {/* Right Column: Full Technical Specs */}
            <div className="lg:col-span-5">
              <div className="bg-navy p-10 md:p-14 rounded-[3rem] text-white shadow-2xl">
                <h3 className="text-gold font-black text-xs uppercase tracking-[0.4em] mb-12 italic text-center">Material Bangunan</h3>
                <ul className="space-y-6">
                  {unit.techSpecs.map((spec, i) => (
                    <li key={i} className="flex justify-between items-start gap-10 border-b border-white/10 pb-4 last:border-0 group">
                      <span className="text-[10px] font-black uppercase tracking-widest opacity-40 group-hover:opacity-100 transition-opacity">
                        {spec.split(':')[0]}
                      </span>
                      <span className="text-[11px] font-black text-right group-hover:text-gold transition-colors">
                        {spec.split(':')[1] || 'Premium Quality'}
                      </span>
                    </li>
                  ))}
                </ul>
                <div className="mt-12 pt-8 border-t border-white/10 text-center">
                  <p className="text-[9px] text-white/30 font-bold uppercase tracking-[0.2em]">Material pilihan berkualitas tinggi <br/> standar MAS Group</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Agent Section */}
        <section className="bg-navy py-24 px-6 overflow-hidden relative">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-gold to-transparent"></div>
          <div className="max-w-4xl mx-auto text-center">
            <p className="text-gold font-black text-[10px] uppercase tracking-[0.5em] mb-8 italic">Ready to make a move?</p>
            <h3 className="text-white text-4xl md:text-6xl font-black mb-12 leading-tight">Konsultasi Unit <br/> Bersama {AGENT_NAME}</h3>
            
            <div className="flex flex-col md:flex-row items-center justify-center gap-12 mb-16">
              <div className="relative group">
                <div className="w-32 h-32 rounded-3xl overflow-hidden bg-white/10 p-1 border border-white/20 group-hover:border-gold transition-colors shadow-2xl">
                   <img src={`https://ui-avatars.com/api/?name=${AGENT_NAME}&background=D4AF37&color=002B5B&bold=true&size=128`} alt={AGENT_NAME} className="w-full h-full object-cover rounded-2xl" />
                </div>
                <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-green-500 border-4 border-navy rounded-full"></div>
              </div>
              <div className="text-center md:text-left">
                 <p className="text-gold font-black text-2xl mb-1 italic font-serif">{AGENT_NAME}</p>
                 <p className="text-white/60 text-[11px] font-black uppercase tracking-widest mb-4">Official Marketing Partner</p>
                 <p className="text-white/80 max-w-sm text-sm font-medium leading-relaxed">
                   Dapatkan simulasi cicilan khusus unit <span className="text-gold font-bold">{unit.name}</span> dan update ketersediaan terbaru hari ini.
                 </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a 
                href={unitWaUrl}
                className="flex items-center justify-center gap-4 px-12 py-6 bg-gold text-navy rounded-2xl font-black tracking-widest text-xs hover:scale-105 transition-all shadow-xl shadow-gold/20"
              >
                <i className="fa-brands fa-whatsapp text-2xl"></i>
                CHAT {AGENT_NAME} SEKARANG
              </a>
              <button 
                onClick={onBack}
                className="flex items-center justify-center gap-4 px-10 py-6 bg-white/10 border border-white/20 text-white rounded-2xl font-black tracking-widest text-xs hover:bg-white/20 transition-all"
              >
                LIHAT UNIT LAIN
              </button>
            </div>
            
            <p className="mt-12 text-white/30 text-[9px] font-black uppercase tracking-widest">
              Available via WhatsApp & Phone: {AGENT_PHONE_FORMATTED}
            </p>
          </div>
        </section>
      </main>

      <footer className="bg-white py-12 px-6 border-t border-slate-100 text-center">
        <div className="flex flex-col items-center gap-6">
           <div className="w-10 h-10 bg-navy text-white flex items-center justify-center rounded-lg font-black text-sm italic">BR</div>
           <p className="text-navy/30 font-black text-[9px] uppercase tracking-[0.5em]">
             Bali Resort Tangerang x {AGENT_NAME} &copy; 2024
           </p>
        </div>
      </footer>
    </div>
  );
};

export default UnitDetailView;
