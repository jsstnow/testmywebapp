
import React from 'react';
import { THEME } from '../constants';

const highlights = [
  {
    icon: "fa-solid fa-gem",
    title: "Premium Architecture",
    desc: "Designed by renowned architects focusing on Balinese modernism and tropical efficiency."
  },
  {
    icon: "fa-solid fa-leaf",
    title: "Eco-Conscious Living",
    desc: "A lush green ecosystem with integrated rainwater harvesting and native tropical landscaping."
  },
  {
    icon: "fa-solid fa-shield-heart",
    title: "Peace of Mind",
    desc: "Advanced 24/7 security perimeter, biometric access, and integrated CCTV surveillance."
  },
  {
    icon: "fa-solid fa-star",
    title: "Strategic Heritage",
    desc: "Situated in the most rapid growth corridor of Tangerang with easy toll and airport access."
  }
];

const Highlights: React.FC = () => {
  return (
    <section id="highlights" className="py-32 bg-earth scroll-mt-20">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="max-w-3xl mb-24 reveal">
          <p className="text-gold font-black tracking-[0.4em] uppercase text-xs mb-6 italic">The Philosophy</p>
          <h2 className="text-5xl md:text-8xl font-black text-navy leading-[1] mb-10">Why Choose <br/>Bali Resort?</h2>
          <p className="text-slate-500 text-lg md:text-xl font-medium leading-relaxed">
            We don't just build houses; we craft sanctuaries. Every detail is a dialogue between tradition and innovation.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {highlights.map((item, idx) => (
            <div 
              key={idx} 
              className={`reveal reveal-delay-${idx % 3} bg-white p-12 rounded-[3rem] shadow-[0_10px_40px_rgba(0,0,0,0.02)] hover:shadow-2xl hover:shadow-navy/10 transition-all duration-700 group border border-slate-100 flex flex-col`}
            >
              <div className={`w-16 h-16 ${THEME.NAVY} rounded-2xl flex items-center justify-center mb-10 group-hover:scale-110 group-hover:-rotate-6 transition-all shadow-xl shadow-navy/20`}>
                <i className={`${item.icon} text-gold text-2xl`}></i>
              </div>
              <h3 className="text-2xl font-black mb-6 text-navy font-serif italic">{item.title}</h3>
              <p className="text-slate-500 leading-relaxed text-sm font-medium opacity-80 group-hover:opacity-100 transition-opacity">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Highlights;
