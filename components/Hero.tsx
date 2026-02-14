
import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, Github, Linkedin, ExternalLink } from 'lucide-react';
import { RESUME_DATA } from '../constants';

export const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      <div className="container mx-auto px-6 relative z-10 grid lg:grid-cols-2 gap-12 items-center">
        
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="inline-block px-4 py-1.5 rounded-full border border-cyan-500/30 bg-cyan-500/5 text-cyan-400 text-xs font-bold uppercase tracking-[0.3em] mb-6"
          >
            Available for new opportunities
          </motion.span>
          
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-futuristic font-black mb-6 leading-tight">
            SHIVAM <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-purple-500 to-cyan-400 bg-[length:200%_auto] animate-[gradient_8s_linear_infinite]">
              AGRAHARI
            </span>
          </h1>
          
          <p className="text-gray-400 text-lg md:text-xl max-w-xl mb-10 leading-relaxed font-light">
            Crafting futuristic digital experiences. I am a <span className="text-white font-medium">Full-Stack Developer</span> specializing in building scalable web applications with Next.js and high-performance backends.
          </p>
          
          <div className="flex flex-wrap gap-4">
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="#projects"
              className="px-8 py-4 bg-cyan-500 text-gray-950 font-bold rounded-full hover:bg-cyan-400 transition-all flex items-center group shadow-[0_0_20px_rgba(6,182,212,0.5)]"
            >
              View My Work
              <motion.span className="ml-2 group-hover:translate-x-1 transition-transform">
                <ExternalLink size={18} />
              </motion.span>
            </motion.a>
            
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="#contact"
              className="px-8 py-4 bg-transparent text-white border border-white/20 font-bold rounded-full hover:bg-white/5 transition-all flex items-center"
            >
              Let's Talk
            </motion.a>
          </div>

          <div className="mt-12 flex items-center space-x-6">
            <a href={RESUME_DATA.github} target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-cyan-400 transition-colors">
              <Github size={24} />
            </a>
            <a href={RESUME_DATA.linkedin} target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-cyan-400 transition-colors">
              <Linkedin size={24} />
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="relative hidden lg:flex items-center justify-center"
        >
          {/* Futuristic Visual */}
          <div className="relative w-[500px] h-[500px]">
             {/* Spinning Rings */}
             <motion.div 
               animate={{ rotate: 360 }}
               transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
               className="absolute inset-0 border-2 border-dashed border-cyan-500/20 rounded-full"
             />
             <motion.div 
               animate={{ rotate: -360 }}
               transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
               className="absolute inset-8 border border-purple-500/30 rounded-full"
             />
             <motion.div 
               animate={{ rotate: 360 }}
               transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
               className="absolute inset-20 border-2 border-dashed border-cyan-500/10 rounded-full"
             />
             
             {/* Main Image Container */}
             <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-80 h-80 rounded-[40px] bg-gradient-to-br from-cyan-900/40 to-purple-900/40 border border-white/20 overflow-hidden glass animate-float">
                  <img 
                    src="https://picsum.photos/seed/shivam/800/800" 
                    alt="Shivam" 
                    className="w-full h-full object-cover grayscale opacity-80"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-transparent to-transparent" />
                </div>
             </div>
             
             {/* Floating Badges */}
             <motion.div 
               animate={{ y: [0, -10, 0] }}
               transition={{ duration: 4, repeat: Infinity }}
               className="absolute top-20 -right-4 px-4 py-2 glass rounded-2xl border border-white/10 text-xs font-bold"
             >
                <span className="text-cyan-400">#</span> React Engineer
             </motion.div>
             
             <motion.div 
               animate={{ y: [0, 10, 0] }}
               transition={{ duration: 5, repeat: Infinity }}
               className="absolute bottom-20 -left-4 px-4 py-2 glass rounded-2xl border border-white/10 text-xs font-bold"
             >
                <span className="text-purple-400">&gt;_</span> Node.js Expert
             </motion.div>
          </div>
        </motion.div>
      </div>

      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center space-y-2 opacity-50"
      >
        <span className="text-[10px] uppercase tracking-[0.3em]">Scroll Down</span>
        <ArrowDown size={16} />
      </motion.div>
    </section>
  );
};
