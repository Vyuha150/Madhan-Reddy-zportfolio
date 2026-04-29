import { motion } from 'motion/react';
import { ChevronDown } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Cinematic Background Image/Video Placeholder */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1485846234645-a62644f84728?q=80&w=2059&auto=format&fit=crop" 
          alt="Cinematic Background" 
          className="w-full h-full object-cover opacity-60 scale-105"
          referrerPolicy="no-referrer"
        />
        {/* Cinematic Overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-[#050505]/50" />
        <div className="absolute inset-0 bg-radial-gradient from-transparent to-[#050505]/80" />
      </div>

      <div className="relative z-10 text-center px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="space-y-6"
        >
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="text-xs md:text-sm uppercase tracking-[0.4em] font-medium text-accent-gold"
          >
            Award Winning Student Filmmaker
          </motion.p>
          
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="text-6xl md:text-9xl font-display font-bold tracking-tighter cinematic-glow"
          >
            MADHAN <span className="text-accent-red">REDDY</span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
            className="text-lg md:text-2xl font-light tracking-widest text-white/80 max-w-2xl mx-auto"
          >
            Filmmaker | Storyteller | Visual Thinker
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.5 }}
            className="pt-12"
          >
            <a 
              href="#projects"
              className="group relative inline-flex items-center gap-4 px-8 py-4 bg-white text-black text-sm uppercase tracking-widest font-bold hover:bg-accent-red hover:text-white transition-all duration-300"
            >
              View My Work
              <ChevronDown className="group-hover:translate-y-1 transition-transform" size={18} />
            </a>
          </motion.div>
        </motion.div>
      </div>

      {/* Side info labels */}
      <div className="absolute bottom-12 left-12 hidden lg:block">
        <p className="text-[10px] uppercase tracking-[0.3em] font-medium text-white/40 transform -rotate-90 origin-left">
          Bristol / London
        </p>
      </div>
      <div className="absolute bottom-12 right-12 hidden lg:block text-right">
        <p className="text-[10px] uppercase tracking-[0.3em] font-medium text-white/40">
          Portfolio Archive 2026/24
        </p>
      </div>

      {/* Decorative film frame bars */}
      <div className="absolute top-0 left-0 w-full h-12 bg-black/40 backdrop-blur-sm z-20 border-b border-white/5 flex items-center px-12 justify-between">
         <span className="text-[8px] text-white/30 tracking-widest font-mono">REC 00:00:24:12</span>
         <span className="text-[8px] text-white/30 tracking-widest font-mono">ISO 800</span>
      </div>
    </section>
  );
}
