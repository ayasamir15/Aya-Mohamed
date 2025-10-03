
import React from 'react';
import type { Project } from '../types';
import ProjectCard from './ProjectCard';

interface PortfolioProps {
  projects: Project[];
}

const Portfolio: React.FC<PortfolioProps> = ({ projects }) => {
  return (
    <section id="portfolio" className="py-20 animate-on-scroll">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold">My Work</h2>
        <p className="text-light/70 mt-2">A selection of my recent projects.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
        {projects.map((project, index) => (
          <div key={project.id} className="animate-fade-in-up" style={{ animationDelay: `${index * 0.1}s` }}>
            <ProjectCard project={project} />
          </div>
        ))}
      </div>
    </section>
  );
};

export default Portfolio;
