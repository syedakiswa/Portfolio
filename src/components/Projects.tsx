import React from 'react';
import { motion } from 'motion/react';
import { ExternalLink, Github, Layers } from 'lucide-react';
import { cn } from '../lib/utils';
import  KravoImage from '../assets/images/kravo.png'
import DramnaImage from '../assets/images/dramna.png'
import EventImage from '../assets/images/event1.png'

const Images = [
   KravoImage, 
   DramnaImage,
   EventImage

]

const projects = [
  {
    title: 'Kravo Fitness Studio',
    desc: 'Kravo Fitness Studio is a modern and responsive fitness website built with a clean design, smooth animations, and engaging layouts. The project showcases professional frontend development skills with fully responsive sections, interactive UI, and an energetic user experience designed for a fitness brand.',
    image: Images[0],
    tech: ['React', 'Node.js', 'OpenAI', 'Tailwind'],
    live: 'https://kravo-fitness-studio.vercel.app',
    github: 'https://github.com/syedakiswa/KRAVO-Fitness-Studio',
  },
  {
    title:'Dr Amna Physical Theropy',
    desc: 'Dr. Amna Physical Therapy is a modern healthcare website designed with a clean and professional interface to provide a smooth user experience. The project features responsive layouts, service sections, appointment functionality, and an engaging design focused on patient care and rehabilitation services. It showcases my frontend development skills in building professional medical and healthcare websites.',
    image: Images[1],
    tech: ['Next.js', 'MongoDB', 'Stripe', 'Framer Motion'],
    live: 'https://dr-amna-physical-theropy.vercel.app',
    github: 'https://github.com/syedakiswa/KRAVO-Fitness-Studio',
  },
  {
    title: 'Event Manager',
    desc: 'Event Manager is a modern and responsive event management website designed with clean layouts, smooth user experience, and attractive UI sections. The project includes event showcases, booking-related sections, and responsive design optimized for all devices, highlighting my frontend development and modern web design skills.',
    image: Images[2],
    tech: ['Bootstrap', 'JavaScript', 'React.js'],
    live: 'https://event-manager-sigma-six.vercel.app',
    github: 'https://github.com/syedakiswa/Event-Manager/tree/main',
  },
];

export const Projects = () => {
  return (
    <section id="projects" className="py-24 px-6 relative">
      <div className="max-w-7xl mx-auto">
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           className="text-center mb-16"
        >
          <span className="text-primary font-bold uppercase tracking-widest text-sm mb-4 block">Portfolio</span>
          <h2 className="text-4xl font-bold tracking-tight text-white mb-6">Featured Projects</h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            A small showcase of the high-impact digital solutions I have crafted for forward-thinking clients.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group relative flex flex-col h-full glass border-white/5 rounded-[2.5rem] overflow-hidden hover:border-primary/30 transition-all duration-500"
            >
              {/* Image Container */}
              <div className="relative aspect-video overflow-hidden">
                <div className="absolute inset-0 bg-navy-dark/40 group-hover:bg-transparent transition-colors z-10" />
                <motion.img 
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.6 }}
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 right-4 z-20 flex gap-2">
                  {project.tech.slice(0, 2).map(t => (
                    <span key={t} className="px-3 py-1 bg-black/60 backdrop-blur-md rounded-full text-[10px] font-bold text-white border border-white/10 uppercase tracking-tighter">
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Content */}
              <div className="p-8 flex flex-col flex-1">
                <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-primary transition-colors">{project.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed mb-8 flex-1">
                  {project.desc}
                </p>

                <div className="flex gap-4">
                  <motion.a
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    href={project.live}
                    target='_blank'
                    className="flex-1 px-4 py-3 bg-primary text-navy-dark font-bold rounded-2xl flex items-center justify-center gap-2 text-sm"
                  >
                    Live Demo <ExternalLink size={16} />
                  </motion.a>
                  <motion.a
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    href={project.github}
                    target='_blank'
                    className="px-4 py-3 bg-white/5 border border-white/10 text-white rounded-2xl flex items-center justify-center hover:bg-white/10 transition-colors"
                  >
                    <Github size={18} />
                  </motion.a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        
        <div className="text-center mt-12">
           <motion.a
             whileHover={{ x: 5 }}
             href="https://github.com/syedakiswa"
             className="inline-flex items-center gap-2 text-primary font-bold uppercase tracking-widest text-xs hover:opacity-80 transition-all"
           >
             View All on GitHub <Layers size={14} />
           </motion.a>
        </div>
      </div>
    </section>
  );
};
