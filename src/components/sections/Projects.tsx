import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import ProjectGrid from './projects/ProjectGrid';
import { PROJECTS_DATA } from '../../data/projects';

interface ProjectsProps {
  setActiveSection: (section: string) => void;
}

const Projects: React.FC<ProjectsProps> = ({ setActiveSection }) => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry: IntersectionObserverEntry) => {
        if (entry.isIntersecting) {
          setActiveSection('projects');
        }
      });
    };

    const options = {
      threshold: 0.1,
      rootMargin: '-20% 0px -20% 0px'
    };

    const observer = new IntersectionObserver(observerCallback, options);

    const currentRef = sectionRef.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, [setActiveSection]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1, 
      transition: { 
        staggerChildren: 0.1,
        delayChildren: 0.2
      } 
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <section className="bg-gray-900/50" id="projects" ref={sectionRef}>
      <div className="container mx-auto px-6 py-24 md:py-32">
        <motion.div
          className="max-w-7xl mx-auto"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.05 }}
          variants={containerVariants}
        >
          <motion.div className="relative mb-16 md:mb-24" variants={itemVariants}>
            <h2 className="text-3xl md:text-4xl font-bold mb-2">
              Featured <span className="text-cyan-400">Projects</span>
            </h2>
            <div className="w-20 h-1 bg-cyan-400"></div>
            <p className="mt-8 text-gray-400 max-w-2xl text-lg">
              Explore my latest work across AI solutions, web applications, and UI/UX experiments. 
              Each project is built with performance and user experience in mind.
            </p>
          </motion.div>

          <ProjectGrid projects={PROJECTS_DATA} />
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;