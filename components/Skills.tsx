
import React from 'react';
import { motion } from 'framer-motion';
import { SKILL_CATEGORIES } from '../constants';

export const Skills: React.FC = () => {
  return (
    <section id="skills" className="py-24 bg-gray-950/30">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-6xl mx-auto"
        >
          <h2 className="font-futuristic text-4xl font-bold mb-16 text-center">
            <span className="text-cyan-500">02.</span> TECH STACK
          </h2>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {SKILL_CATEGORIES.map((cat, idx) => (
              <motion.div
                key={cat.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="glass p-8 rounded-[32px] hover:border-cyan-500/50 transition-all duration-500 group"
              >
                <h3 className="font-futuristic text-sm tracking-widest text-cyan-400 uppercase mb-6 pb-2 border-b border-white/10 group-hover:border-cyan-500/30">
                  {cat.name}
                </h3>
                <div className="flex flex-wrap gap-3">
                  {cat.skills.map((skill) => (
                    <span 
                      key={skill}
                      className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/5 text-gray-300 text-sm font-medium hover:bg-white/10 hover:text-white transition-all cursor-default"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
