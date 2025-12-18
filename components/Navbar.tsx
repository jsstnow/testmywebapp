
import React, { useState, useEffect } from 'react';
import { THEME, AGENT_NAME } from '../constants.ts';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Highlights', href: '#highlights' },
    { name: 'Unit', href: '#unit-types' },
    { name: 'Fasilitas', href: '#facilities' },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);
    if (element) {
      const offset = 80; // Adjust for fixed navbar height
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
      setIsOpen(false);
    }
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-[60] transition-all duration-700 ${
      scrolled ? 'h-16 glass-nav shadow-sm border-b border-navy/5' : 'h-24 bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 h-full">
        <div className="flex justify-between items-center h-full">
          <a href="#" className="flex items-center gap-3 group">
            <div className={`w-11 h-11 ${THEME.NAVY} flex items-center justify-center rounded-xl transition-all group-hover:rotate-6 shadow-xl shadow-navy/20`}>
                <span className="text-white font-bold text-xl italic">BR</span>
            </div>
            <div className="hidden sm:block">
                <h1 className={`text-xl font-black tracking-tight leading-none transition-colors ${scrolled ? 'text-navy' : 'text-white'}`}>BALI RESORT</h1>
                <p className={`text-[9px] tracking-[0.4em] font-black uppercase transition-colors ${scrolled ? 'text-gold' : 'text-gold-light'}`}>Tangerang</p>
            </div>
          </a>
          
          <div className="hidden md:flex items-center space-x-12">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                onClick={(e) => handleNavClick(e, link.href)}
                className={`text-[11px] font-black uppercase tracking-[0.2em] transition-all hover:text-gold cursor-pointer ${
                  scrolled ? 'text-slate-600' : 'text-white/90'
                }`}
              >
                {link.name}
              </a>
            ))}
            
            <div className={`flex items-center gap-3 px-6 py-3 rounded-2xl border transition-all ${
              scrolled 
              ? 'border-navy/10 text-navy bg-navy/5' 
              : 'border-white/20 text-white bg-white/10 backdrop-blur-md'
            }`}>
              <span className="text-[10px] font-bold uppercase tracking-widest opacity-60">Rep:</span>
              <span className="text-[11px] font-black tracking-widest text-gold">{AGENT_NAME}</span>
            </div>
          </div>

          <div className="flex md:hidden items-center">
            <button 
              onClick={() => setIsOpen(!isOpen)}
              className={`p-2 transition-colors ${scrolled ? 'text-navy' : 'text-white'}`}
            >
              <i className={`fa-solid ${isOpen ? 'fa-xmark' : 'fa-bars-staggered'} text-2xl`}></i>
            </button>
          </div>
        </div>
      </div>

      <div className={`fixed inset-0 z-[-1] bg-earth transition-all duration-700 md:hidden flex items-center justify-center ${
        isOpen ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-full pointer-events-none'
      }`}>
        <div className="flex flex-col items-center space-y-12">
          {navLinks.map((link, i) => (
            <a 
              key={link.name} 
              href={link.href} 
              onClick={(e) => handleNavClick(e, link.href)}
              className="text-5xl font-black text-navy hover:text-gold transition-all italic font-serif cursor-pointer"
            >
              {link.name}
            </a>
          ))}
          <div className={`px-10 py-8 ${THEME.NAVY} text-white rounded-[2.5rem] shadow-2xl text-center`}>
             <p className="text-[10px] uppercase tracking-widest mb-3 opacity-60 font-black">Marketing Partner</p>
             <p className="text-3xl font-black italic font-serif text-gold">{AGENT_NAME}</p>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
