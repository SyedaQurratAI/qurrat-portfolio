"use client";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Linkedin, Instagram, Twitter, Youtube } from "lucide-react";
import Magnetic from "../Magnetic";



const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.header
      className={`fixed top-0 w-full z-50 transition-all duration-300 md:pr-20 ${
        isScrolled
          ? "backdrop-blur-xl bg-gray-900/50 border-b border-cyan-400/20"
          : ""
      }`}
      initial={{ y: -80 }}
      animate={{ y: 0 }}
    >
      <div className="container mx-auto flex justify-between items-center py-3 px-6">

        {/* ✅ Logo + Tagline (left side) */}
        <motion.div
          className="flex items-center gap-3 cursor-pointer"
          whileHover={{ scale: 1.05 }}
        >
          <img
            src="/images/logo-blue.png"
            alt="SQ Logo"
            className="w-8 h-8 md:w-10 md:h-10 rounded-full"
          />

          <span className="text-base md:text-lg text-cyan-400 tracking-wide font-bold">
            Syeda Qurrat<span className="hidden md:inline">-ul-Ain</span>
          </span>
        </motion.div>

        {/* ✅ Social Icons (right) */}
        <div className="flex items-center gap-5 md:gap-6">
          <Magnetic>
            <motion.a
              href="https://www.linkedin.com/in/syeda-qurrat-ul-ain-190992345/"
              target="_blank"
              whileHover={{ scale: 1.2 }}
              className="text-gray-300 hover:text-cyan-400 transition"
            >
              <Linkedin size={22} />
            </motion.a>
          </Magnetic>

          <Magnetic>
            <motion.a
              href="https://www.instagram.com/qurratnafees/"
              target="_blank"
              whileHover={{ scale: 1.2 }}
              className="text-gray-300 hover:text-cyan-400 transition"
            >
              <Instagram size={22} />
            </motion.a>
          </Magnetic>

          <Magnetic>
            <motion.a
              href="https://www.twitter.com"
              target="_blank"
              whileHover={{ scale: 1.2 }}
              className="text-gray-300 hover:text-cyan-400 transition"
            >
              <Twitter size={22} />
            </motion.a>
          </Magnetic>

          <Magnetic>
            <motion.a
              href="https://www.youtube.com/@codewithSyedaQurrat"
              target="_blank"
              whileHover={{ scale: 1.2 }}
              className="text-gray-300 hover:text-cyan-400 transition"
            >
              <Youtube size={22} />
            </motion.a>
          </Magnetic>
        </div>
      </div>
    </motion.header>
  );
};

export default Header;
