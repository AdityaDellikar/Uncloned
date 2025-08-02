import React, {useRef, useEffect} from 'react';
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const CaseStudyCard = ({logo, title, subtitle, bg, index }) =>{
    const cardRef = useRef();

    useEffect(() =>{
        const el = cardRef.current;

        gsap.fromTo(
            el,
            {
                opacity: 0,
                y: 100,
                scale: 0.96,
            },
            {
                opacity: 1,
                scale: 0,
                y: 1,
                ease: "power2.out",
                scrollTrigger: {
                start: "top center+=100",
                end: "bottom center",
                scrub:  true,
                },

            }
        )
    }, []);


  return (
    <div
    ref={cardRef}
    className='relative w-full h-screen flex flex-col justify-center items-center px-6 text-white'
    style={{backgroundColor: bg}}
    >
        <div className='max-w-2xl text-center space-y-6' >
            <img src={logo} alt={title} className='h-12 w-auto mx-auto mb-4' /> 
            <h2 className='text-4xl md:text-5xl font-extrabold font-tan' >{title}</h2>
            <p className='text-lg md:text-xl text-zinc-300' >{subtitle}</p>
            <button className='mt-6 px-6 py-2 bg-white text-black font-semibold rounded-full shadow-lg hover:scale-105 transition' >
                View Breakdown →
            </button>

        </div>

    </div>
  )
}

export default CaseStudiesTeaser
