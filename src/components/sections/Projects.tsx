import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLinkIcon, Linkedin, XIcon } from 'lucide-react';

interface ProjectsProps {
  setActiveSection: (section: string) => void;
}

const Projects: React.FC<ProjectsProps> = ({ setActiveSection }) => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // ✅ Fix: Added explicit types for entries and entry to resolve TS errors
    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry: IntersectionObserverEntry) => {
        if (entry.isIntersecting) {
          setActiveSection('projects');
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
  const [selectedProject, setSelectedProject] = useState<number | null>(null);

  const projects = [
    {
      title: 'Physical AI & Humanoid Robotics',
      description: 'An exploration into Embodied AI, focusing on the integration of Large Language Models (LLMs) with robotics hardware like NVIDIA Jetson and ROS 2.',
      image: '/images/Physical_AI_&_Humanoid_Robotics.png',
      tags: ['Next.js', 'Tailwind CSS', 'ROS 2'],
      liveLink: '#',
      linkedinLink: 'https://www.linkedin.com/posts/syeda-qurrat-ul-ain-190992345_hackathon-artificialintelligence-fastapi-ugcPost-7407412903538135040-F4Sq',
      details: 'This project serves as a comprehensive guide for bridging digital AI with physical hardware. Key features include:\n\n' +
        '• **NVIDIA Ecosystem:** Utilizing Jetson Orin for edge computing.\n' +
        '• **Interactive UI:** Developed custom elements for controlling robotic functions.\n' +
        '• **Performance:** Optimized for fast data handling and real-time inference.'
    },
    {
      title: 'Task Flow ',
      description: 'A specialized web application developed during GIAIC Hackathon 0, focusing on high-performance UI/UX.',
      image: '/images/Task_flow.png',
      tags: ['Next.js', 'Tailwind CSS', 'TypeScript'],
      liveLink: '#',
      linkedinLink: 'https://www.linkedin.com/feed/update/urn:li:activity:7443360210347364353/',
      details: 'Hackathon 0 was a crucial milestone. This project involved:\n\n' +
        '• **Milestone Based Development:** Completed all phases within strict deadlines.\n' +
        '• **Responsive Design:** Pixel-perfect experience across all devices.\n' +
        '• **State Management:** Handled complex UI states effectively.'
    },
    {
      title: 'Hekto - Furniture website ',
      description: 'A sophisticated Full-stack E-commerce platform for high-end fashion, featuring a modern shopping experience and seamless user journey (Work in Progress).',
      image: '/images/heckto_image.png', // Jo screenshot aapne li ho
      tags: ['Next.js', 'Tailwind CSS','GSAP Animations' , 'Sanity', 'Full-stack'],
      liveLink: '#', 
      linkedinLink: '#',
      details: 'Hekto is a high-performance Full-stack Furniture website designed to provide a luxury shopping experience. \n\n' +
        '• Current Status: The project is actively under development, focusing on robust backend architecture and smooth frontend interactions.\n' +
        '• **Tech Stack:** Built using Next.js for the frontend, sanity for secure data management.\n' +
        '• **Core Features:** Implementing a dynamic product catalog, user authentication, and a responsive shopping cart.\n' +
        '• **Planned Integrations:** Future updates will include a secure payment gateway (Stripe), order tracking system, and an AI-powered size recommendation engine.\n' +
        '• **Design Philosophy:** Minimalist and premium aesthetic tailored for a high-end fashion audience.'
    },
     {
      title: 'Ibrahim - Premium Clothing Store',
      description: 'A sophisticated Full-stack E-commerce platform for high-end fashion, featuring a modern shopping experience and seamless user journey (Work in Progress).',
      image: '/images/Ibrahim_website.png', // Jo screenshot aapne li ho
      tags: ['Next.js', 'Tailwind CSS', 'FastAPI', 'PostgreSQL', 'Full-stack'],
      liveLink: '#', // Agar deploy nahi hui toh '#' rakhen
      linkedinLink: '#',
      details: 'Ibrahim is a high-performance Full-stack clothing brand website designed to provide a luxury shopping experience. \n\n' +
        '• **Current Status:** The project is actively under development, focusing on robust backend architecture and smooth frontend interactions.\n' +
        '• **Tech Stack:** Built using Next.js for the frontend, FastAPI for the backend API, and PostgreSQL for secure data management.\n' +
        '• **Core Features:** Implementing a dynamic product catalog, user authentication, and a responsive shopping cart.\n' +
        '• **Planned Integrations:** Future updates will include a secure payment gateway (Stripe), order tracking system, and an AI-powered size recommendation engine.\n' +
        '• **Design Philosophy:** Minimalist and premium aesthetic tailored for a high-end fashion audience.'
    },
    {
      title: 'SQ Salon Website',
      description: 'A professional salon website featuring booking UI and service showcase built using Next.js.',
      image: '/images/salon.png',
      tags: ['Next.js', 'Tailwind CSS'],
      liveLink: '#',
      linkedinLink: 'https://www.linkedin.com/posts/syeda-qurrat-ul-ain-190992345_sqsalon-frontenddevelopment-webdesign-activity-7300488297066172416',
      details: 'Elegant salon business platform with modern UI, service details, and a functional appointment booking interface.'
    },
    {
      title: '3D Animated Portfolio',
      description: 'Immersive portfolio using GSAP and Three.js showcasing smooth transitions and motion.',
      image: '/images/3d_portfolio.png',
      tags: ['Next.js', 'GSAP', 'Three.js'],
      liveLink: '#',
      linkedinLink: 'https://www.linkedin.com/posts/syeda-qurrat-ul-ain-190992345_ali-jawwad-ameen-alam-governor-sindh-initiative-activity-7365811898585440258',
      details: 'Features advanced animations and 3D elements for a unique user experience.'
    },
    {
      title: 'Governor Sindh Clone',
      description: 'Responsive and pixel-perfect clone of the official Governor Sindh website.',
      image: '/images/Governor-Sindh.png',
      tags: ['Next.js', 'Tailwind CSS'],
      liveLink: '#',
      linkedinLink: '#',
      details: 'Demonstrates layout precision and optimized responsiveness using modern frontend techniques.'
    },
    {
      title: 'Personal AI Assistant',
      description: 'Advanced virtual assistant Anna, designed to enhance AI-driven conversations and user interactions!',
      image: '/images/Anna.png',
      tags: ['React', 'SpeechRecognition', 'Automation'],
      liveLink: '#',
      linkedinLink: 'https://www.linkedin.com/posts/syeda-qurrat-ul-ain-190992345_ai-virtualassistant-reactjs-activity-7298365289946083328',
      details: 'A voice-activated assistant built with React. Anna provides animated, real-time smart responses to user queries.'
    },
    {
      title: 'Hand Gesture Recognition',
      description: 'AI-powered gesture-controlled navigation system using OpenCV and Mediapipe.',
      image: '/images/hand_gesture.jpeg',
      tags: ['Python', 'OpenCV', 'AI'],
      liveLink: '#',
      linkedinLink: 'https://www.linkedin.com/posts/syeda-qurrat-ul-ain-190992345_ai-machinelearning-computervision-activity-7304883155092561922',
      details: 'Implemented a system that detects hand movements to enable hands-free interaction with websites.'
    },
    {
      title: 'AI Chatbot (Python + OpenAI SDK + Chainlit)',
      description: 'An AI-powered conversational assistant built using Gemini Flash API, OpenAI SDK, and Chainlit for seamless interaction.',
      image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1470&q=80',
      tags: ['Python', 'Chainlit', 'OpenAI SDK', 'Gemini API'],
      liveLink: '#',
      linkedinLink: 'https://www.linkedin.com/in/syeda-qurrat/',
      details: 'Developed an AI Chatbot that interacts intelligently using the OpenAI SDK and Gemini API. Integrated Chainlit to provide a smooth conversational UI experience.'
    },
    {
      title: 'Resume-builder',
      description: 'Responsive and pixel-perfect clone of the official Governor Sindh website.',
      image: '/images/resume-builder.png',
      tags: ['Next.js', 'Tailwind CSS'],
      liveLink: 'https://milestone-4-resume-builder.vercel.app/',
      linkedinLink: '#',
      details: 'Dynamic Field Management: Easily add and remove form fields as needed. This functionality is perfect for applications requiring variable amounts of data input. Smooth Animations: Fields are displayed or hidden using a slide-down or slide-up effect, making the user interface more engaging and intuitive.'
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <div className="container mx-auto px-6 py-20" id="projects" ref={sectionRef}>
      <motion.div
        className="max-w-6xl mx-auto"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        variants={containerVariants}
      >
        <motion.div className="relative mb-12" variants={itemVariants}>
          <h2 className="text-3xl md:text-4xl font-bold mb-2">
            My <span className="text-cyan-400">Projects</span>
          </h2>
          <div className="w-20 h-1 bg-cyan-400"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              className="bg-gray-800/50 backdrop-blur-sm rounded-xl overflow-hidden border border-gray-700 group"
              variants={itemVariants}
              whileHover={{ y: -5 }}
            >
              <div className="relative h-48 overflow-hidden">
                <img src={project.image} alt={project.title} className="w-full h-full object-cover transition-transform group-hover:scale-110" />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2">{project.title}</h3>
                <p className="text-gray-400 mb-4 text-sm line-clamp-2">{project.description}</p>
                <div className="flex justify-between items-center">
                  <button onClick={() => setSelectedProject(index)} className="text-cyan-400 text-sm font-medium hover:underline">
                    View Details
                  </button>
                  <div className="flex gap-3">
                    <a href={project.linkedinLink} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white">
                      <Linkedin size={18} />
                    </a>
                    <a href={project.liveLink} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white">
                      <ExternalLinkIcon size={18} />
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* ✅ Corrected Modal Logic */}
      <AnimatePresence>
        {selectedProject !== null && (
          <motion.div
            className="fixed inset-0 bg-black/80 z-[100] flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)} // Closes when clicking background
          >
            <motion.div
              className="bg-gray-900 rounded-xl w-full max-w-2xl overflow-hidden relative border border-gray-700"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()} // Prevents closing when clicking inside modal
            >
              <button
                className="absolute top-4 right-4 text-gray-400 hover:text-white bg-gray-800 p-2 rounded-full z-20"
                onClick={() => setSelectedProject(null)}
              >
                <XIcon size={20} />
              </button>

              <div className="h-56 relative">
                <img src={projects[selectedProject].image} className="w-full h-full object-cover" alt="" />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900 to-transparent" />
              </div>

              <div className="p-8">
                <h3 className="text-2xl font-bold mb-4 text-cyan-400">{projects[selectedProject].title}</h3>
                <p className="text-gray-300 mb-8 leading-relaxed whitespace-pre-line">{projects[selectedProject].details}</p>
                <div className="flex gap-4">
                  <a href={projects[selectedProject].liveLink} target="_blank" className="flex-1 text-center py-3 bg-cyan-500 text-black font-bold rounded-lg">
                    Live Demo
                  </a>
                  <a href={projects[selectedProject].linkedinLink} target="_blank" className="flex-1 text-center py-3 border border-cyan-500 text-cyan-500 font-bold rounded-lg">
                    LinkedIn
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Projects;