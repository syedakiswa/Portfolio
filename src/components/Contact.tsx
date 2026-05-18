import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Send, Mail, MapPin, Phone, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';
import { cn } from '../lib/utils';

export const Contact = () => {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [phoneError, setPhoneError] = useState('');

  const validatePhone = (phone: string) => {
    // Accepts formats: +92XXXXXXXXXX, 03XXXXXXXXX, international formats
    const phoneRegex = /^(\+?\d{1,3}[-.\s]?)?(\(?\d{2,4}\)?[-.\s]?)?\d{3,4}[-.\s]?\d{4}$/;
    return phoneRegex.test(phone.replace(/\s/g, ''));
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    // Only allow digits, +, -, spaces, (, )
    const cleaned = value.replace(/[^\d\s\+\-\(\)]/g, '');
    e.target.value = cleaned;

    if (cleaned && !validatePhone(cleaned)) {
      setPhoneError('Please enter a valid phone number (e.g. +92 300 1234567)');
    } else {
      setPhoneError('');
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData);

    // Validate phone before submitting
    if (data.phone && !validatePhone(data.phone as string)) {
      setPhoneError('Please enter a valid phone number');
      return;
    }

    setStatus('loading');

    try {
      const response = await fetch('https://formspree.io/f/xnjrqbbe', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          email: data.email,
          phone: data.phone || 'Not provided',
          message: `${data.name} says: ${data.message}`,
          _subject: `New Portfolio Message from ${data.name}`
        })
      });

      if (response.ok) {
        setStatus('success');
        setPhoneError('');
        (e.target as HTMLFormElement).reset();
      } else {
        setStatus('error');
      }
    } catch (error) {
      setStatus('error');
    }
  };

  return (
    <section id="contact" className="py-24 px-6 relative">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Info Side */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-primary font-bold uppercase tracking-widest text-sm mb-4 block">Get In Touch</span>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-8">Ready to Start Your <br /> <span className="text-primary italic">Next Big Project?</span></h2>
            
            <p className="text-slate-400 text-lg mb-12 leading-relaxed">
              I'm always open to discussing new projects, creative ideas or opportunities to be part of your visions.
            </p>

            <div className="space-y-8">
              {[
                { icon: Mail, label: 'Email Me', value: 'kiswawebai@gmail.com' },
                { icon: MapPin, label: 'Location', value: 'Karachi, Pakistan' },
              ].map((item, i) => (
                <div key={i} className="flex gap-6 group">
                  <div className="w-14 h-14 rounded-2xl glass border-white/5 flex items-center justify-center text-primary group-hover:bg-primary/20 group-hover:border-primary/30 transition-all">
                    <item.icon size={24} />
                  </div>
                  <div>
                    <div className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-1">{item.label}</div>
                    <div className="text-lg font-bold text-white">{item.value}</div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Form Side */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass border-white/5 p-8 md:p-12 rounded-[2.5rem] relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 blur-[60px] -z-10" />
            
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Full Name */}
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-slate-400 px-1">Full Name</label>
                <input 
                  type="text" 
                  name="name" 
                  required
                  placeholder="John Doe"
                  className="w-full px-6 py-4 bg-navy-dark/50 border border-white/10 rounded-2xl text-white placeholder:text-slate-600 focus:border-primary outline-none transition-colors"
                />
              </div>

              {/* Email + Phone side by side on larger screens */}
              <div className="grid sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-slate-400 px-1">Email Address</label>
                  <input 
                    type="email" 
                    name="email" 
                    required
                    placeholder="john@example.com"
                    className="w-full px-6 py-4 bg-navy-dark/50 border border-white/10 rounded-2xl text-white placeholder:text-slate-600 focus:border-primary outline-none transition-colors"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-slate-400 px-1">
                    Phone Number
                    <span className="ml-1 normal-case text-slate-600 font-normal">(optional)</span>
                  </label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none select-none">
                      <Phone size={16} />
                    </span>
                    <input 
                      type="tel" 
                      name="phone"
                      placeholder="+92 "
                      onChange={handlePhoneChange}
                      maxLength={20}
                      className={cn(
                        "w-full pl-10 pr-4 py-4 bg-navy-dark/50 border rounded-2xl text-white placeholder:text-slate-600 focus:border-primary outline-none transition-colors",
                        phoneError ? "border-red-500/60" : "border-white/10"
                      )}
                    />
                  </div>
                  {phoneError && (
                    <motion.p
                      initial={{ opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="text-xs text-red-400 px-1 flex items-center gap-1"
                    >
                      <AlertCircle size={12} />
                      {phoneError}
                    </motion.p>
                  )}
                </div>
              </div>

              {/* Message */}
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-slate-400 px-1">Message</label>
                <textarea 
                  name="message" 
                  required
                  rows={5}
                  placeholder="Tell me about your project..."
                  className="w-full px-6 py-4 bg-navy-dark/50 border border-white/10 rounded-2xl text-white placeholder:text-slate-600 focus:border-primary outline-none transition-colors resize-none"
                />
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                disabled={status === 'loading' || !!phoneError}
                className={cn(
                  "w-full py-5 rounded-2xl font-bold flex items-center justify-center gap-2 transition-all",
                  status === 'loading' || phoneError
                    ? 'bg-slate-800 text-slate-500 cursor-not-allowed'
                    : 'bg-primary text-navy-dark hover:shadow-[0_0_30px_var(--primary-glow)]'
                )}
              >
                {status === 'loading' ? (
                  <>Sending Message <Loader2 className="animate-spin" size={20} /></>
                ) : (
                  <>Send Message <Send size={20} /></>
                )}
              </motion.button>

              {status === 'success' && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center gap-3 p-4 bg-green-500/10 border border-green-500/20 rounded-2xl text-green-400"
                >
                  <CheckCircle size={20} />
                  <span className="text-sm font-medium">Message sent successfully! I'll get back to you soon.</span>
                </motion.div>
              )}

              {status === 'error' && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center gap-3 p-4 bg-red-500/10 border border-red-500/20 rounded-2xl text-red-400"
                >
                  <AlertCircle size={20} />
                  <span className="text-sm font-medium">Something went wrong. Please try again or email me directly.</span>
                </motion.div>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};