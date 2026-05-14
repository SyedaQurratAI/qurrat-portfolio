import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLinkIcon, Linkedin, Github } from 'lucide-react';
import { Project } from '../../../constants/projects';
import Magnetic from '../../Magnetic';

interface ProjectCardProps {
  project: Project;
  onViewDetails: (project: Project) => void;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, onViewDetails }) => {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.3 }}
      className="bg-gray-800/50 backdrop-blur-sm rounded-xl overflow-hidden border border-gray-700 group hover:border-cyan-400/50 transition-colors"
    >
      <div className="relative h-48 overflow-hidden">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent opacity-60" />
        <div className="absolute top-4 left-4">
          <span className="px-3 py-1 bg-cyan-400/90 text-black text-[10px] font-bold uppercase tracking-wider rounded-full">
            {project.category}
          </span>
        </div>
      </div>

      <div className="p-6">
        <h3 className="text-xl font-bold mb-2 group-hover:text-cyan-400 transition-colors">
          {project.title}
        </h3>
        <p className="text-gray-400 mb-4 text-sm line-clamp-2 h-10">
          {project.description}
        </p>
        
        <div className="flex flex-wrap gap-2 mb-6">
          {project.tags.slice(0, 3).map((tag) => (
            <span key={tag} className="text-[10px] text-cyan-400/80 bg-cyan-400/10 px-2 py-0.5 rounded border border-cyan-400/20">
              {tag}
            </span>
          ))}
          {project.tags.length > 3 && (
            <span className="text-[10px] text-gray-500 py-0.5">
              +{project.tags.length - 3} more
            </span>
          )}
        </div>

        <div className="flex justify-between items-center">
          <Magnetic>
            <button
              onClick={() => onViewDetails(project)}
              className="text-cyan-400 text-sm font-medium hover:underline flex items-center gap-1 group/btn"
            >
              View Details
              <span className="block transition-transform group-hover/btn:translate-x-1">→</span>
            </button>
          </Magnetic>
          <div className="flex gap-3">
            {project.links.github && (
              <Magnetic>
                <a href={project.links.github} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors">
                  <Github size={18} />
                </a>
              </Magnetic>
            )}
            {project.links.linkedin && (
              <Magnetic>
                <a href={project.links.linkedin} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors">
                  <Linkedin size={18} />
                </a>
              </Magnetic>
            )}
            {project.links.live && (
              <Magnetic>
                <a href={project.links.live} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors">
                  <ExternalLinkIcon size={18} />
                </a>
              </Magnetic>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default ProjectCard;

