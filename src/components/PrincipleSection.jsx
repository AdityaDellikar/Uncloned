import React, { useEffect, useRef } from 'react';
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { TextPlugin } from "gsap/TextPlugin";
import {
  LayoutGrid,
  Activity,
  Code2,
  Zap,
  MousePointerClick
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger, TextPlugin);

const principles = [
  { text: "Design is how it works.", icon: LayoutGrid },
  { text: "Animation is UX.", icon: Activity },
  { text: "Code is interface.", icon: Code2 },
  { text: "Performance is polish.", icon: Zap },
  { text: "Micro-interactions matter.", icon: MousePointerClick },
];

const PrincipleSection = () => {
  const containerRef = useRef(null);
  const horizontalRef = useRef(null);

  useEffect(() => {
    const panels = gsap.utils.toArray('.panel');

    // Horizontal scroll animation
    const scrollTween = gsap.to(horizontalRef.current, {
      xPercent: -100 * (panels.length - 1),
      ease: "none",
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top top",
        end: () => "+=" + containerRef.current.scrollWidth,
        scrub: 1,
        pin: true,
        anticipatePin: 1,
      },
    });

    // Typewriter effect using containerAnimation
    panels.forEach((panel) => {
      const el = panel.querySelector('.typing');
      if (!el) return;

      gsap.fromTo(
        el,
        { text: "" },
        {
          text: el.dataset.fullText,
          duration: 1.8,
          ease: "none",
          scrollTrigger: {
            trigger: panel,
            start: "left center",
            toggleActions: "play none none reset",
            containerAnimation: scrollTween, // 👈 key part!
            scrub: false,
          },
        }
      );
    });

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
      scrollTween.kill();
    };
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative h-screen bg-[#0f0f1c] overflow-hidden text-white"
    >
      <div className="absolute inset-0 z-0 bg-gradient-to-br from-purple-900 via-indigo-800 to-transparent opacity-30 blur-2xl scale-110 animate-slow-pulse" />

      <div
        ref={horizontalRef}
        className="flex h-full items-center space-x-48 px-20 will-change-transform relative z-10"
      >
        {principles.map(({ text, icon: Icon }, i) => (
          <div
            key={i}
            className="panel min-w-[80vw] flex flex-col items-center justify-center text-center space-y-6"
          >
            <Icon className="w-16 h-16 text-purple-400" />
            <h2
              className="text-3xl md:text-5xl font-bold font-tan text-zinc-100 max-w-2xl typing"
              data-full-text={text}
            />
          </div>
        ))}
      </div>
    </section>
  );
};

export default PrincipleSection;