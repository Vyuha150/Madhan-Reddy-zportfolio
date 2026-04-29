import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';
import { X, ExternalLink, Play } from 'lucide-react';

interface Project {
  id: number;
  title: string;
  role: string;
  image: string;
  description: string;
  videoUrl?: string;
  stills: string[];
}

const projects: Project[] = [
  {
    id: 1,
    title: "Urban Loneliness",
    role: "Director / Editor",
    image: "https://images.unsplash.com/photo-1514565131-fce0801e5785?q=80&w=2070&auto=format&fit=crop",
    description: "A short cinematic essay exploring the quiet moments of solitude in London's urban sprawl. Won 'Best Cinematography' at the Student Film Awards 2025.",
    stills: [
      "https://images.unsplash.com/photo-1542385151-efd9000785a0?q=80&w=2070",
      "https://images.unsplash.com/photo-1478720568477-152d9b164e26?q=80&w=2070",
      "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?q=80&w=2070"
    ]
  },
  {
    id: 2,
    title: "The Silent Watcher",
    role: "Director",
    image: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?q=80&w=2025&auto=format&fit=crop",
    description: "A psychological thriller set in a modern apartment. Shot entirely on anamorphic lenses to emphasize the feeling of being watched.",
    stills: [
      "https://images.unsplash.com/photo-1535016120720-40c646bebbdc?q=80&w=2070",
      "https://images.unsplash.com/photo-1509248961158-e54f6934749c?q=80&w=2070"
    ]
  },
  {
    id: 3,
    title: "Neon Pulse",
    role: "Editor / Colorist",
    image: "https://images.unsplash.com/photo-1519750783826-e2420f4d687f?q=80&w=1974&auto=format&fit=crop",
    description: "Music video for an upcoming Bristol-based synthwave artist. Focused on high-speed rhythmic editing and vibrant, punchy color grading.",
    stills: [
      "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=2070",
      "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?q=80&w=1969"
    ]
  },
  {
    id: 4,
    title: "Echoes of Dust",
    role: "Cinematographer",
    image: "https://images.unsplash.com/photo-1501534159995-5b8c9ad4aa79?q=80&w=2070&auto=format&fit=crop",
    description: "A documentary project filmed in the rural hills of Southwest England. Capturing the fading traditions of traditional craftsmen.",
    stills: [
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=2070"
    ]
  },
  {
    id: 5,
    title: "Parallel Hearts",
    role: "Director / Editor",
    image: "https://images.unsplash.com/photo-1514306191717-452ec28c7814?q=80&w=2070&auto=format&fit=crop",
    description: "A split-screen experimental film depicting two lovers in different cities living their lives in sync.",
    stills: [
      "https://images.unsplash.com/photo-1473177114417-4a274640bb27?q=80&w=2070"
    ]
  },
  {
    id: 6,
    title: "Shadow Play",
    role: "Lighting Designer",
    image: "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?q=80&w=2012&auto=format&fit=crop",
    description: "A lighting study using high contrast film noir techniques to create dramatic tension with minimal production design.",
    stills: [
      "https://images.unsplash.com/photo-1493225255756-d9584f8606e9?q=80&w=2070"
    ]
  }
];

export default function ProjectGrid() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <section id="projects" className="py-24 px-6 md:py-40 bg-[#050505]">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-end mb-16 px-4">
          <div className="space-y-4">
            <span className="text-xs uppercase tracking-[0.5em] font-medium text-accent-red">Selected Works</span>
            <h2 className="text-4xl md:text-6xl font-display font-medium uppercase tracking-tight">Portfolio</h2>
          </div>
          <div className="hidden md:block">
             <p className="text-xs uppercase tracking-widest text-white/40">Archive 02 // 06 Projects</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              onClick={() => setSelectedProject(project)}
              className="group relative cursor-pointer overflow-hidden aspect-[4/5] bg-[#111]"
            >
              <img 
                src={project.image} 
                alt={project.title} 
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent opacity-60 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="absolute bottom-0 left-0 w-full p-8 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                <p className="text-[10px] uppercase tracking-[0.3em] font-bold text-accent-gold mb-2">{project.role}</p>
                <h3 className="text-2xl font-display font-bold tracking-tight mb-4">{project.title}</h3>
                <div className="h-[1px] w-0 group-hover:w-full bg-accent-red transition-all duration-500" />
              </div>

               <div className="absolute top-8 right-8 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <Play className="text-white" size={20} />
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Modal / Project Detail Overlay */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex items-center justify-center p-4 md:p-8"
          >
            <div 
              className="absolute inset-0 bg-black/95 backdrop-blur-xl"
              onClick={() => setSelectedProject(null)}
            />
            
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-6xl h-fill max-h-[90vh] overflow-y-auto bg-[#0a0a0a] border border-white/10 glass-panel rounded-lg shadow-3xl no-scrollbar"
            >
              <button 
                onClick={() => setSelectedProject(null)}
                className="sticky top-6 right-6 z-10 float-right p-3 bg-black/50 hover:bg-white hover:text-black rounded-full transition-all duration-300 backdrop-blur-md"
              >
                <X size={24} />
              </button>

              <div className="p-8 md:p-16">
                <div className="flex flex-col lg:flex-row gap-12">
                  <div className="lg:w-2/3 space-y-8">
                    <div className="aspect-video bg-black flex items-center justify-center">
                       {/* Placeholder for video player */}
                       <div className="text-center space-y-4">
                         <Play size={64} className="text-white/20 mx-auto" />
                         <p className="text-sm font-mono text-white/40 tracking-widest uppercase">Video Player Placeholder</p>
                       </div>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4">
                      {selectedProject.stills.map((still, idx) => (
                        <div key={idx} className="aspect-video overflow-hidden rounded border border-white/5">
                          <img 
                            src={still} 
                            alt={`Still ${idx}`} 
                            className="w-full h-full object-cover hover:scale-110 transition-transform duration-700" 
                            referrerPolicy="no-referrer"
                          />
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="lg:w-1/3 space-y-8">
                    <div className="space-y-2">
                       <p className="text-xs uppercase tracking-[0.4em] font-bold text-accent-gold">{selectedProject.role}</p>
                       <h3 className="text-4xl font-display font-bold tracking-tighter">{selectedProject.title}</h3>
                    </div>

                    <div className="space-y-4">
                      <p className="text-sm uppercase tracking-widest text-white/40 font-bold">Synopsis</p>
                      <p className="text-white/70 leading-relaxed text-lg">
                        {selectedProject.description}
                      </p>
                    </div>

                    <div className="pt-8 space-y-6 border-t border-white/10">
                       <button className="w-full flex items-center justify-center gap-3 px-8 py-4 bg-white text-black text-sm uppercase tracking-widest font-bold hover:bg-accent-red hover:text-white transition-all duration-300">
                         Watch Full Film <ExternalLink size={16} />
                       </button>
                       <div className="flex justify-between text-[10px] uppercase tracking-widest text-white/30 font-mono">
                          <span>Runtime: 04:20</span>
                          <span>Codec: H.264</span>
                          <span>Ratio: 2.39:1</span>
                       </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
