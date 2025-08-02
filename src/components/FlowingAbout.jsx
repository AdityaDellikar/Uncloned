import React,{ useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);


function FlowingAbout() {
    const headingRef = useRef(null);
    
  const items = [
    {
      text: 'Hi',
      marquee: '2023 - Discovered Dribbble at 2 AM. Mind = blown.',
    },
    {
      text: 'I',
      marquee: '2024 - Motion met design. Everything clicked.',
    },
    {
      text: 'Am',
      marquee: '2025 - Now? Designing for emotion, not just function.',
    },
    {
      text: 'Aditya',
      marquee: 'Next - Still building. Still dreaming. Always different.',
    },
  ];

  useEffect(() =>{
    if (headingRef.current) {
        gsap.fromTo(
          headingRef.current,
          {
            opacity: 0,
            y: 50,
          },
          {
            opacity: 1,
            y: 0,
            duration: 1.2,
            ease: 'power4.out',
            scrollTrigger: {
              trigger: headingRef.current,
              start: 'top 80%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }
  }, []);

  

  return (
    <section className="w-full h-screen bg-black text-white flex flex-col items-center justify-center overflow-hidden relative">
      <h2
      ref={headingRef}
        className="text-6xl md:text-8xl font-tan mb-10 tracking-tight"
      >
        About
      </h2>
      <nav className="flex flex-col w-full h-full justify-center">
        {items.map((item, idx) => (
          <MenuItem key={idx} text={item.text} marquee={item.marquee} />
        ))}
      </nav>
    </section>
  );
}

function MenuItem({ text, marquee }) {
  const itemRef = React.useRef(null);
  const marqueeRef = React.useRef(null);
  const marqueeInnerRef = React.useRef(null);

  const animationDefaults = { duration: 0.6, ease: 'expo.out' };

  const findClosestEdge = (mouseX, mouseY, width, height) => {
    const topEdgeDist = (mouseX - width / 2) ** 2 + mouseY ** 2;
    const bottomEdgeDist = (mouseX - width / 2) ** 2 + (mouseY - height) ** 2;
    return topEdgeDist < bottomEdgeDist ? 'top' : 'bottom';
  };

  const handleMouseEnter = (ev) => {
    const rect = itemRef.current.getBoundingClientRect();
    const edge = findClosestEdge(
      ev.clientX - rect.left,
      ev.clientY - rect.top,
      rect.width,
      rect.height
    );

    gsap.timeline({ defaults: animationDefaults })
      .set(marqueeRef.current, { y: edge === 'top' ? '-101%' : '101%' })
      .set(marqueeInnerRef.current, { y: edge === 'top' ? '101%' : '-101%' })
      .to([marqueeRef.current, marqueeInnerRef.current], { y: '0%' });
  };

  const handleMouseLeave = (ev) => {
    const rect = itemRef.current.getBoundingClientRect();
    const edge = findClosestEdge(
      ev.clientX - rect.left,
      ev.clientY - rect.top,
      rect.width,
      rect.height
    );

    gsap.timeline({ defaults: animationDefaults })
      .to(marqueeRef.current, { y: edge === 'top' ? '-101%' : '101%' })
      .to(marqueeInnerRef.current, { y: edge === 'top' ? '101%' : '-101%' });
  };

  const repeatedMarqueeContent = Array.from({ length: 10 }).map((_, idx) => (
    <span
      key={idx}
      className="text-black uppercase font-barrie text-[4vh] px-[3vw]"
    >
      {marquee}
    </span>
  ));

  return (
    <div
      className="flex-1 relative overflow-hidden text-center border-b border-white"
      ref={itemRef}
    >
      <div
        className="flex items-center justify-center h-full text-white text-[8vh] font-bold uppercase cursor-pointer"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        {text}
      </div>
      <div
        className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none bg-white translate-y-[101%]"
        ref={marqueeRef}
      >
        
          <div className="flex items-center h-full w-[200%] will-change-transform animate-marquee whitespace-nowrap"
          ref={marqueeInnerRef}
          >
            {repeatedMarqueeContent}
          </div>
      </div>
    </div>
  );
}

export default FlowingAbout;
