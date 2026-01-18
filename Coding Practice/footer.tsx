
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="py-12 border-t border-white/5">
      <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="text-2xl font-bold tracking-tighter">
          ID<span className="text-purple-500">.</span>
        </div>
        <p className="text-zinc-500 text-sm">
          &copy; {new Date().getFullYear()} Ikirezi Diana. All rights reserved.
        </p>
        <div className="flex space-x-6">
          <a href="#" className="text-zinc-400 hover:text-purple-500 transition-colors">LinkedIn</a>
          <a href="#" className="text-zinc-400 hover:text-purple-500 transition-colors">GitHub</a>
          <a href="#" className="text-zinc-400 hover:text-purple-500 transition-colors">Twitter</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
