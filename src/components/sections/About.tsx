// import React, { Children } from 'react';
// replace this line with:
import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import Magnetic from '../Magnetic';

interface AboutProps {
  setActiveSection: (section: string) => void;
}

const About: React.FC<AboutProps> = ({ setActiveSection }) => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry: IntersectionObserverEntry) => {
        if (entry.isIntersecting) {
          setActiveSection('about');
        }
      });
    };

    const options = {
      threshold: 0.5,
      rootMargin: '-20% 0px -70% 0px'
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
    hidden: {
      opacity: 0
    },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };
  const itemVariants = {
    hidden: {
      opacity: 0,
      y: 20
    },
    visible: {
      opacity: 1,
      y: 0
    }
  };
  return <div className="container mx-auto px-6" id="about" ref={sectionRef}>
    <motion.div className="max-w-4xl mx-auto" initial="hidden" whileInView="visible" viewport={{
      once: true,
      amount: 0.3
    }} variants={containerVariants}>
      <motion.div className="relative mb-12" variants={itemVariants}>
        <h2 className="text-3xl md:text-4xl font-bold mb-2">
          About <span className="text-cyan-400">Me</span>
        </h2>
        <div className="w-20 h-1 bg-cyan-400"></div>
      </motion.div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <motion.div variants={itemVariants}>
          <div className="relative">
            <motion.div className="absolute -top-6 -left-6 w-24 h-24 bg-cyan-400/20 rounded-full blur-xl" animate={{
              scale: [1, 1.2, 1],
              opacity: [0.5, 0.8, 0.5]
            }} transition={{
              repeat: Infinity,
              duration: 5
            }} />
            <motion.div className="absolute -bottom-6 -right-6 w-32 h-32 bg-cyan-400/20 rounded-full blur-xl" animate={{
              scale: [1, 1.2, 1],
              opacity: [0.5, 0.8, 0.5]
            }} transition={{
              repeat: Infinity,
              duration: 7,
              delay: 1
            }} />
            <div className="relative z-10 rounded-xl overflow-hidden border border-gray-700">
              <img src="images/about.png" 
              alt="Working on code" 
              className="w-full h-auto" />
            </div>
          </div>
        </motion.div>
        <motion.div className="space-y-6" variants={itemVariants}>
          <h3 className="text-2xl md:text-3xl font-bold text-cyan-400">
            Captivating Stories Birth Magnificent Designs
          </h3>
          <p className="text-gray-300 leading-relaxed">
            As a passionate Fullstack Developer with a deep curiosity for AI,
            I blend technical expertise with creative problem-solving to build
            innovative digital experiences. My journey in tech began with a
            fascination for how code can transform ideas into reality.
          </p>
          <p className="text-gray-300 leading-relaxed">
            I specialize in creating responsive, user-friendly applications
            using modern technologies. With every project, I aim to balance
            aesthetic appeal with functional efficiency, ensuring that the end
            product not only looks great but also delivers exceptional
            performance.
          </p>
          <p className="text-gray-300 leading-relaxed">
            When I'm not coding, you'll find me exploring the latest
            developments in AI, contributing to open-source projects, or
            sharing my knowledge with the developer community.
          </p>
          <Magnetic>
            <motion.a
              href="images/Syeda_Qurrat-ul-Ain_CV.pdf" 
              download="Syeda_Qurrat_CV(2).pdf" 
              className="px-6 py-3 bg-gray-800 border border-cyan-400 text-cyan-400 font-medium rounded-full hover:bg-cyan-400/10 transition-colors mt-4 inline-block"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Download CV
            </motion.a>
          </Magnetic>
        </motion.div>
      </div>
    </motion.div>
  </div>;
};
export default About;