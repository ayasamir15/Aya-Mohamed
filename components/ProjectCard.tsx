
import React from 'react';
import type { Project } from '../types';

interface ProjectCardProps {
  project: Project;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
  return (
    <div className="bg-secondary rounded-lg overflow-hidden shadow-lg group transform transition-transform duration-300 hover:-translate-y-2">
      <div className="relative">
        <img src={project.imageUrl} alt={project.title} className="w-full h-56 object-cover" />
        <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
           <a
            href={project.projectUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-white border-2 border-highlight py-2 px-6 rounded-full bg-highlight/80 hover:bg-highlight"
          >
            View Project
          </a>
        </div>
      </div>
      <div className="p-6">
        <h3 className="text-xl font-bold mb-2">{project.title}</h3>
        <p className="text-light/70 text-sm">{project.description}</p>
      </div>
    </div>
  );
};

export default ProjectCard;
