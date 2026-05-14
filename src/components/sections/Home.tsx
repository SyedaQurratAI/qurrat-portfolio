// import React, { useState, Children } from 'react';
// replace this line with:
// import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';
import { ArrowDownIcon } from 'lucide-react';
import Magnetic from '../Magnetic';

interface HomeProps {
  setActiveSection: (section: string) => void;
}
const Home: React.FC<HomeProps> = ({
  setActiveSection
}) => {
  const containerVariants = {
    hidden: {
      opacity: 0
    },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3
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
  const handleScrollDown = () => {
    setActiveSection('about');
    document.getElementById('about')?.scrollIntoView({
      behavior: 'smooth'
    });
  };
  return <div className="container mx-auto px-6 min-h-screen flex flex-col justify-center">
    <motion.div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center" variants={containerVariants} initial="hidden" animate="visible">
      <motion.div className="flex justify-start md:justify-end order-2 md:order-1" variants={itemVariants}>
        <div className="relative">
          <motion.div className="w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-4 border-cyan-400" whileHover={{
            scale: 1.05
          }} transition={{
            type: 'spring',
            stiffness: 300
          }}>
            <img src="/images/syeda.png" alt="Syeda Qurrat" className="w-300 h-full object-fill" />

          </motion.div>
          <motion.div className="absolute -bottom-4 -right-4 w-24 h-24 rounded-full bg-gray-900 flex items-center justify-center border-2 border-cyan-400" initial={{
            opacity: 0,
            scale: 0
          }} animate={{
            opacity: 1,
            scale: 1
          }} transition={{
            delay: 0.6
          }}>
            <span className="text-cyan-400 font-bold">3 Years</span>
          </motion.div>
        </div>
      </motion.div>
      <motion.div className="space-y-6 order-1 md:order-2" variants={itemVariants}>
        <h2 className="text-xl text-gray-300 font-medium">Hello, I'm</h2>
        <h1 className="text-4xl md:text-6xl font-serif mt-2">
          Syeda <span className="text-cyan-400">Qurrat-ul-Ain</span>
        </h1>

        <div className="h-12 mt-4">
          <TypeAnimation
            sequence={[
              'Anthropic Certified AI Expert', 1000,
              'Full-Stack Developer', 1000,
              '3D Immersive Solution Architect', 1000,
              'FastAPI & Next.js Specialist', 1000
            ]}
            wrapper="div"
            cursor={true}
            repeat={Infinity}
            className="text-xl md:text-2xl text-cyan-400/80 font-semibold"
          />
        </div>

        <p className="text-gray-400 max-w-lg leading-relaxed mt-6">
          An Anthropic Certified in (MCP) Expert and GIAIC trained developer,
          specializing in crafting premium 3D immersive experiences and
          full-stack AI solutions. I bridge the gap between complex neural
          architectures and elegant, high-performance web applications.
        </p>
        <div className="flex gap-4 pt-4">
          <Magnetic>
            <motion.button className="px-6 py-3 bg-cyan-500 text-black font-medium rounded-full hover:bg-cyan-400 transition-colors" whileHover={{
              scale: 1.05
            }} whileTap={{
              scale: 0.95
            }} onClick={() => {
              setActiveSection('contact');
              document.getElementById('contact')?.scrollIntoView({
                behavior: 'smooth'
              });
            }}>
              Hire Me
            </motion.button>
          </Magnetic>
          <Magnetic>
            <motion.button className="px-6 py-3 border border-cyan-400 text-cyan-400 font-medium rounded-full hover:bg-cyan-400/10 transition-colors" whileHover={{
              scale: 1.05
            }} whileTap={{
              scale: 0.95
            }} onClick={() => {
              setActiveSection('projects');
              document.getElementById('projects')?.scrollIntoView({
                behavior: 'smooth'
              });
            }}>
              See My Work
            </motion.button>
          </Magnetic>
        </div>
      </motion.div>
    </motion.div>
    <motion.div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 cursor-pointer" initial={{
      opacity: 0,
      y: -20
    }} animate={{
      opacity: 1,
      y: 0
    }} transition={{
      delay: 1,
      duration: 0.5
    }} onClick={handleScrollDown}>
      <motion.div animate={{
        y: [0, 10, 0]
      }} transition={{
        repeat: Infinity,
        duration: 1.5
      }}>
        <ArrowDownIcon className="text-cyan-400" size={24} />
      </motion.div>
    </motion.div>
  </div>;
};
export default Home;
