import React, { useRef, useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion, AnimatePresence } from 'framer-motion';

gsap.registerPlugin(ScrollTrigger);

const caseStudies = [
  {
    id: 1,
    logo: "../src/assets/netflix_logo.png",
    title: 'Netflix’s Seamless Personalization',
    subtitle: 'A deep dive into its data-driven UI/UX magic.',
    bg: '#1a1a1a',
    breakdown: 'Netflix leverages viewer history and real-time feedback to tailor thumbnails, rows, and even taglines. Their A/B testing framework rapidly iterates to optimize engagement per user, making their interface feel uniquely "yours".'
  },
  {
    id: 2,
    logo: "../src/assets/notion_logo.png",
    title: 'Minimalist Mastery: Notion',
    subtitle: 'How clean design meets complex functionality.',
    bg: '#ffffff',
    breakdown: 'Notion’s design blends clarity and power. With intuitive blocks and responsive drag-drop interfaces, it hides complexity under a minimal shell. It uses progressive disclosure to guide users as they grow.'
  },
  {
    id: 3,
    logo: "../src/assets/figma_logo.png",
    title: 'Figma’s UX Collaboration Brilliance',
    subtitle: 'Scalable design systems and real-time magic.',
    bg: '#0f0f0f',
    breakdown: 'Figma pioneered multiplayer design — instant collaboration, live cursors, and cloud-first workflows. Their layout engine and plugin ecosystem create a flexible, powerful UX toolkit.'
  }
];

const CaseStudyStack = () => {
  const containerRef = useRef();
  const cardsRef = useRef([]);
  const logoRefs = useRef([]);
  const bgRef = useRef();
  const dotRefs = useRef([]);

  const [activeBreakdown, setActiveBreakdown] = useState(null); 
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: `+=${caseStudies.length * 500}`,
          scrub: true,
          pin: true,
          onUpdate: (self) => {
            const index = Math.min(
                caseStudies.length - 1,
                Math.floor(self.progress * caseStudies.length)
            );
            setActiveIndex(index);
          }
        },
      });

      caseStudies.forEach((_, i) => {
        const card = cardsRef.current[i];
        const logo = logoRefs.current[i];
        const dot = dotRefs.current[i];

        gsap.set(card, { zIndex: caseStudies.length - i });

        tl.fromTo(
          card,
          {
            opacity: 0,
            y: 100,
            scale: 0.9,
            boxShadow: "0 0 0px rgba(255, 255, 255, 0)",
          },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 1.2,
            ease: "power2.out",
            boxShadow: "0 0 24px rgba(168, 85, 247, 0.6)",
          },
          i * 1.5
        );

        tl.to(
          bgRef.current,
          {
            backgroundColor: caseStudies[i].bg,
            duration: 1,
            ease: "none",
          },
          i * 1.5
        );

        tl.fromTo(
          logo,
          { y: 20 },
          { y: -20, ease: "sine.inOut", duration: 1 },
          i * 1.5
        );

        tl.to(
          dot,
          {
            backgroundColor: "#a855f7",
            scale: 1.5,
            duration: 0.4,
          },
          i * 1.5
        );

        if (i !== caseStudies.length - 1) {
          tl.to(
            card,
            {
              opacity: 0,
              scale: 0.9,
              duration: 1,
              ease: "power2.inOut",
              boxShadow: "0 0 0 rgba(0, 0, 0, 0)",
            },
            (i + 1) * 1.5 - 0.3
          );
        }
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="relative h-[300vh] overflow-hidden">
      {/* Background */}
      <div
        ref={bgRef}
        className="absolute inset-0 transition-colors duration-1000"
        style={{ backgroundColor: caseStudies[0].bg, zIndex: 0 }}
      />

      {/* Cards */}
      <div className="sticky top-0 h-screen flex items-center justify-center z-10">
        <div className="relative w-full max-w-3xl h-[600px]">
          {caseStudies.map((item, i) => (
            <div
              key={item.id}
              ref={(el) => (cardsRef.current[i] = el)}
              className="absolute inset-0 rounded-3xl p-10 md:p-14 flex flex-col justify-between border-2 border-transparent transition-all duration-500"
              style={{
                backgroundColor: item.bg,
                color: item.bg === "#ffffff" ? "#111" : "#f5f5f5",
                pointerEvents: i === activeIndex ? 'auto' : 'none'
              }}
            >
              <div className="flex flex-col gap-6">
                <div
                  className="w-16 h-16"
                  ref={(el) => (logoRefs.current[i] = el)}
                >
                  <img
                    src={item.logo}
                    alt={`${item.title} logo`}
                    className="w-full h-full object-contain"
                  />
                </div>

                <h2 className="text-3xl md:text-5xl font-extrabold mb-4">
                  {item.title}
                </h2>

                <p className="text-lg md:text-xl text-opacity-80">
                  {item.subtitle}
                </p>

                <button
                  onClick={() => setActiveBreakdown(item)}
                  className="mt-6 self-start px-5 py-3 bg-purple-600 hover:bg-purple-700 transition rounded-full text-white font-semibold"
                >
                  View Breakdown →
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Progress Dots */}
      <div className="absolute right-10 top-1/2 -translate-y-1/2 flex flex-col gap-3 z-20">
        {caseStudies.map((_, i) => (
          <div
            key={i}
            ref={(el) => (dotRefs.current[i] = el)}
            className="w-3 h-3 rounded-full bg-gray-500 transition-all"
          />
        ))}
      </div>

      {/* Breakdown Card */}
      <AnimatePresence>
  {activeBreakdown && (
    <>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
        onClick={() => setActiveBreakdown(null)}
        className="fixed inset-0 z-40 bg-black/30 backdrop-blur-sm"
      />

      <motion.div
        key={activeBreakdown.id + activeBreakdown.title}
        initial={{ x: "100%", opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        exit={{ x: "100%", opacity: 0 }}
        transition={{ duration: 0.5 }}
        className="fixed top-0 right-0 w-full md:w-[500px] h-full bg-[#111] text-white p-8 shadow-2xl z-50 overflow-auto flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex-grow">
          <h3 className="mt-10 text-3xl font-bold text-purple-400 mb-4">
            {activeBreakdown.title}
          </h3>
          <p className="mt-8 text-lg leading-relaxed text-gray-200">
            {activeBreakdown.breakdown}
          </p>
        </div>

        <button
          className="mt-8 px-4 py-2 rounded-md bg-purple-600 hover:bg-purple-700 transition text-white self-start"
          onClick={() => setActiveBreakdown(null)}
        >
          ✕ Close
        </button>
      </motion.div>
    </>
  )}
</AnimatePresence>
    </section>
  );
};

export default CaseStudyStack;