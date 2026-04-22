import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

interface SkillsProps {
  setActiveSection: (section: string) => void;
}

const Skills: React.FC<SkillsProps> = ({ setActiveSection }) => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry: IntersectionObserverEntry) => {
        if (entry.isIntersecting) {
          setActiveSection('skills');
        }
      });
    };

    const options = {
      threshold: 0.2, // Thoda kam kiya taake mobile par jaldi detect ho
      rootMargin: '-10% 0px -40% 0px'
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
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  // Optimized Skill Categories
  const skillCategories = [
    {
      title: 'Frontend & UI',
      skills: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Shadcn UI', 'HTML5/CSS3']
    },
    {
      title: 'Creative Development',
      skills: ['GSAP', 'Three.js', 'Framer Motion', 'Canvas API']
    },
    {
      title: 'Backend & APIs',
      skills: ['Python', 'FastAPI', 'Node.js', 'Stripe API', 'RESTful APIs']
    },
    {
      title: 'AI & LLM Ecosystem',
      // Yahan aapke CLI aur Models ka zikr hai
      skills: ['OpenAI SDK', 'Gemini / Qwen', 'Claude API', 'LangChain', 'Streamlit']
    },
    {
      title: 'DevOps & Cloud',
      // Beginner level ko "Learning" ya direct skills se show kiya hai
      skills: ['Docker', 'Kubernetes (Basics)', 'Git/GitHub', 'Vercel/Netlify']
    },
    {
      title: 'Databases',
      skills: ['Sanity', 'MongoDB', 'Firebase', 'PostgreSQL']
    }
  ];

  return (
    <div className="container mx-auto px-6 py-20" id="skills" ref={sectionRef}>
      <motion.div 
        className="max-w-6xl mx-auto" 
        initial="hidden" 
        whileInView="visible" 
        viewport={{ once: true, amount: 0.2 }} 
        variants={containerVariants}
      >
        {/* Section Header */}
        <motion.div className="relative mb-16" variants={itemVariants}>
          <h2 className="text-3xl md:text-4xl font-bold mb-2">
            My <span className="text-cyan-400">Skills</span>
          </h2>
          <div className="w-20 h-1 bg-cyan-400"></div>
        </motion.div>

        {/* Skills Grid - 3 Columns on Large screens */}
        <motion.div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" variants={containerVariants}>
          {skillCategories.map((category, index) => (
            <motion.div 
              key={index} 
              className="bg-gray-800/40 backdrop-blur-md p-6 rounded-2xl border border-gray-700/50 hover:border-cyan-400/50 transition-all duration-300"
              variants={itemVariants}
              whileHover={{ y: -8 }}
            >
              <h3 className="text-xl font-bold mb-5 text-cyan-400 flex items-center gap-2">
                <span className="w-2 h-2 bg-cyan-400 rounded-full"></span>
                {category.title}
              </h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, skillIndex) => (
                  <motion.span 
                    key={skillIndex} 
                    className="bg-gray-900/60 text-gray-300 px-3 py-1.5 rounded-lg text-xs font-medium border border-gray-700"
                    whileHover={{ 
                      scale: 1.1, 
                      color: '#22d3ee', // cyan-400
                      borderColor: '#22d3ee' 
                    }}
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Development Process Section */}
        <motion.div 
          className="mt-20 bg-gradient-to-br from-gray-800/80 to-gray-900/80 p-8 md:p-12 rounded-3xl border border-gray-700 relative overflow-hidden" 
          variants={itemVariants}
        >
          {/* Decorative Background Glow */}
          <motion.div 
            className="absolute -top-20 -right-20 w-64 h-64 bg-cyan-500/10 rounded-full blur-[100px]" 
            animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }} 
            transition={{ repeat: Infinity, duration: 8 }} 
          />

          <h3 className="text-2xl md:text-3xl font-bold mb-10 text-center">
            My <span className="text-cyan-400">Development</span> Process
          </h3>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
            {['Research', 'Design', 'Development', 'Deployment'].map((step, index) => (
              <motion.div key={index} className="flex flex-col items-center text-center group" variants={itemVariants}>
                <div className="w-16 h-16 rounded-2xl bg-gray-700/50 flex items-center justify-center mb-4 relative border border-gray-600 group-hover:border-cyan-400 transition-colors">
                  <span className="text-cyan-400 text-2xl font-bold">
                    0{index + 1}
                  </span>
                  {/* Connecting Lines for Desktop */}
                  {index < 3 && (
                    <div className="hidden md:block absolute top-1/2 left-[110%] w-[80%] h-[2px] bg-gray-700">
                      <motion.div 
                        className="h-full bg-cyan-400" 
                        initial={{ width: '0%' }} 
                        whileInView={{ width: '100%' }} 
                        viewport={{ once: true }} 
                        transition={{ duration: 1, delay: 0.5 + index * 0.2 }} 
                      />
                    </div>
                  )}
                </div>
                <h4 className="font-semibold text-lg text-gray-200">{step}</h4>
                <p className="text-sm text-gray-400 mt-2">
                  {index === 3 ? "Dockerizing & Cloud Shipping" : `Step ${index + 1} of the cycle`}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default Skills;