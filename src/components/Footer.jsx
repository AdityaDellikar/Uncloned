import React, { useRef, useEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import RecruiterModal from './RecruiterModal';

gsap.registerPlugin(ScrollTrigger);

const Footer = () => {
  const buttonRef = useRef(null);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (buttonRef.current) {
      gsap.fromTo(
        buttonRef.current,
        { scale: 0.9, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 1,
          ease: 'elastic.out(1, 0.5)',
          scrollTrigger: {
            trigger: buttonRef.current,
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }
  }, []);

  return (
    <footer className="h-[80vh] bg-black flex items-center justify-center relative">
      <div
        ref={buttonRef}
        onClick={() => setIsOpen(true)}
        className="relative w-[180px] h-[180px] rounded-full border-4 border-transparent flex items-center justify-center cursor-pointer group transition-transform duration-300 hover:rotate-12 hover:scale-105"
      >

        <div
          className="absolute inset-0 rounded-full animate-spin-slow 
          bg-gradient-to-tr from-purple-500 via-indigo-400 to-blue-400 
          blur-sm opacity-30 group-hover:opacity-50"
        />

        <div
          className="absolute inset-1 rounded-full animate-spin-slow 
          border-t-2 border-white/40 blur-sm opacity-50"
        />

        <div className="absolute inset-[6px] rounded-full bg-black z-0" />

        <span
          className="z-10 text-xl font-bold uppercase text-transparent bg-clip-text 
          bg-gradient-to-r from-purple-400 to-blue-400"
        >
          Let’s Work
        </span>
      </div>

      {isOpen && <RecruiterModal onClose={() => setIsOpen(false)} />}
    </footer>
  );
};

export default Footer;