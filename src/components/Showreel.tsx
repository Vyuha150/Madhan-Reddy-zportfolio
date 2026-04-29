import { motion } from 'motion/react';
import { Play } from 'lucide-react';

export default function Showreel() {
  return (
    <section id="showreel" className="py-24 px-6 md:py-40 bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex-1 space-y-8"
          >
            <div className="flex items-center gap-4">
              <span className="w-12 h-[1px] bg-accent-red"></span>
              <h2 className="text-sm uppercase tracking-[0.5em] font-medium text-white/60">Featured Showreel</h2>
            </div>
            <h3 className="text-4xl md:text-6xl font-display font-medium leading-tight">
              Capturing the <span className="italic italic-small">Atmosphere</span> through Every Frame
            </h3>
            <p className="text-lg text-white/60 leading-relaxed max-w-xl">
              A curated collection of my best work as a director and cinematographer. 
              Exploring themes of identity, urban solitude, and the beauty in small moments. 
              I specialize in visual storytelling that bridges the gap between commercial polish and experimental cinema.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex-1 w-full"
          >
            <div className="relative aspect-video group cursor-pointer overflow-hidden rounded shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?q=80&w=2071&auto=format&fit=crop" 
                alt="Showreel Thumbnail" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors flex items-center justify-center">
                <div className="w-20 h-20 rounded-full border border-white flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all duration-300">
                  <Play fill="currentColor" size={32} />
                </div>
              </div>
              <div className="absolute bottom-6 right-6">
                <p className="text-[10px] uppercase font-bold tracking-widest bg-accent-red px-3 py-1">2026 REEL</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
