import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Search, PenTool, Code2, Rocket } from 'lucide-react';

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

  const processSteps = [
    { title: 'Research', icon: <Search size={24} />, desc: 'Market analysis & tech stack selection' },
    { title: 'Design', icon: <PenTool size={24} />, desc: 'System architecture & UI/UX prototyping' },
    { title: 'Development', icon: <Code2 size={24} />, desc: 'Clean, scalable & efficient coding' },
    { title: 'Deployment', icon: <Rocket size={24} />, desc: 'Dockerizing & Cloud shipping' }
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

          <h3 className="text-2xl md:text-3xl font-bold mb-10 text-center relative z-10">
            My <span className="text-cyan-400">Development</span> Process
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 relative z-10">
            {processSteps.map((step, index) => (
              <motion.div key={index} className="flex flex-row md:flex-col items-center md:items-center gap-6 md:gap-4 group relative" variants={itemVariants}>
                
                {/* Connector Lines for Mobile (Vertical) */}
                {index < 3 && (
                  <div className="absolute left-[31px] top-[60px] w-[2px] h-[calc(100%+24px)] bg-gray-700 md:hidden">
                    <motion.div 
                      className="w-full bg-cyan-400" 
                      initial={{ height: '0%' }} 
                      whileInView={{ height: '100%' }} 
                      viewport={{ once: true }} 
                      transition={{ duration: 1, delay: index * 0.2 }} 
                    />
                  </div>
                )}

                {/* Step Circle with Icon */}
                <div className="w-16 h-16 shrink-0 rounded-2xl bg-gray-900/80 flex items-center justify-center relative border border-gray-700 group-hover:border-cyan-400 transition-all duration-300 shadow-xl">
                  <span className="absolute -top-3 -right-3 w-7 h-7 bg-gray-800 border border-gray-700 rounded-full flex items-center justify-center text-xs font-bold text-cyan-400">
                    0{index + 1}
                  </span>
                  <div className="text-cyan-400 group-hover:scale-110 transition-transform duration-300">
                    {step.icon}
                  </div>
                  
                  {/* Connector Lines for Desktop (Horizontal) */}
                  {index < 3 && (
                    <div className="hidden md:block absolute top-1/2 left-[110%] w-[100%] h-[2px] bg-gray-700">
                      <motion.div 
                        className="h-full bg-cyan-400" 
                        initial={{ width: '0%' }} 
                        whileInView={{ width: '100%' }} 
                        viewport={{ once: true }} 
                        transition={{ duration: 1, delay: index * 0.2 }} 
                      />
                    </div>
                  )}
                </div>

                {/* Text Content */}
                <div className="flex flex-col text-left md:text-center">
                  <h4 className="font-bold text-lg text-white group-hover:text-cyan-400 transition-colors">{step.title}</h4>
                  <p className="text-sm text-gray-400 mt-1 max-w-[200px]">
                    {step.desc}
                  </p>
                </div>

              </motion.div>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default Skills;