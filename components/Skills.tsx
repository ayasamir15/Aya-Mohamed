
import React from 'react';
import type { Skill } from '../types';

interface SkillsProps {
  skills: Skill[];
}

const Skills: React.FC<SkillsProps> = ({ skills }) => {
  return (
    <section id="skills" className="py-20 animate-on-scroll">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold">Skills & Tools</h2>
        <p className="text-light/70 mt-2">The technologies and software I use to bring ideas to life.</p>
      </div>
      <div className="max-w-4xl mx-auto flex flex-wrap justify-center gap-4">
        {skills.map((skill, index) => (
          <div
            key={skill.name}
            className="bg-secondary p-4 rounded-lg flex items-center space-x-3 shadow-md hover:bg-accent transition-colors duration-300 animate-fade-in-up"
            style={{ animationDelay: `${index * 0.05}s` }}
          >
            <span className="text-highlight">{skill.icon}</span>
            <span className="font-medium">{skill.name}</span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
