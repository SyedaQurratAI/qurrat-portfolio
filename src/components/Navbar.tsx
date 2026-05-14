import React, { useEffect, useState} from 'react';
import { motion } from 'framer-motion';
import { HomeIcon, UserIcon, BrainIcon, FolderIcon, BriefcaseIcon, MailIcon } from 'lucide-react';
import Magnetic from './Magnetic';

interface NavbarProps {
  activeSection: string;
  setActiveSection: (section: string) => void;
}
const Navbar: React.FC<NavbarProps> = ({
  activeSection,
  setActiveSection
}) => {
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    const checkScreenSize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkScreenSize();
    window.addEventListener('resize', checkScreenSize);
    return () => window.removeEventListener('resize', checkScreenSize);
  }, []);
  const handleClick = (section: string) => {
    setActiveSection(section);
    const element = document.getElementById(section);
    if (element) {
      element.scrollIntoView({
        behavior: 'smooth'
      });
    }
  };
  const navItems = [{
    id: 'home',
    label: 'Home',
    icon: <HomeIcon size={20} />
  }, {
    id: 'about',
    label: 'About',
    icon: <UserIcon size={20} />
  }, {
    id: 'skills',
    label: 'Skills',
    icon: <BrainIcon size={20} />
  }, {
    id: 'projects',
    label: 'Projects',
    icon: <FolderIcon size={20} />
  }, {
    id: 'services',
    label: 'Services',
    icon: <BriefcaseIcon size={20} />
  }, {
    id: 'contact',
    label: 'Contact',
    icon: <MailIcon size={20} />
  }];
  const navbarVariants = {
    hidden: {
      opacity: 0
    },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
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
  return <motion.nav className={`fixed ${isMobile ? 'bottom-0 left-0 right-0 h-16 z-[60]' : 'top-0 right-0 h-screen w-20 z-[60]'} bg-gray-900 bg-opacity-90 backdrop-blur-sm`} initial="hidden" animate="visible" variants={navbarVariants}>
      <motion.ul className={`flex ${isMobile ? 'flex-row justify-around items-center h-full' : 'flex-col items-center justify-center h-full gap-12'}`}>
        {navItems.map(item => <motion.li key={item.id} variants={itemVariants}>
            <Magnetic>
              <button onClick={() => handleClick(item.id)} className={`relative flex flex-col items-center justify-center transition-all duration-300 ${activeSection === item.id ? 'text-cyan-400' : 'text-gray-400 hover:text-white'}`} aria-label={item.label}>
                <div className="relative">
                  {item.icon}
                  {activeSection === item.id && <motion.span className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-2 h-2 bg-cyan-400 rounded-full" layoutId="navIndicator" />}
                </div>
                {isMobile && <span className="text-xs mt-1">{item.label}</span>}
                {!isMobile && activeSection === item.id && <motion.span initial={{
              opacity: 0,
              x: 10
            }} animate={{
              opacity: 1,
              x: 0
            }} className="absolute right-full mr-4 text-sm whitespace-nowrap bg-gray-900/80 backdrop-blur-md border border-gray-700 px-3 py-1 rounded-lg text-cyan-400 font-medium shadow-xl">
                    {item.label}
                  </motion.span>}
              </button>
            </Magnetic>
          </motion.li>)}
      </motion.ul>
    </motion.nav>;
};
export default Navbar;
