import { motion } from 'motion/react';
import { Instagram, Linkedin, Twitter, ArrowUpRight } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-24 px-6 md:py-40 bg-[#050505] relative overflow-hidden">
       {/* Background decorative element */}
      <div className="absolute top-1/2 left-0 w-full h-[1px] bg-white/5 -rotate-6"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative aspect-[3/4] max-w-md mx-auto lg:mx-0"
          >
            {/* Using a placeholder for a filmmaker portrait */}
            <img 
              src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1964&auto=format&fit=crop" 
              alt="Madhan Reddy" 
              className="w-full h-full object-cover grayscale brightness-75 rounded"
              referrerPolicy="no-referrer"
            />
            <div className="absolute -bottom-10 -right-10 w-40 h-40 border border-accent-gold p-4 hidden md:flex items-end justify-start">
               <p className="text-[10px] uppercase font-bold tracking-[0.2em] text-accent-gold">Based in Bristol</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-12"
          >
            <div className="space-y-6">
              <span className="text-xs uppercase tracking-[0.5em] font-medium text-accent-red">The Filmmaker</span>
              <h2 className="text-5xl md:text-7xl font-display font-medium tracking-tighter leading-none">
                Beyond the <span className="text-accent-gold italic italic-small tracking-normal">Lens</span>
              </h2>
            </div>
            
            <div className="space-y-8 text-lg text-white/70 font-light leading-relaxed">
              <p>
                Currently pursuing my passion for cinema at UWE Bristol, with eyes set on advanced studies in London. 
                My filmmaking journey began with a curiosity for human emotions and how they can be amplified through the interplay of light and shadow.
              </p>
              <p>
                I believe that cinema is the most powerful tool for empathy. My work focuses on finding beauty in the overlooked—the neon light reflecting on a wet pavement, the silence between a conversation, the rhythm of a city at 3 AM.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-8 pt-6">
               <div className="space-y-2">
                  <p className="text-[10px] uppercase tracking-[0.3em] font-bold text-white/40">Education</p>
                  <p className="text-sm">UWE Bristol (BA Filmmaking)</p>
                  <p className="text-sm">UEL London (Digital Media)</p>
               </div>
               <div className="space-y-2">
                  <p className="text-[10px] uppercase tracking-[0.3em] font-bold text-white/40">Expertise</p>
                  <p className="text-sm">Cinematography, Editing</p>
                  <p className="text-sm">Color Grading (DaVinci)</p>
               </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export function Contact() {
  return (
    <section id="contact" className="py-24 px-6 md:py-40 bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row gap-20">
          <div className="lg:w-1/2 space-y-12">
            <div className="space-y-6">
              <span className="text-xs uppercase tracking-[0.5em] font-medium text-accent-red">Get in Touch</span>
              <h2 className="text-5xl md:text-8xl font-display font-medium tracking-tighter">
                Let's Make <br /> <span className="text-white/20">History.</span>
              </h2>
            </div>

            <div className="space-y-8">
              <a href="mailto:jvkalyan.captain@gmail.com" className="group block space-y-2">
                <p className="text-[10px] uppercase tracking-[0.3em] font-bold text-white/40">Email Me</p>
                <p className="text-2xl md:text-4xl font-display font-bold group-hover:text-accent-red transition-colors flex items-center gap-4">
                  jvkalyan.captain@gmail.com <ArrowUpRight className="opacity-0 group-hover:opacity-100 transition-opacity" />
                </p>
              </a>

              <div className="space-y-4">
                 <p className="text-[10px] uppercase tracking-[0.3em] font-bold text-white/40">Social Network</p>
                 <div className="flex gap-6">
                    <a href="#" className="p-4 rounded-full border border-white/10 hover:border-accent-red hover:text-accent-red transition-all">
                      <Instagram size={20} />
                    </a>
                    <a href="#" className="p-4 rounded-full border border-white/10 hover:border-accent-red hover:text-accent-red transition-all">
                      <Linkedin size={20} />
                    </a>
                    <a href="#" className="p-4 rounded-full border border-white/10 hover:border-accent-red hover:text-accent-red transition-all">
                      <Twitter size={20} />
                    </a>
                 </div>
              </div>
            </div>
          </div>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:w-1/2 glass-panel p-8 md:p-12 rounded-lg"
          >
            <form className="space-y-8">
              <div className="space-y-4">
                <label className="text-[10px] uppercase tracking-widest font-bold text-white/40">Your Name</label>
                <input 
                  type="text" 
                  placeholder="John Doe"
                  className="w-full bg-transparent border-b border-white/10 py-4 focus:border-accent-red outline-none transition-colors"
                />
              </div>
              <div className="space-y-4">
                <label className="text-[10px] uppercase tracking-widest font-bold text-white/40">Email Address</label>
                <input 
                  type="email" 
                  placeholder="john@example.com"
                  className="w-full bg-transparent border-b border-white/10 py-4 focus:border-accent-red outline-none transition-colors"
                />
              </div>
              <div className="space-y-4">
                <label className="text-[10px] uppercase tracking-widest font-bold text-white/40">Project Inquiry</label>
                <textarea 
                  rows={4}
                  placeholder="Tell me about your vision..."
                  className="w-full bg-transparent border-b border-white/10 py-4 focus:border-accent-red outline-none transition-colors resize-none"
                />
              </div>
              <button className="w-full py-6 bg-white text-black text-xs uppercase tracking-[0.3em] font-black hover:bg-accent-red hover:text-white transition-all duration-500">
                Send Transmission
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="py-12 px-6 border-t border-white/5 bg-[#050505]">
      <div className="max-w-7xl mx-auto flex flex-col md:row justify-between items-center gap-8">
        <p className="text-[10px] uppercase tracking-[0.3em] text-white/30 font-medium">
          © 2026 Madhan Reddy. All Rights Reserved. Built for Cinema.
        </p>
        <div className="flex gap-8">
          <a href="#" className="text-[10px] uppercase tracking-[0.2em] text-white/30 hover:text-white transition-colors">Privacy</a>
          <a href="#" className="text-[10px] uppercase tracking-[0.2em] text-white/30 hover:text-white transition-colors">Terms</a>
          <a href="#" className="text-[10px] uppercase tracking-[0.2em] text-white/30 hover:text-white transition-colors">Career</a>
        </div>
      </div>
    </footer>
  );
}
