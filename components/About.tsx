
import React from 'react';
import { motion } from 'framer-motion';
import { RESUME_DATA } from '../constants';

export const About: React.FC = () => {
  return (
    <section id="about" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <h2 className="font-futuristic text-4xl font-bold mb-6 flex items-center">
              <span className="text-cyan-500 mr-4">01.</span> ABOUT ME
            </h2>
            <div className="grid md:grid-cols-3 gap-8 items-start">
               <div className="md:col-span-2 space-y-6 text-gray-400 leading-relaxed text-lg">
                  <p>
                    Hello! I'm <span className="text-white font-medium">Shivam Agrahari</span>, a passionate full-stack developer currently based in Vaishali. I enjoy building things that live on the internet, whether that be websites, applications, or anything in between.
                  </p>
                  <p>
                    My journey in web development started back in 2021, and since then, I've had the privilege of working with a start-up, a medium-sized company, and several individual clients as a freelancer. 
                  </p>
                  <p>
                    I am currently pursuing my <span className="text-white font-medium">B.Tech in CSE (2021-2025)</span>. My main focus these days is building accessible, inclusive products and digital experiences at Universe Capital.
                  </p>
               </div>
               
               <div className="grid grid-cols-2 gap-4">
                  <div className="glass p-6 rounded-2xl flex flex-col items-center justify-center text-center">
                    <span className="font-futuristic text-3xl font-bold text-cyan-400 mb-1">10+</span>
                    <span className="text-[10px] text-gray-500 uppercase tracking-widest">Projects</span>
                  </div>
                  <div className="glass p-6 rounded-2xl flex flex-col items-center justify-center text-center">
                    <span className="font-futuristic text-3xl font-bold text-purple-400 mb-1">2+</span>
                    <span className="text-[10px] text-gray-500 uppercase tracking-widest">Years XP</span>
                  </div>
                  <div className="glass p-6 rounded-2xl flex flex-col items-center justify-center text-center col-span-2">
                    <span className="font-futuristic text-2xl font-bold text-white mb-1">Next.js Expert</span>
                    <span className="text-[10px] text-gray-500 uppercase tracking-widest">Specialization</span>
                  </div>
               </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
