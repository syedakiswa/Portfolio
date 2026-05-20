import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Layout, Search, Sparkles, MessageSquare, Smartphone, X, CheckCircle2 } from 'lucide-react';
import { cn } from '../lib/utils';

const services = [
  {
    id: 'web',
    title: 'Web Development',
    desc: 'Bespoke MERN stack applications with high performance, scalability, and modern UI/UX principles.',
    icon: Layout,
    color: '#00b4ff',
    bg: 'from-blue-500/20 to-cyan-500/10',
  },
  {
    id: 'seo',
    title: 'SEO Services',
    desc: 'Strategic data-driven SEO to boost rankings, increase organic traffic, and optimize brand visibility.',
    icon: Search,
    color: '#3b82f6',
    bg: 'from-indigo-500/20 to-blue-500/10',
  },
  {
    id: 'ai',
    title: 'AI Chatbots',
    desc: 'Intelligent, context-aware AI assistants built with Agentic AI technologies for superior user interactions.',
    icon: MessageSquare,
    color: '#8b5cf6',
    bg: 'from-purple-500/20 to-indigo-500/10',
  },
  {
    id: 'mobile',
    title: 'Mobile App Development',
    desc: 'Cross-platform Android applications built with React Native — fast, native-feel, and production-ready.',
    icon: Smartphone,
    color: '#22c55e',
    bg: 'from-green-500/20 to-emerald-500/10',
  },
];

const pricingData: Record<string, { price: string; features: string[] }> = {
web: {
  price: 'Starting from $120',
  features: [
    'Business Websites, Portfolio Websites & Landing Pages',
    'Custom MERN Stack Application (MongoDB, Express, React, Node)',
    'Responsive Design Mobile, Tablet & Desktop ready',
    'Admin Dashboard with full CRUD functionality',
    'API Integrations (Payment, Login, WhatsApp & More)',
    'Authentication system (JWT / OAuth)',
    'Deployment on Vercel / Railway / VPS',
    '1 month free bug-fix support after delivery',
    'Clean, well-documented source code handover',
  ],
},
  seo: {
    price: 'Starting from $149 / month',
    features: [
      'Full website SEO audit & competitor analysis',
      'On-page optimization (meta tags, headings, schema)',
      'Keyword research & content strategy',
      'Technical SEO  speed, Core Web Vitals, sitemap',
      'High-quality backlink building campaign',
      'Google Search Console & Analytics setup',
      'Monthly ranking & traffic progress report',
      'Local SEO optimization for Google Maps',
    ],
  },
ai: {
  price: 'Starting from $399',
  features: [
    'Custom AI Chatbots for Businesses & Websites',
    'Website Chatbot Integration',
    'WhatsApp & Telegram Bot Integration',
    'AI-Powered Customer Support Automation',
    'Smart Responses with Context Awareness',
    'Human Agent Transfer when needed',
    'Conversation Dashboard & Basic Analytics',
    'Bot Setup, Testing & Performance Optimization',
  ],
},
  mobile: {
    price: 'Starting from $499',
    features: [
      'Cross-platform Android app using React Native',
      'Custom UI/UX design tailored to your brand',
      'Backend API integration (REST / GraphQL)',
      'Push notifications & in-app messaging',
      'Offline mode with local data sync',
      'Google Play Store deployment & submission',
      'Payment gateway integration (Stripe / JazzCash)',
      '1 month free post-launch support & updates',
    ],
  },
};

export const Services = () => {
  const [selected, setSelected] = useState<string | null>(null);
  const activeService = services.find((s) => s.id === selected);
  const pricing = selected ? pricingData[selected] : null;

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

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, i) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -12 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="relative group"
            >
              <div className={cn('absolute inset-0 bg-gradient-to-br rounded-3xl blur-2xl opacity-0 group-hover:opacity-40 transition-opacity duration-700', service.bg)} />

              <div className="relative glass border-white/5 rounded-3xl p-10 h-full flex flex-col items-center text-center group-hover:border-primary/30 transition-all overflow-hidden">
                <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-20 transition-opacity">
                  <Sparkles size={80} className="text-primary" />
                </div>

                <div className="w-20 h-20 rounded-2xl flex items-center justify-center mb-8 relative">
                  <div
                    className="absolute inset-0 rounded-2xl blur-lg opacity-40 group-hover:animate-pulse"
                    style={{ backgroundColor: service.color }}
                  />
                  <div className="relative z-10 p-5 bg-navy-dark/80 rounded-2xl border border-white/10 group-hover:border-primary/50 transition-colors">
                    <service.icon className="w-10 h-10" style={{ color: service.color }} />
                  </div>
                </div>

                <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-primary transition-colors">
                  {service.title}
                </h3>
                <p className="text-slate-400 leading-relaxed mb-8 flex-1">{service.desc}</p>

                {/* See Details Button */}
                <motion.button
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => setSelected(service.id)}
                  className="w-full py-3 rounded-xl border border-primary/40 text-primary text-sm font-semibold hover:bg-primary/10 hover:border-primary transition-all"
                >
                  See Details →
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Pricing Modal */}
      <AnimatePresence>
        {selected && activeService && pricing && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm z-[999] flex items-center justify-center px-4"
          >
            <motion.div
              initial={{ opacity: 0, y: 40, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.95 }}
              transition={{ type: 'spring', stiffness: 300, damping: 25 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-navy-dark border border-primary/20 rounded-3xl p-10 max-w-md w-full relative shadow-2xl"
            >
              <button
                onClick={() => setSelected(null)}
                className="absolute top-5 right-5 text-slate-400 hover:text-white transition-colors"
              >
                <X size={22} />
              </button>

              <div className="mb-2">
                <activeService.icon className="w-10 h-10 mb-4" style={{ color: activeService.color }} />
              </div>
              <h3 className="text-3xl font-bold text-white mb-2">{activeService.title}</h3>
              <span className="inline-block bg-primary/10 border border-primary/30 text-primary text-xs font-bold px-4 py-1.5 rounded-full mb-6">
                {pricing.price}
              </span>

              <hr className="border-white/10 mb-6" />

              <ul className="flex flex-col gap-3 mb-8">
                {pricing.features.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-sm text-slate-300 leading-relaxed">
                    <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                    {f}
                  </li>
                ))}
              </ul>

              {/* Order Now Button */}
              <motion.a
                href="#contact"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => setSelected(null)}
                className="block w-full py-4 bg-primary text-navy-dark font-bold text-center rounded-2xl hover:shadow-[0_0_28px_rgba(0,180,255,0.55)] transition-all text-base"
              >
                 Order Now
              </motion.a>
              <p className="text-center text-slate-500 text-xs mt-3">
             Free consultation available · Fast response within hours
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
