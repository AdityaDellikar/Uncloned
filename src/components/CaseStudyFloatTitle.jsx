import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SearchCode } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const CaseStudyFloatTitle = () => {
    const textRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo(
                textRef.current,
                {
                    y: 100,
                    opacity: 0,
                },
                {
                    y: -20,
                    opacity: 1,
                    scrollTrigger:{
                        trigger: textRef.current,
                        start: "top 80%",
                        end: "top 30%",
                        scrub: true,
                    },
                }
            );
        });
        return () => ctx.revert();
    }, []);

  return (
    <section className='h-[100vh] flex items-center justify-center bg-black text-white' >
        <div className='flex flex-col items-center gap-6' >
            <SearchCode size={48} className='text-purple-500' />
            <h1 ref={textRef} className='text-4xl md:text-6xl font-bold tracking-tight text-center font-tan' >
                Case Studies
            </h1>
        </div>

    </section>
  )
}

export default CaseStudyFloatTitle
