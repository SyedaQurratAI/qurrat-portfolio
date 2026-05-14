// import React, { Children } from 'react';
// replace this line with:
import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { CodeIcon, ServerIcon, BrainIcon } from 'lucide-react';
import Magnetic from '../Magnetic';

interface ServicesProps {
  setActiveSection: (section: string) => void;
}

const Services: React.FC<ServicesProps> = ({ setActiveSection }) => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observerCallback = (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setActiveSection('services');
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
  const services = [{
    title: 'Web Development',
    description: 'Creating responsive, user-friendly websites and web applications using modern frameworks and technologies.',
    icon: <CodeIcon size={36} />,
    features: ['Responsive design for all devices', 'Performance optimization', 'SEO-friendly structure', 'Modern UI/UX implementation']
  }, {
    title: 'Backend & API Integration',
    description: 'Building robust backend systems and seamless API integrations to power your applications.',
    icon: <ServerIcon size={36} />,
    features: ['RESTful API development', 'Database design and optimization', 'Third-party API integration', 'Authentication and security']
  }, {
    title: 'AI Agent Solutions',
    description: 'Integrating AI capabilities into applications to enhance functionality and user experience.',
    icon: <BrainIcon size={36} />,
    features: ['Chatbot implementation', 'Data analysis and visualization', 'Natural language processing', 'AI-powered recommendations']
  }];
  return <div className="container mx-auto px-6" id="services" ref={sectionRef}>
      <motion.div className="max-w-6xl mx-auto" initial="hidden" whileInView="visible" viewport={{
      once: true,
      amount: 0.2
    }} variants={containerVariants}>
        <motion.div className="relative mb-12" variants={itemVariants}>
          <h2 className="text-3xl md:text-4xl font-bold mb-2">
            My <span className="text-cyan-400">Services</span>
          </h2>
          <div className="w-20 h-1 bg-cyan-400"></div>
          <p className="mt-4 text-gray-300 max-w-2xl">
            I offer a range of services to help businesses and individuals bring
            their digital ideas to life.
          </p>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          <motion.div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-cyan-400/20 rounded-full blur-3xl opacity-50 z-0" animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3]
        }} transition={{
          repeat: Infinity,
          duration: 8
        }} />
          {services.map((service, index) => <motion.div key={index} className="bg-gray-800/60 backdrop-blur-sm rounded-xl p-6 border border-gray-700 z-10 relative overflow-hidden group" variants={itemVariants} whileHover={{
          y: -5,
          transition: {
            duration: 0.2
          }
        }}>
              <motion.div className="absolute -top-10 -right-10 w-40 h-40 bg-cyan-400/10 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" animate={{
            scale: [1, 1.2, 1]
          }} transition={{
            repeat: Infinity,
            duration: 5
          }} />
              <motion.div className="w-16 h-16 rounded-full bg-gray-700 flex items-center justify-center mb-6 text-cyan-400" whileHover={{
            rotate: 360,
            transition: {
              duration: 0.5
            }
          }}>
                {service.icon}
              </motion.div>
              <h3 className="text-xl font-bold mb-3">{service.title}</h3>
              <p className="text-gray-400 mb-6">{service.description}</p>
              <ul className="space-y-2">
                {service.features.map((feature, featureIndex) => <li key={featureIndex} className="flex items-start gap-2">
                    <div className="min-w-4 h-4 rounded-full bg-cyan-400 mt-1.5"></div>
                    <span className="text-gray-300 text-sm">{feature}</span>
                  </li>)}
              </ul>
            </motion.div>)}
        </div>
        <motion.div className="mt-16 bg-gradient-to-r from-gray-800 to-gray-900 p-8 rounded-xl border border-gray-700 text-center relative overflow-hidden" variants={itemVariants}>
          <motion.div className="absolute -top-20 -right-20 w-64 h-64 bg-cyan-400/10 rounded-full blur-3xl" animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3]
        }} transition={{
          repeat: Infinity,
          duration: 6
        }} />
          <motion.div className="absolute -bottom-20 -left-20 w-64 h-64 bg-cyan-400/10 rounded-full blur-3xl" animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3]
        }} transition={{
          repeat: Infinity,
          duration: 6,
          delay: 3
        }} />
          <h3 className="text-2xl font-bold mb-4 relative z-10">
            Need a custom solution?
          </h3>
          <p className="text-gray-300 mb-8 max-w-2xl mx-auto relative z-10">
            I'm always open to discussing new projects and ideas. If you have a
            specific requirement or need a custom solution, let's talk about how
            we can work together.
          </p>
          <Magnetic>
            <motion.button className="px-8 py-3 bg-cyan-500 text-black font-medium rounded-full hover:bg-cyan-400 transition-colors relative z-10 mx-auto" whileHover={{
            scale: 1.05
          }} whileTap={{
            scale: 0.95
          }} onClick={() => {
            setActiveSection('contact');
            document.getElementById('contact')?.scrollIntoView({
              behavior: 'smooth'
            });
          }}>
              Get in Touch
            </motion.button>
          </Magnetic>
        </motion.div>
      </motion.div>
    </div>;
};
export default Services;