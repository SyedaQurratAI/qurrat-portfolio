// import React, { useState } from 'react';
import { useState } from 'react';
// import { motion } from 'framer-motion';
import Navbar from './components/Navbar';
import Home from './components/sections/Home';
import About from './components/sections/About';
import Skills from './components/sections/Skills';
import Projects from './components/sections/Projects';
import Services from './components/sections/Services';
import Contact from './components/sections/Contact';
import Header from './components/sections/Header';
import CustomCursor from './components/CustomCursor';

export function App() {
  const [activeSection, setActiveSection] = useState('home');
  return <div className="bg-gradient-to-br from-gray-900 via-gray-800 to-black min-h-screen text-white overflow-x-hidden relative">
      <CustomCursor />
      <Navbar activeSection={activeSection} setActiveSection={setActiveSection} />
      <Header/>
      <main className="pt-6 pb-20 md:pb-6 pr-0 md:pr-20">
        <div id="home" className="min-h-screen">
          <Home setActiveSection={setActiveSection} />
        </div>
        <div id="about" className="min-h-screen pt-16">
          <About setActiveSection={setActiveSection} />
        </div>
        <div id="skills" className="min-h-screen pt-16">
          <Skills setActiveSection={setActiveSection} />
        </div>
        <div id="projects" className="min-h-screen pt-16">
          <Projects setActiveSection={setActiveSection} />
        </div>
        <div id="services" className="min-h-screen pt-16">
          <Services setActiveSection={setActiveSection} />
        </div>
        <div id="contact" className="min-h-screen pt-16">
          <Contact setActiveSection={setActiveSection} />
        </div>
      </main>
    </div>;
}