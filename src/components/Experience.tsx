import React from 'react';
import { motion } from 'motion/react';
import { Briefcase, GraduationCap, MapPin } from 'lucide-react';
import { cn } from '../lib/utils';
import aykaysLogo from '../assets/images/image.png';
import saylaniLogo from '../assets/images/saylani.jpg';
import piaicLogo from '../assets/images/piaic.jpg';
import codewithharryLogo from '../assets/images/codewithharyy.png';

const experienceLogos = [
aykaysLogo,
saylaniLogo,
piaicLogo,
codewithharryLogo
];
const timeline = [
  {
    title: 'Aykays Software House',
    role: 'Web Development Intern',
    location: 'Karachi, Sindh',
    type: 'Internship',
    date: '2025',
    icon: Briefcase,
    image: experienceLogos[0],
    color: '#00b4ff'
  },
  {
    title: 'Saylani Mass IT Training',
    role: 'Modern Web Application Development',
    location: 'Karachi, Pakistan',
    type: 'Professional Course',
    date: '2025 - present',
    icon: GraduationCap,
    image: experienceLogos[1],
    color: '#3b82f6'
  },
  {
    title: 'PIAIC',
    role: 'Agentic AI',
    location: 'Karachi, Pakistan',
    type: 'Advanced AI Program',
    date: '2025 - 2026',
    icon: GraduationCap,
    image: experienceLogos[2],
    color: '#6366f1'
  },
  {
    title: 'CodeWithHarry',
    role: 'Web Development & JavaScript Learning',
    location: 'YouTube Platform',
    type: 'Self-Paced Learning',
    date: '2024 - 2025',
    icon: GraduationCap,
    image: experienceLogos[3],
    color: '#ec4899'
  },
];

export const Experience = () => {
  return (
    <section id="experience" className="py-24 px-6 relative">
      <div className="max-w-7xl mx-auto">
         <motion.div
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           className="text-center mb-16"
        >
          <span className="text-primary font-bold uppercase tracking-widest text-sm mb-4 block">Journey</span>
          <h2 className="text-4xl font-bold tracking-tight text-white mb-6">Experience & Education</h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            My path of continuous learning and professional growth in the ever-evolving tech industry.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {timeline.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="relative group"
            >
              <div 
                className="absolute inset-0 rounded-3xl blur-2xl opacity-0 group-hover:opacity-20 transition-opacity duration-500"
                style={{ backgroundColor: item.color }}
              />
              
              <div className="relative glass border-white/5 rounded-3xl p-6 flex flex-col sm:flex-row gap-6 items-center sm:items-start group-hover:border-white/20 transition-all">
                <div className="relative w-24 h-24 sm:w-28 sm:h-28 shrink-0">
                  <div 
                    className="absolute inset-0 rounded-2xl opacity-40 blur-lg animate-pulse"
                    style={{ backgroundColor: item.color }}
                  />
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover rounded-2xl relative z-10 border border-white/10"
                    referrerPolicy="no-referrer"
                  />
                </div>

                <div className="flex-1 text-center sm:text-left">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                    <span 
                      className="px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest inline-block mx-auto sm:mx-0"
                      style={{ backgroundColor: `${item.color}20`, color: item.color }}
                    >
                      {item.date}
                    </span>
                    <div className="flex items-center justify-center sm:justify-start gap-1 text-slate-500 text-xs font-bold">
                       <MapPin size={12} /> {item.location}
                    </div>
                  </div>

                  <h3 className="text-xl font-bold text-white mb-1 group-hover:text-primary transition-colors">{item.title}</h3>
                  <div className="text-primary font-medium text-sm mb-4 flex items-center justify-center sm:justify-start gap-2">
                    <item.icon size={14} /> {item.role}
                  </div>
                  
                  <p className="text-slate-400 text-[13px] italic mb-4">
                    {item.type}
                  </p>

                  <div className="flex justify-center sm:justify-start gap-2">
                    {[1, 2, 3].map(dot => (
                       <div key={dot} className="w-1 h-1 rounded-full bg-white/20" />
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
