
import React from 'react';
import { Github, Linkedin, Mail } from 'lucide-react';
import { RESUME_DATA } from '../constants';

export const Footer: React.FC = () => {
  return (
    <footer className="py-12 border-t border-white/10 mt-12 bg-gray-950/50">
      <div className="container mx-auto px-6 flex flex-col items-center">
        <div className="flex items-center space-x-6 mb-8">
           <a href={RESUME_DATA.github} target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-white transition-colors">
              <Github size={20} />
            </a>
            <a href={RESUME_DATA.linkedin} target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-white transition-colors">
              <Linkedin size={20} />
            </a>
            <a href={`mailto:${RESUME_DATA.email}`} className="text-gray-500 hover:text-white transition-colors">
              <Mail size={20} />
            </a>
        </div>
        
        <p className="text-gray-500 text-xs font-futuristic tracking-[0.2em] mb-4 text-center">
          DESIGNED & BUILT BY SHIVAM AGRAHARI
        </p>
        
        <p className="text-gray-600 text-[10px] uppercase tracking-widest">
          © {new Date().getFullYear()} ALL SYSTEMS OPERATIONAL
        </p>
      </div>
    </footer>
  );
};
