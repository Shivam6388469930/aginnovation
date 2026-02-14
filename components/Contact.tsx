
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, MapPin, Phone, Mail, CheckCircle2, Loader2 } from 'lucide-react';
import { RESUME_DATA } from '../constants';

export const Contact: React.FC = () => {
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'sending' | 'success'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setStatus('success');
    setFormState({ name: '', email: '', message: '' });
    
    setTimeout(() => setStatus('idle'), 5000);
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-6xl mx-auto"
        >
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <div>
              <h2 className="font-futuristic text-4xl font-bold mb-6">
                <span className="text-cyan-500">05.</span> GET IN TOUCH
              </h2>
              <p className="text-gray-400 text-lg mb-12 max-w-md">
                I'm currently looking for new opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!
              </p>
              
              <div className="space-y-8">
                <div className="flex items-center space-x-6 group">
                  <div className="w-12 h-12 glass rounded-2xl flex items-center justify-center text-cyan-400 group-hover:bg-cyan-500 group-hover:text-gray-950 transition-all duration-300">
                    <Mail size={24} />
                  </div>
                  <div>
                    <h4 className="text-xs font-futuristic tracking-widest text-gray-500 uppercase">Email</h4>
                    <p className="text-white font-medium">{RESUME_DATA.email}</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-6 group">
                  <div className="w-12 h-12 glass rounded-2xl flex items-center justify-center text-purple-400 group-hover:bg-purple-500 group-hover:text-gray-950 transition-all duration-300">
                    <Phone size={24} />
                  </div>
                  <div>
                    <h4 className="text-xs font-futuristic tracking-widest text-gray-500 uppercase">Phone</h4>
                    <p className="text-white font-medium">{RESUME_DATA.phone}</p>
                  </div>
                </div>

                <div className="flex items-center space-x-6 group">
                  <div className="w-12 h-12 glass rounded-2xl flex items-center justify-center text-pink-400 group-hover:bg-pink-500 group-hover:text-gray-950 transition-all duration-300">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <h4 className="text-xs font-futuristic tracking-widest text-gray-500 uppercase">Location</h4>
                    <p className="text-white font-medium">Vaishali, India</p>
                  </div>
                </div>
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="glass p-10 rounded-[48px] relative min-h-[500px] flex flex-col justify-center"
            >
              <AnimatePresence mode="wait">
                {status === 'success' ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 1.1 }}
                    className="flex flex-col items-center text-center space-y-6"
                  >
                    <div className="w-24 h-24 bg-cyan-500/20 rounded-full flex items-center justify-center border-2 border-cyan-500 animate-pulse">
                      <CheckCircle2 size={48} className="text-cyan-400" />
                    </div>
                    <div>
                      <h3 className="font-futuristic text-2xl font-bold mb-2">TRANSMISSION RECEIVED</h3>
                      <p className="text-gray-400">Thank you for reaching out. I'll get back to you shortly.</p>
                    </div>
                    <button 
                      onClick={() => setStatus('idle')}
                      className="text-cyan-400 font-futuristic text-xs tracking-widest hover:underline"
                    >
                      SEND ANOTHER MESSAGE
                    </button>
                  </motion.div>
                ) : (
                  <motion.form 
                    key="form"
                    onSubmit={handleSubmit} 
                    className="space-y-6"
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    <div className="space-y-2">
                      <label className="text-xs font-futuristic tracking-[0.2em] text-gray-400 uppercase">Your Name</label>
                      <input
                        type="text"
                        required
                        value={formState.name}
                        onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                        className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 outline-none focus:border-cyan-500/50 transition-colors text-white"
                        placeholder="Enter your name"
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <label className="text-xs font-futuristic tracking-[0.2em] text-gray-400 uppercase">Email Address</label>
                      <input
                        type="email"
                        required
                        value={formState.email}
                        onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                        className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 outline-none focus:border-cyan-500/50 transition-colors text-white"
                        placeholder="hello@example.com"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs font-futuristic tracking-[0.2em] text-gray-400 uppercase">Message</label>
                      <textarea
                        rows={5}
                        required
                        value={formState.message}
                        onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                        className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 outline-none focus:border-cyan-500/50 transition-colors text-white resize-none"
                        placeholder="Tell me about your project..."
                      />
                    </div>

                    <motion.button
                      disabled={status === 'sending'}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      type="submit"
                      className="w-full bg-cyan-500 text-gray-950 font-futuristic font-black py-5 rounded-2xl hover:bg-cyan-400 transition-all flex items-center justify-center space-x-3 shadow-[0_0_20px_rgba(6,182,212,0.3)] group relative overflow-hidden disabled:opacity-70"
                    >
                      {status === 'sending' ? (
                        <Loader2 className="animate-spin" size={24} />
                      ) : (
                        <>
                          <span>SEND TRANSMISSION</span>
                          <Send size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                        </>
                      )}
                    </motion.button>
                    
                    <p className="text-[10px] text-gray-500 text-center uppercase tracking-widest mt-4">
                      Encrypted End-to-End Delivery
                    </p>
                  </motion.form>
                )}
              </AnimatePresence>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
