import React, { useState } from 'react';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import VisionMission from './components/VisionMission';
import About from './components/About';
import Statistics from './components/Statistics';
import Programs from './components/Programs';
import Support from './components/Support';
import Footer from './components/Footer';

function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white overflow-x-hidden">
      <Navigation mobileMenuOpen={mobileMenuOpen} setMobileMenuOpen={setMobileMenuOpen} />
      <Hero />
      <VisionMission />
      <About />
      <Statistics />
      <Programs />
      <Support />
      <Footer />
    </div>
  );
}

export default App;