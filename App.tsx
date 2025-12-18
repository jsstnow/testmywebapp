
import React, { useEffect, useState } from 'react';
import Navbar from './components/Navbar.tsx';
import Hero from './components/Hero.tsx';
import Highlights from './components/Highlights.tsx';
import Facilities from './components/Facilities.tsx';
import UnitTypes from './components/UnitTypes.tsx';
import UnitDetailView from './components/UnitDetailView.tsx';
import Footer from './components/Footer.tsx';
import FloatingWA from './components/FloatingWA.tsx';
import { UnitType } from './constants.ts';

const App: React.FC = () => {
  const [selectedUnit, setSelectedUnit] = useState<UnitType | null>(null);

  useEffect(() => {
    const observerOptions = { threshold: 0.1 };
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
        }
      });
    }, observerOptions);

    const elements = document.querySelectorAll('.reveal');
    elements.forEach(el => observer.observe(el));

    return () => observer.disconnect();
  }, [selectedUnit]);

  return (
    <div className="relative min-h-screen bg-earth selection:bg-gold selection:text-white">
      {selectedUnit ? (
        <UnitDetailView 
          unit={selectedUnit} 
          onBack={() => setSelectedUnit(null)} 
        />
      ) : (
        <>
          <Navbar />
          <main>
            <Hero />
            <Highlights />
            <UnitTypes onSelectUnit={setSelectedUnit} />
            <Facilities />
          </main>
          <Footer />
        </>
      )}
      <FloatingWA />
    </div>
  );
};

export default App;
