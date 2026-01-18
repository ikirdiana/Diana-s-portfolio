
import React from 'react';

interface SkillCardProps {
  title: string;
  description: string;
  icon: React.ReactNode;
}

const SkillCard: React.FC<SkillCardProps> = ({ title, description, icon }) => (
  <div className="group p-8 rounded-3xl bg-zinc-900/50 border border-white/5 hover:border-purple-500/30 transition-all duration-300 hover:-translate-y-2">
    <div className="w-12 h-12 bg-purple-500/10 rounded-xl flex items-center justify-center text-purple-500 mb-6 group-hover:scale-110 transition-transform">
      {icon}
    </div>
    <h3 className="text-xl font-bold mb-4">{title}</h3>
    <p className="text-zinc-400 text-sm leading-relaxed">
      {description}
    </p>
  </div>
);

const Skills: React.FC = () => {
  const skills = [
    {
      title: "Problem-Solving",
      description: "Ability to analyze and resolve technical challenges creatively. Debugging complex issues and finding efficient solutions by optimizing applications performance.",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 18v-5.25m0 0a6.01 6.01 0 001.5-.189m-1.5.189a6.01 6.01 0 01-1.5-.189m3.75 7.478a12.06 12.06 0 01-4.5 0m3.75 2.383a14.406 14.406 0 01-3 0M14.25 18v-.192c0-.983.658-1.823 1.508-2.316a7.5 7.5 0 10-7.517 0c.85.493 1.509 1.333 1.509 2.316V18" />
        </svg>
      )
    },
    {
      title: "Adaptability",
      description: "Staying updated with the ever-evolving tech landscape and quickly adopting new tools. Self-driven research and implementation of emerging technologies.",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
          <path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182m0-4.991v4.99" />
        </svg>
      )
    },
    {
      title: "Management",
      description: "Efficiently balancing multiple projects and meeting deadlines without compromising quality. Prioritizing tasks based on urgency and business impact.",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      )
    }
  ];

  return (
    <div className="container mx-auto px-6">
      <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
        <div className="max-w-2xl">
          <h2 className="text-purple-500 font-semibold tracking-widest uppercase mb-4">My Expertise</h2>
          <h3 className="text-4xl md:text-5xl font-bold tracking-tight">Skill Set & Capabilities</h3>
        </div>
        <p className="text-zinc-500 max-w-sm">
          A unique blend of technical proficiency and soft skills designed to build modern digital experiences.
        </p>
      </div>
      <div className="grid md:grid-cols-3 gap-8">
        {skills.map((skill) => (
          <SkillCard key={skill.title} {...skill} />
        ))}
      </div>
    </div>
  );
};

export default Skills;
