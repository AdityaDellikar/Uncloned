import React, { useRef, useEffect } from 'react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const FooterSection = () => {
  const footerRef = useRef(null);

  useEffect(() => {
    if (footerRef.current) {
      gsap.fromTo(
        footerRef.current,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 1.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: footerRef.current,
            start: 'top 90%',
          },
        }
      );
    }
  }, []);

  return (
    <footer
      ref={footerRef}
      className="relative bg-neutral-900 text-gray-300 px-6 py-12 overflow-hidden"
    >
        <div className='absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500' />

      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10">

        <div>
          <h2 className="text-2xl font-bold text-white">Uncloned.</h2>
          <p className="text-sm mt-2">
            I create radically original digital experiences that break patterns, not just follow them.
          </p>

          <div className="flex gap-4 mt-4">
            <a
              href="https://github.com/AdityaDellikar"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-gray-200 transition-colors duration-300"
              >
              <FaGithub size={20} />
            </a>
            <a
              href="https://www.linkedin.com/in/aditya-dellikar/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-blue-500 transition-colors duration-300"
              >
              <FaLinkedin size={20} />
            </a>
          </div>
        </div>

        <div>
          <h3 className="text-white font-semibold mb-2">Extra Links</h3>
          <ul className="space-y-1 text-sm">
            <li><a href="#" className="hover:text-white transition-colors">Home</a></li>
            <li><a href="#" className="hover:text-white transition-colors">About</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Case Studies</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Labs</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Recruiter Mode</a></li>
          </ul>
        </div>


        <div>
          <h3 className="text-white font-semibold mb-2">Contact</h3>
          <ul className="text-sm space-y-1">
            <li>
              <a href="mailto:hello@uncloned.studio" className="hover:text-white transition-colors">
                adellikar@gmail.com
              </a>
            </li>
            <li>
              <a href="tel:+1234567890" className="hover:text-white transition-colors">
                +91 6300580638
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="mt-10 text-center text-xs text-gray-500">
        ©2025 Uncloned.
      </div>
    </footer>
  );
};

export default FooterSection;