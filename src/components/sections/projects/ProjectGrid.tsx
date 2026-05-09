import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Project, Category } from '../../../constants/projects';
import CategoryBar from './CategoryBar';
import ProjectCard from './ProjectCard';
import { XIcon } from 'lucide-react';

interface ProjectGridProps {
  projects: Project[];
}

const ProjectGrid: React.FC<ProjectGridProps> = ({ projects }) => {
  const [activeCategory, setActiveCategory] = useState<Category>('All');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All') return projects;
    return projects.filter((project) => project.category === activeCategory);
  }, [activeCategory, projects]);

  return (
    <div className="w-full">
      <CategoryBar activeCategory={activeCategory} setActiveCategory={setActiveCategory} />

      <motion.div 
        layout
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
      >
        <AnimatePresence mode="popLayout">
          {filteredProjects.length > 0 ? (
            filteredProjects.map((project) => (
              <ProjectCard 
                key={project.id} 
                project={project} 
                onViewDetails={setSelectedProject} 
              />
            ))
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="col-span-full py-20 text-center"
            >
              <div className="inline-block p-6 rounded-2xl bg-gray-800/30 border border-gray-700/50 backdrop-blur-sm">
                <h3 className="text-xl font-semibold text-gray-300 mb-2">Coming Soon</h3>
                <p className="text-gray-500">I'm currently working on some exciting projects in this category!</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Modal Integration */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            className="fixed inset-0 bg-black/90 z-[100] flex items-center justify-center p-4 md:p-8 overflow-y-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              className="bg-gray-900 rounded-2xl w-full max-w-4xl overflow-hidden relative border border-gray-800 shadow-2xl my-auto"
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                className="absolute top-4 right-4 text-gray-400 hover:text-white bg-gray-800/80 hover:bg-gray-700 p-2 rounded-full z-20 transition-colors"
                onClick={() => setSelectedProject(null)}
              >
                <XIcon size={20} />
              </button>

              <div className="flex flex-col md:flex-row">
                <div className="md:w-1/2 h-64 md:h-auto relative">
                  <img src={selectedProject.image} className="w-full h-full object-cover" alt={selectedProject.title} />
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent md:bg-gradient-to-r" />
                </div>

                <div className="md:w-1/2 p-8 md:p-12 flex flex-col justify-center">
                  <div className="mb-6">
                    <span className="text-cyan-400 text-xs font-bold uppercase tracking-[0.2em] mb-2 block">
                      {selectedProject.category}
                    </span>
                    <h3 className="text-3xl font-bold text-white mb-4">{selectedProject.title}</h3>
                    <div className="w-12 h-1 bg-cyan-400 mb-6"></div>
                    <p className="text-gray-300 leading-relaxed whitespace-pre-line text-sm md:text-base">
                      {selectedProject.details || selectedProject.description}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2 mb-8">
                    {selectedProject.tags.map((tag) => (
                      <span key={tag} className="text-[10px] md:text-xs text-gray-400 bg-gray-800 px-3 py-1 rounded-full border border-gray-700">
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-col sm:flex-row gap-4 mt-auto">
                    {selectedProject.links.live && (
                      <a 
                        href={selectedProject.links.live} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="flex-1 text-center py-3 bg-cyan-500 hover:bg-cyan-400 text-black font-bold rounded-xl transition-colors shadow-lg shadow-cyan-500/20"
                      >
                        Live Demo
                      </a>
                    )}
                    {selectedProject.links.linkedin && (
                      <a 
                        href={selectedProject.links.linkedin} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="flex-1 text-center py-3 border border-gray-700 hover:border-cyan-500/50 text-white font-bold rounded-xl transition-all"
                      >
                        LinkedIn
                      </a>
                    )}
                    {selectedProject.links.github && (
                      <a 
                        href={selectedProject.links.github} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="flex-1 text-center py-3 bg-gray-800 hover:bg-gray-700 text-white font-bold rounded-xl transition-all"
                      >
                        Source Code
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ProjectGrid;
