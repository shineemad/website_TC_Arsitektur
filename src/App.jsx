import React, { useState, useEffect, useRef } from 'react';
import Lenis from 'lenis';
import Loader from './components/Loader';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Works from './components/Works';
import Footer from './components/Footer';

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const lenis = new Lenis({
      lerp: 0.05,
      smoothWheel: true,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <>
      <Loader onComplete={() => setLoading(false)} />
      
      <div className="main-wrapper" style={{ opacity: loading ? 0 : 1, transition: 'opacity 1.5s ease' }}>
        <Header />
        <Hero />
        <About />
        <Works />
        <Footer />
      </div>
    </>
  );
}

export default App;
