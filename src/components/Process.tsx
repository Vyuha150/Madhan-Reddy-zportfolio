import { motion } from 'motion/react';

const steps = [
  {
    id: "01",
    title: "Concept",
    desc: "Every project starts with a single image or a haunting melody. I spend weeks in pre-production refining the emotional core of the film.",
    image: "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?q=80&w=2070"
  },
  {
    id: "02",
    title: "Storyboarding",
    desc: "Translating concepts into visual language. I hand-draw my storyboards to understand the rhythm and flow of each sequence before stepping on set.",
    image: "https://images.unsplash.com/photo-1541185933-ef5d8ed016c2?q=80&w=2070"
  },
  {
    id: "03",
    title: "Cinematography",
    desc: "On set, light is my primary tool. I experiment with natural light and high-end cinema glass to create unique textures and moods.",
    image: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?q=80&w=2071"
  },
  {
    id: "04",
    title: "Post-Production",
    desc: "The second director's cut. Editing is where the final soul of the film is found—obsessing over every frame and color grade.",
    image: "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?q=80&w=2012"
  }
];

export default function Process() {
  return (
    <section id="process" className="py-24 px-6 md:py-40 bg-[#0a0a0a] overflow-hidden">
      <div className="max-w-7xl mx-auto mb-20 px-4">
        <div className="space-y-4">
          <span className="text-xs uppercase tracking-[0.5em] font-medium text-accent-gold">Directorial Method</span>
          <h2 className="text-4xl md:text-6xl font-display font-medium uppercase tracking-tight">The Creative Process</h2>
        </div>
      </div>

      <div className="flex overflow-x-auto pb-12 px-6 gap-8 no-scrollbar snap-x snap-mandatory">
        {steps.map((step, index) => (
          <motion.div
            key={step.id}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.2 }}
            className="flex-shrink-0 w-[85vw] md:w-[600px] snap-center group"
          >
            <div className="relative aspect-[3/4] overflow-hidden mb-8 glass-panel border-white/5 rounded">
              <img 
                src={step.image} 
                alt={step.title} 
                className="w-full h-full object-cover opacity-60 group-hover:opacity-80 transition-opacity duration-700" 
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                 <span className="text-[12rem] font-display font-black text-white/5 group-hover:text-white/10 transition-colors duration-700">
                    {step.id}
                 </span>
              </div>
            </div>
            
            <div className="space-y-4">
              <h3 className="text-3xl font-display font-bold tracking-tight">{step.title}</h3>
              <p className="text-white/50 leading-relaxed font-light">
                {step.desc}
              </p>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="max-w-7xl mx-auto mt-12 px-6">
         <div className="flex items-center gap-4 text-white/20">
            <div className="h-[1px] flex-grow bg-white/10"></div>
            <p className="text-[10px] uppercase tracking-[0.5em] font-bold">Scroll to Explore Workflow</p>
            <div className="h-[1px] flex-grow bg-white/10"></div>
         </div>
      </div>
    </section>
  );
}
