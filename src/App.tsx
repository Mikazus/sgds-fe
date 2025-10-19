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
<<<<<<< HEAD
    <div className="">
=======
    <div className="min-h-screen bg-white overflow-x-hidden">
>>>>>>> 84f5d73cf25e4406f84245b7643421fea5544690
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