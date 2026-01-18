
import React from 'react';

const Work: React.FC = () => {
  const experiences = [
    {
      role: "Customer Experience & Creatives Intern",
      company: "Tech Dynamic",
      period: "2023 - Present",
      description: "Driving user satisfaction through intuitive creative designs and professional support."
    },
    {
      role: "Assistant Project Manager",
      company: "Innovate Global",
      period: "2022 - 2023",
      description: "Assisting in project life cycles, ensuring milestones are met with technical excellence."
    },
    {
      role: "Volunteer at Red Cross",
      company: "International Red Cross",
      period: "2021 - 2022",
      description: "Contributing to humanitarian efforts and building resilient community solutions."
    }
  ];

  return (
    <div className="container mx-auto px-6">
      <div className="text-center mb-16">
        <h2 className="text-purple-500 font-semibold tracking-widest uppercase mb-4">Experience</h2>
        <h3 className="text-4xl md:text-5xl font-bold tracking-tight">Professional Journey</h3>
      </div>
      <div className="max-w-4xl mx-auto space-y-6">
        {experiences.map((exp, index) => (
          <div 
            key={index} 
            className="group flex flex-col md:flex-row md:items-center justify-between p-8 rounded-3xl bg-black border border-white/5 hover:border-purple-500/20 transition-all"
          >
            <div className="space-y-2">
              <span className="text-sm text-purple-500/80 font-medium">{exp.period}</span>
              <h4 className="text-2xl font-bold group-hover:text-purple-400 transition-colors">{exp.role}</h4>
              <p className="text-zinc-500 font-medium">{exp.company}</p>
            </div>
            <div className="mt-4 md:mt-0 flex items-center space-x-6">
              <p className="hidden lg:block text-zinc-400 text-sm max-w-[250px] italic">
                {exp.description}
              </p>
              <button className="p-3 rounded-full border border-zinc-800 group-hover:border-purple-500/50 group-hover:bg-purple-500/10 transition-all">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                </svg>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Work;
