import React from 'react';
import { motion } from 'motion/react';
import { Typewriter } from 'react-simple-typewriter';
import { ArrowRight, Download, Sparkles, Cpu } from 'lucide-react';
import resumePDF from "../assets/images/syedakiswaresume.pdf";

export const Hero = () => {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-20 px-6 overflow-hidden"
    >
      {/* Background Effect */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/20 rounded-full blur-[120px] animate-pulse delay-700" />
        <div className="absolute inset-0 bg-grid-white opacity-20" />
      </div>

      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center relative z-10 w-full">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-primary/10 border border-primary/20 rounded-full text-primary text-xs font-bold mb-6">
            <Sparkles size={14} className="animate-spin-slow" />
            <span>Futuristic Web & AI Solutions</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 leading-tight">
            Elevating Brands with <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-blue-400 to-indigo-500">
              <Typewriter
                words={['Kiswa Web & AI', 'MERN Stack Magic', 'AI Integration', 'SEO Expert']}
                loop={true}
                cursor
                cursorStyle="_"
                typeSpeed={70}
                deleteSpeed={50}
                delaySpeed={2000}
              />
            </span>
          </h1>

          <p className="text-lg text-slate-400 max-w-xl mb-10 leading-relaxed">
            Revolutionizing the digital landscape with high-end MERN development,
            intelligent AI chatbots, and data-driven SEO strategies for the modern era.
          </p>

          <div className="flex flex-wrap gap-4">
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="#projects"
              className="px-8 py-4 bg-primary text-navy-dark font-bold rounded-xl flex items-center gap-2 hover:shadow-[0_0_30px_var(--primary-glow)] transition-all"
            >
              View Projects <ArrowRight size={20} />
            </motion.a>
        <motion.a
  whileHover={{ scale: 1.05 }}
  whileTap={{ scale: 0.95 }}
  href={resumePDF}
  download
  className="px-8 py-4 bg-transparent border border-white/20 text-white font-bold rounded-xl flex items-center gap-2 hover:bg-white/5 transition-all"
>
  Resume <Download size={20} />
</motion.a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8, rotateY: 20 }}
          animate={{ opacity: 1, scale: 1, rotateY: 0 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="relative hidden lg:block"
        >
          <div className="relative w-full aspect-square max-w-lg mx-auto">
            {/* Holographic Card Effect */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary/30 to-purple-500/30 rounded-3xl blur-2xl animate-float" />
            <div className="relative glass border-white/10 rounded-3xl p-8 h-full flex flex-col justify-between overflow-hidden group">
              <div className="absolute top-0 right-0 p-4">
                <Cpu className="text-primary/50 w-12 h-12" />
              </div>
              
              <div>
                <div className="w-16 h-16 bg-primary/20 rounded-2xl flex items-center justify-center mb-6 border border-primary/30">
                  <span className="text-primary font-black text-2xl">K</span>
                </div>
                <h3 className="text-3xl font-bold text-white mb-2">Innovation Hub</h3>
                <p className="text-slate-400">Next-Gen Architecture & AI Systems</p>
              </div>

              <div className="space-y-4">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="h-1 bg-white/5 rounded-full overflow-hidden">
                    <motion.div
                      className="h-full bg-primary"
                      initial={{ width: 0 }}
                      animate={{ width: `${30 + i * 20}%` }}
                      transition={{ duration: 2, delay: i * 0.2, repeat: Infinity, repeatType: "reverse" }}
                    />
                  </div>
                ))}
              </div>

              <div className="flex gap-4 mt-8">
               <div className="w-12 h-12 rounded-full border border-primary/30 flex items-center justify-center bg-primary/5 animate-bounce">
                  🚀
                </div>
                <div className="flex-1 glass rounded-2xl p-4 text-xs text-primary font-mono">
                  $ kiswa --deploy --ai-mode=optimized
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
