import React from 'react';
import { Cpu, Github, Linkedin, ArrowUp, Facebook } from 'lucide-react';
import { motion } from 'motion/react';

export const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative pt-20 pb-10 px-6 overflow-hidden">
      {/* Top Border Glow */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
      
      <div className="max-w-7xl mx-auto flex flex-col items-center">
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           className="flex items-center gap-2 mb-10"
        >
          <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center bg-glow">
            <Cpu className="text-navy-dark w-7 h-7" />
          </div>
          <span className="text-2xl font-black tracking-tighter text-white">
            KISWA <span className="text-primary italic">Web & AI</span>
          </span>
        </motion.div>

        <div className="flex gap-6 mb-12">
          {[
            { icon: Github, href: 'https://github.com/syedakiswa' },
            { icon: Linkedin, href: 'https://www.linkedin.com/in/syeda-kiswa-9a568233b' },
            { icon: Facebook, href: 'https://www.facebook.com/profile.php?id=61590137662129' },
         
          ].map((social, i) => (
            <motion.a
            
              key={i}
              whileHover={{ y: -5, scale: 1.1 }}
              href={social.href}
              target="_blank"
              className="w-12 h-12 rounded-full glass border-white/5 flex items-center justify-center text-slate-400 hover:text-primary hover:border-primary/30 transition-all"
            >
              <social.icon size={20} />
            </motion.a>
          ))}
        </div>

        <nav className="flex flex-wrap justify-center gap-8 mb-12 text-sm font-bold uppercase tracking-widest text-slate-500">
          <a href="#home" className="hover:text-primary transition-colors">Home</a>
          <a href="#about" className="hover:text-primary transition-colors">About</a>
          <a href="#skills" className="hover:text-primary transition-colors">Skills</a>
          <a href="#experience" className="hover:text-primary transition-colors">Experience</a>
          <a href="#services" className="hover:text-primary transition-colors">Services</a>
          <a href="#projects" className="hover:text-primary transition-colors">Projects</a>
          <a href="#contact" className="hover:text-primary transition-colors">Contact</a>
        </nav>

        <div className="w-full h-[1px] bg-white/5 mb-10" />

        <div className="w-full flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-slate-500 text-sm">
            © 2026 <span className="text-primary font-bold">Kiswa Web & AI</span>. All rights reserved.
          </p>
          
          <button 
            onClick={scrollToTop}
            className="group flex items-center gap-2 text-primary text-xs font-bold uppercase tracking-widest hover:opacity-80 transition-all"
          >
            Back to Top 
            <div className="w-8 h-8 rounded-full border border-primary/20 flex items-center justify-center group-hover:bg-primary group-hover:text-navy-dark transition-all">
              <ArrowUp size={16} />
            </div>
          </button>
        </div>
      </div>
      
      {/* Visual Accents */}
      <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-primary/5 rounded-full blur-[100px]" />
      <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-accent/5 rounded-full blur-[100px]" />
    </footer>
  );
};
