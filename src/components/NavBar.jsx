import React, { useEffect, useState } from 'react';
import { motion } from "framer-motion";

const NavBar = ({ onRecuiterClick }) => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -60, opacity: 0, scale: 0.98 }}
      animate={{ y: 0, opacity: 1, scale: 1 }}
      transition={{
        duration: 0.7,
        type: 'spring',
        stiffness: 80,
        damping: 15,
      }}
      className={`fixed top-0 left-0 w-full z-50 px-6 md:px-12 py-4 transition-colors duration-300 ${
        scrolled
          ? "bg-black/80 backdrop-blur-md shadow-[0_4px_20px_rgba(0,0,0,0.4)]"
          : "bg-transparent"
      }`}
    >
      <div className="flex items-center justify-between max-w-7xl mx-auto">
        <a
          href="/"
          className="text-xl font-bold text-white tracking-tight"
        >
          Uncloned<span className="text-purple-500">.</span>
        </a>

        <div className="hidden md:flex gap-6 text-sm font-medium">
          {[
              { href: '#case-studies', label: 'Case Studies' },
              { href: '#labs', label: 'Labs' },
              { href: '#about', label: 'About' },
          ].map(({ href, label }) => (
            <a
              key={label}
              href={href}
              className="relative px-4 py-1 rounded-full text-zinc-200 hover:text-white transition-all duration-300 
                         hover:bg-gradient-to-r hover:from-purple-600 hover:to-blue-500"
            >
              {label}
            </a>
          ))}
        </div>

        <button
          onClick={onRecuiterClick}
          className="ml-4 px-5 py-2 bg-purple-600 hover:bg-purple-700 transition text-white text-sm rounded-full shadow"
        >
          Recruiter Mode
        </button>
      </div>
    </motion.nav>
  );
};

export default NavBar;