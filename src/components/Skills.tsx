import React from 'react';
import { motion } from 'motion/react';
import { 
  SiHtml5, SiCss, SiJavascript, SiReact, 
  SiNextdotjs, SiTailwindcss, SiNodedotjs, SiMongodb 
} from 'react-icons/si';

const skills = [
  { name: 'HTML', icon: SiHtml5, color: '#E34F26' },
  { name: 'CSS', icon: SiCss, color: '#1572B6' },
  { name: 'JavaScript', icon: SiJavascript, color: '#F7DF1E' },
  { name: 'React.js', icon: SiReact, color: '#61DAFB' },
  { name: 'Next.js', icon: SiNextdotjs, color: '#FFFFFF' },
  { name: 'Tailwind', icon: SiTailwindcss, color: '#06B6D4' },
  { name: 'Node.js', icon: SiNodedotjs, color: '#339933' },
  { name: 'MongoDB', icon: SiMongodb, color: '#47A248' },
];

export const Skills = () => {
  return (
    <section id="skills" className="py-24 px-6 relative">
       <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[1px] bg-gradient-to-r from-transparent via-primary/50 to-transparent opacity-30" />
      
      <div className="max-w-7xl mx-auto text-center">
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           className="mb-16"
        >
          <span className="text-primary font-bold uppercase tracking-widest text-sm mb-4 block">Expertise</span>
          <h2 className="text-4xl font-bold tracking-tight text-white mb-6">Cutting-Edge Tech Stack</h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Utilizing the most powerful tools in web development to build exceptional digital experiences.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {skills.map((skill, i) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              whileHover={{ y: -10 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="relative group"
            >
              <div className="absolute inset-0 bg-primary/20 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative glass border-white/5 rounded-3xl p-8 flex flex-col items-center gap-4 group-hover:border-primary/50 group-hover:shadow-[0_0_20px_var(--primary-glow)] transition-all">
                <div className="w-12 h-12 transition-transform duration-500 group-hover:scale-110 flex items-center justify-center">
                  <skill.icon 
                    size={48}
                    color={skill.color} 
                  />
                </div>
                <span className="text-lg font-bold text-white">{skill.name}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
