import React from 'react';
import { motion } from 'motion/react';
import { User, Code2, Rocket, Brain, Search, Cpu } from 'lucide-react';
import { cn } from '../lib/utils';

const stats = [
  { label: 'Stacks', value: 'MERN', icon: Code2 },
  { label: 'AI Focus', value: 'Agentic', icon: Brain },
  { label: 'Growth', value: 'SEO', icon: Search },
  { label: 'Passion', value: 'Next-Gen', icon: Rocket },
];

export const About = () => {
  return (
    <section id="about" className="py-24 px-6 relative overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center text-primary">
                <User size={18} />
              </div>
              <span className="text-primary font-bold uppercase tracking-widest text-sm">About Kiswa</span>
            </div>
            
            <h2 className="text-4xl md:text-5xl font-bold mb-8 tracking-tight">
              Crafting Digital Excellence with <br />
              <span className="text-primary italic">Intelligence & Purpose</span>
            </h2>

            <p className="text-slate-400 text-lg mb-6 leading-relaxed">
              I am a dedicated **MERN Stack Developer** with a profound passion for modern web technologies. 
              At **Kiswa Web & AI**, I bridge the gap between traditional web development and the future of AI.
            </p>

            <p className="text-slate-400 text-lg mb-10 leading-relaxed">
              My expertise lies in building scalable, secure, and user-centric applications. 
              Beyond coding, I specialize in **SEO services** and **AI Chatbot development**, 
              ensuring that every project is not just a website, but a powerful business engine.
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="p-4 glass rounded-2xl border-white/5 text-center group hover:border-primary/30 transition-colors"
                >
                  <stat.icon className="mx-auto mb-2 text-primary group-hover:scale-110 transition-transform" size={24} />
                  <div className="text-xl font-bold text-white mb-1">{stat.value}</div>
                  <div className="text-[10px] text-slate-500 uppercase font-bold tracking-widest">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Visual Side */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="relative"
          >
             <div className="absolute inset-0 bg-primary/5 rounded-3xl blur-[80px]" />
             <div className="relative glass border-white/5 rounded-3xl overflow-hidden aspect-[4/5] flex items-center justify-center p-8">
               <div className="w-full h-full relative border border-dashed border-white/10 rounded-2xl flex items-center justify-center">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                    className="absolute inset-0 border-2 border-primary/20 border-dotted rounded-full m-12"
                  />
                  <div className="text-center relative z-10">
                    <div className="w-32 h-32 bg-primary/10 border border-primary/20 rounded-full mx-auto flex items-center justify-center mb-6">
                      <Cpu size={60} className="text-primary animate-pulse" />
                    </div>
                    <div className="text-4xl font-black text-white italic mb-2 tracking-tighter">100%</div>
                    <div className="text-xs text-primary uppercase font-bold tracking-[0.2em]">Client Focused</div>
                  </div>
                  
                  {/* Floating Elements */}
                  {[
                    { text: 'React', pos: 'top-10 left-10' },
                    { text: 'Node', pos: 'bottom-20 right-10' },
                    { text: 'AI', pos: 'top-1/2 right-4' },
                    { text: 'SEO', pos: 'bottom-10 left-4' },
                  ].map((el, i) => (
                    <motion.div
                      key={i}
                      animate={{ y: [0, -10, 0] }}
                      transition={{ duration: 3, delay: i * 0.5, repeat: Infinity }}
                      className={cn("absolute glass px-4 py-2 rounded-full border-primary/20 text-xs font-bold text-primary", el.pos)}
                    >
                      {el.text}
                    </motion.div>
                  ))}
               </div>
             </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
