
import React from 'react';
import { motion } from 'framer-motion';
import { PROJECTS } from '../constants';
import { Github, ExternalLink } from 'lucide-react';

export const Projects: React.FC = () => {
  return (
    <section id="projects" className="py-24 bg-gray-950/20">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-6xl mx-auto"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-4">
            <div>
              <h2 className="font-futuristic text-4xl font-bold mb-4">
                <span className="text-cyan-500">04.</span> SELECTED WORK
              </h2>
              <p className="text-gray-400 max-w-lg">
                A showcase of my recent full-stack applications and professional client projects.
              </p>
            </div>
            <a href="#" className="text-cyan-400 font-futuristic text-sm tracking-widest hover:underline uppercase">
              See All Projects
            </a>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {PROJECTS.map((project, idx) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="group relative flex flex-col glass rounded-[40px] overflow-hidden hover:translate-y-[-10px] transition-all duration-500"
              >
                {/* Image Wrap */}
                <div className="relative h-60 overflow-hidden">
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700"
                  />
                  <div className="absolute inset-0 bg-gray-950/40 group-hover:bg-transparent transition-all" />
                  
                  {/* Floating Action Links */}
                  <div className="absolute bottom-4 right-4 flex space-x-2 opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500">
                    {project.githubLink && (
                      <a href={project.githubLink} className="w-10 h-10 bg-white text-gray-950 rounded-full flex items-center justify-center hover:bg-cyan-400 transition-colors">
                        <Github size={18} />
                      </a>
                    )}
                    <a href={project.liveLink} className="w-10 h-10 bg-cyan-500 text-gray-950 rounded-full flex items-center justify-center hover:bg-white transition-colors">
                      <ExternalLink size={18} />
                    </a>
                  </div>
                </div>

                <div className="p-8 flex flex-col flex-grow">
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tech.map(t => (
                      <span key={t} className="text-[10px] font-bold uppercase tracking-wider text-cyan-400/80 bg-cyan-400/5 px-2 py-0.5 rounded border border-cyan-400/10">
                        {t}
                      </span>
                    ))}
                  </div>
                  <h3 className="font-futuristic text-xl font-bold text-white mb-3 group-hover:text-cyan-400 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-gray-400 text-sm leading-relaxed mb-6">
                    {project.description}
                  </p>
                  
                  <div className="mt-auto flex items-center text-gray-500 text-xs font-futuristic tracking-[0.2em] group-hover:text-white transition-colors">
                    EXPLORE CASE STUDY 
                    <motion.span className="ml-2 group-hover:translate-x-2 transition-transform">&rarr;</motion.span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
