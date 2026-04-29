/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Showreel from './components/Showreel';
import ProjectGrid from './components/ProjectGrid';
import Process from './components/Process';
import About, { Contact, Footer } from './components/About';
import { motion, useScroll, useSpring } from 'motion/react';

export default function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="relative min-h-screen selection:bg-accent-red selection:text-white">
      {/* Scroll Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-accent-red z-[100] origin-left"
        style={{ scaleX }}
      />

      <Navbar />
      
      <main>
        <Hero />
        <Showreel />
        
        {/* Cinematic Section Transition */}
        <div className="h-screen sticky top-0 -z-10 pointer-events-none">
           <div className="absolute inset-0 bg-[#050505]" />
           <div className="absolute inset-0 opacity-20 pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]" />
        </div>

        <ProjectGrid />
        <Process />
        <About />
        <Contact />
      </main>

      <Footer />
      
      {/* Film Grain Overlay */}
      <div className="fixed inset-0 pointer-events-none z-[99] opacity-[0.03] contrast-150 brightness-150">
        <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
          <filter id="noiseFilter">
            <feTurbulence 
              type="fractalNoise" 
              baseFrequency="0.65" 
              numOctaves="3" 
              stitchTiles="stitch" 
            />
          </filter>
          <rect width="100%" height="100%" filter="url(#noiseFilter)" />
        </svg>
      </div>
    </div>
  );
}
