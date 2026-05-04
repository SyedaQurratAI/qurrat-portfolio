"use client";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Linkedin, Instagram, Twitter, Youtube } from "lucide-react";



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
          <motion.a
            href="https://www.upwork.com/freelancers/~0102fc5c2e28e7a920"
            target="_blank"
            whileHover={{ scale: 1.2 }}
            className="text-gray-300 hover:text-cyan-400 transition"
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="currentColor"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M18.561 6.311c-2.215 0-3.961 1.588-4.772 3.656-1.029-1.506-1.787-3.352-2.287-4.943L10.312 5h-2.05v7.242c0 1.614-1.311 2.941-2.921 2.941-1.611 0-2.921-1.327-2.921-2.941V5H0.375v7.242c0 2.753 2.223 5.004 4.965 5.004 2.743 0 4.966-2.251 4.966-5.004V9.266c0.557 1.287 1.319 2.688 2.271 3.906l-1.613 7.828h2.096l1.291-6.288c0.724 0.353 1.541 0.544 2.401 0.544 2.215 0 3.961-1.589 4.774-3.657 1.029 1.506 1.787 3.352 2.287 4.943l1.19 0.024h2.05v-7.242c0-1.614-1.311-2.941-2.921-2.941zM18.561 13.053c-1.125 0-2.031-0.933-2.031-2.081 0-1.147 0.906-2.081 2.031-2.081s2.031 0.933 2.031 2.081c0 1.148-0.906 2.081-2.031 2.081z" />
            </svg>
          </motion.a>

          <motion.a
            href="https://www.fiverr.com/syedaqurrat416/build-a-3d-animated-website-using-threejs-and-gsap"
            target="_blank"
            whileHover={{ scale: 1.2 }}
            className="text-gray-300 hover:text-cyan-400 transition"
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="currentColor"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M17.125 6.391c-2.101 0-3.415 1.27-3.674 2.563h-3.414V6.391H6.622v3.414H3.209v3.413h3.413v10.245h3.415V13.218h3.414v10.245h3.414v-10.245h3.414v-3.413h-3.414c.259-1.293 1.573-2.563 3.674-2.563h3.414V6.391h-3.414z" />
            </svg>
          </motion.a>

          <motion.a
            href="https://www.linkedin.com/in/syeda-qurrat-ul-ain-190992345/"
            target="_blank"
            whileHover={{ scale: 1.2 }}
            className="text-gray-300 hover:text-cyan-400 transition"
          >
            <Linkedin size={22} />
          </motion.a>

          <motion.a
            href="https://www.instagram.com/qurratnafees/"
            target="_blank"
            whileHover={{ scale: 1.2 }}
            className="text-gray-300 hover:text-cyan-400 transition"
          >
            <Instagram size={22} />
          </motion.a>

          <motion.a
            href="https://www.twitter.com"
            target="_blank"
            whileHover={{ scale: 1.2 }}
            className="text-gray-300 hover:text-cyan-400 transition"
          >
            <Twitter size={22} />
          </motion.a>

          <motion.a
            href="https://www.youtube.com/@codewithSyedaQurrat"
            target="_blank"
            whileHover={{ scale: 1.2 }}
            className="text-gray-300 hover:text-cyan-400 transition"
          >
            <Youtube size={22} />
          </motion.a>
        </div>
      </div>
    </motion.header>
  );
};

export default Header;
