
import React from 'react';

const Testimonials: React.FC = () => {
  return (
    <div className="container mx-auto px-6">
      <div className="relative max-w-5xl mx-auto bg-zinc-900/40 rounded-[3rem] p-12 md:p-20 overflow-hidden border border-white/5">
        <div className="absolute top-10 left-10 text-purple-500/20">
          <svg className="w-24 h-24" fill="currentColor" viewBox="0 0 24 24">
            <path d="M14.017 21L14.017 18C14.017 16.8954 14.9125 16 16.0171 16H19.0171C19.5694 16 20.0171 15.5523 20.0171 15V9C20.0171 8.44772 19.5694 8 19.0171 8H15.0171C14.4648 8 14.0171 7.55228 14.0171 7V5C14.0171 4.44772 14.4648 4 15.0171 4H20.0171C21.1217 4 22.0171 4.89543 22.0171 6V15C22.0171 18.3137 19.3308 21 16.0171 21H14.0171ZM2.01709 21L2.01709 18C2.01709 16.8954 2.91252 16 4.01709 16H7.01709C7.56937 16 8.01709 15.5523 8.01709 15V9C8.01709 8.44772 7.56937 8 7.01709 8H3.01709C2.46481 8 2.01709 7.55228 2.01709 7V5C2.01709 4.44772 2.46481 4 3.01709 4H8.01709C9.12166 4 10.0171 4.89543 10.0171 6V15C10.0171 18.3137 7.33076 21 4.01709 21H2.01709Z" />
          </svg>
        </div>

        <div className="relative z-10 flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1 text-center md:text-left">
            <h2 className="text-purple-500 font-semibold tracking-widest uppercase mb-4">Testimonials</h2>
            <p className="text-2xl md:text-3xl font-medium leading-relaxed mb-8 italic text-zinc-300">
              "I had the pleasure of working with Diana, and I can confidently say their expertise and dedication exceeded my expectations. Diana was incredibly responsive to feedback and provided innovative solutions."
            </p>
            <div>
              <h4 className="text-xl font-bold">Linda Cosgrove</h4>
              <p className="text-zinc-500">Project Director, Creatives Inc.</p>
            </div>
          </div>
          <div className="flex-shrink-0 relative">
            <div className="absolute inset-0 bg-purple-500 blur-2xl opacity-20 animate-pulse"></div>
            <img 
              src="https://picsum.photos/id/177/300/300" 
              alt="Linda Cosgrove" 
              className="relative w-48 h-48 md:w-64 md:h-64 rounded-3xl object-cover grayscale"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Testimonials;
