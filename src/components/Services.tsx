import React from 'react';
import { motion } from 'motion/react';
import { Layout, Search, Sparkles, Code, Globe, MessageSquare } from 'lucide-react';
import { cn } from '../lib/utils';

const services = [
  {
    title: 'Web Development',
    desc: 'Bespoke MERN stack applications with high performance, scalability, and modern UI/UX principles.',
    icon: Layout,
    color: '#00b4ff',
    bg: 'from-blue-500/20 to-cyan-500/10'
  },
  {
    title: 'SEO Services',
    desc: 'Strategic data-driven SEO to boost rankings, increase organic traffic, and optimize brand visibility.',
    icon: Search,
    color: '#3b82f6',
    bg: 'from-indigo-500/20 to-blue-500/10'
  },
  {
    title: 'AI Chatbots',
    desc: 'Intelligent, context-aware AI assistants built with Agentic AI technologies for superior user interactions.',
    icon: MessageSquare,
    color: '#8b5cf6',
    bg: 'from-purple-500/20 to-indigo-500/10'
  },
];

export const Services = () => {
  return (
    <section id="services" className="py-24 px-6 relative bg-navy-dark/50">
       <div className="absolute inset-0 bg-grid-white opacity-10" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           className="text-center mb-16"
        >
          <span className="text-primary font-bold uppercase tracking-widest text-sm mb-4 block">Solutions</span>
          <h2 className="text-4xl font-bold tracking-tight text-white mb-6">Innovative Services</h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Delivering future-ready digital solutions tailored to your unique brand needs.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -12 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="relative group"
            >
              <div className={cn("absolute inset-0 bg-gradient-to-br rounded-3xl blur-2xl opacity-0 group-hover:opacity-40 transition-opacity duration-700", service.bg)} />
              
              <div className="relative glass border-white/5 rounded-3xl p-10 h-full flex flex-col items-center text-center group-hover:border-primary/30 transition-all overflow-hidden">
                <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-20 transition-opacity">
                  <Sparkles size={80} className="text-primary" />
                </div>

                <div 
                  className="w-20 h-20 rounded-2xl flex items-center justify-center mb-8 relative"
                >
                  <div 
                    className="absolute inset-0 rounded-2xl blur-lg opacity-40 group-hover:animate-pulse"
                    style={{ backgroundColor: service.color }}
                  />
                  <div className="relative z-10 p-5 bg-navy-dark/80 rounded-2xl border border-white/10 group-hover:border-primary/50 transition-colors">
                    <service.icon className="w-10 h-10" style={{ color: service.color }} />
                  </div>
                </div>

                <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-primary transition-colors">{service.title}</h3>
                <p className="text-slate-400 leading-relaxed mb-8 flex-1">
                  {service.desc}
                </p>

              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
