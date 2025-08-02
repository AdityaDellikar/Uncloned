import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const Carousel = () => {
    const images = ["/carousel1.jpg", "/carousel2.jpg", "/carousel3.jpg"];
    const [current, setCurrent] = useState(0);

    const nextSlide = () => {
        setCurrent((prev) => (prev + 1) % images.length);
    };

    const prevSlide = () => {
        setCurrent((prev) => (prev - 1 +images.length) % images.length);
    };

    return(
        <div className="relative w-full h-90 mt-4 overflow-hidden rounded-lg" >
            <div className="relative w-full h-full" >
            <AnimatePresence mode="wait">
                <motion.img
                key={current}
                src={images[current]} 
                alt={`carousel-${current}`}
                initial={{ opacity: 0, x: 100 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -100 }}
                transition={{ duration: 0.5 }}
                className="w-full h-full object-cover rounded-lg"
                />
            </AnimatePresence>

            <button
            onClick={prevSlide}
            className="absolute top-1/2 left-0 transform -translate-y-1/2 px-3 py-2 bg-black/40 text-white hover:bg-black/70 transition rounded-r-lg"
            >
                ◀
            </button>

            <button
            onClick={nextSlide}
            className="absolute top-1/2 right-0 transform -translate-y-1/2 px-3 py-2 bg-black/40 text-white hover:bg-black/70 transition rounded-l-lg"
            >
                ▶
            </button>
            </div>

        </div>
    )
}

const labs = [
  {
    title: "Framer Motion Carousel",
    desc: "Smooth carousel using Framer Motion",
    span: "col-span-2 row-span-2",
    color: "#8b5cf6",
    content : <Carousel />
  },
  {
    title: "GSAP Pin Scroll",
    desc: "Scroll-linked animations",
    span: "col-span-1 row-span-2",
    color: "#ec4899",
    content: (
        <div className="mt-4 relative h-full flex flex-col justify-between">
          <div className="bg-white/10 rounded-lg h-3 mb-2 overflow-hidden">
            <div className="h-full bg-pink-500 animate-pulse w-2/3" />
          </div>
          <div className="bg-white/5 flex-1 rounded-lg p-3 flex flex-col justify-center items-center space-y-3 text-center">
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6 }}
              className="text-white font-semibold"
            >
              Section Pins While Scrolling
            </motion.div>
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="w-10 h-10 bg-pink-600/30 rounded-full flex items-center justify-center text-white"
            >
              ↑
            </motion.div>
          </div>
        </div>
      ),
  },
  {
    title: "Text Split Reveal",
    desc: "Animated headings on scroll",
    span: "col-span-1 row-span-1",
    color: "#6366f1",
    content: (
        <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{once: true}}
        variants={{
            visible: {transition: {staggerChildren: 0.1}},
        }}
        className="mt-4 text-left space-y-1"
        >
            {["Split", "Text", "Reveal"].map((word, i) => (
                <motion.h4
                key={i}
                variants={{
                   hidden: {y: 20, opacity: 0},
                   visible: {y:0, opacity:1} 
                }}
                transition={{duration: 0.5}}
                className="text-lg font-semibold text-purple-500"
                >
                    {word}
                </motion.h4>
            ))}

        </motion.div>
    ),
  },
  {
    title: "3D Card Tilt",
    desc: "Perspective tilt effects",
    span: "col-span-1 row-span-1",
    color: "#14b8a6",
    content: (
        <div className="mt-4 perspective" >
            <div 
            className="relative w-ful h-32 rounded-xl bg-gradient-to-br from-teal-400 to-cyan-600 transform-gpu transform-transform duration:300 group-hover:rotate-[1deg] hover:scale-105"
            style={{
                transformStyle: "preserve-3d",
            }}
            onMouseMove={(e) => {
                const card = e.currentTarget;
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                const rotateX = -(y - rect.height / 2)/10;
                const rotateY = (x - rect.width / 2)/10;
                card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`
            }}
            onMouseLeave={(e) => {
                const card = e.currentTarget;
                card.style.transform = `rotateX(0deg) rotateY(0deg) scale(1)`
            }}
            />

        </div>
    )
  },
  {
    title: "ClipPath Scroll Reveal",
    desc: "Advanced scroll reveal",
    span: "col-span-1 row-span-2",
    color: "#f43f5e",
    content: (
        <motion.div
          className="mt-4 relative w-full h-full overflow-hidden rounded-xl"
          initial={{ clipPath: "circle(30% at 50% 50%)" }}
          whileHover={{ clipPath: "inset(0% 0% 0% 0%)" }}
          transition={{ duration: 0.7, ease: "easeInOut" }}
          style={{
            backgroundImage: "url('/clipreveal.jpg')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
      ),
  },
  {
    title: "Distortion Hover Reveal",
    desc: "Image distortion effects",
    span: "col-span-2 row-span-1",
    color: "#eab308",
    content: (
        <div className="mt-4 relative w-full h-full overflow-hidden rounded-xl group">
          <motion.img
            src="/distortion-normal.jpg"
            alt="normal"
            className="absolute inset-0 w-full h-full object-cover transition-opacity duration-500"
            initial={{ opacity: 1 }}
            whileHover={{ opacity: 0 }}
          />
          <motion.img
            src="/distortion-effect.jpg"
            alt="distorted"
            className="absolute inset-0 w-full h-full object-cover transition-opacity duration-500"
            initial={{ opacity: 0 }}
            whileHover={{ opacity: 1 }}
          />
        </div>
      ),
  },
];

const LabsBento = () => {
  return (
    <section className="bg-[#0f0f1c] text-white px-6 py-24">
      <h2 className="text-4xl md:text-6xl font-bold text-center mb-16">Labs</h2>

      <div className="max-w-6xl mx-auto grid grid-cols-3 grid-rows-3 gap-4 auto-rows-[150px]">
        {labs.map((lab, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: i * 0.1 }}
            className={`relative rounded-2xl p-6 ${lab.span} group overflow-hidden transition-all duration-300 border border-transparent hover:border-[1.5px]`}
            style={{
              backgroundColor: "#1f1f2e",
              boxShadow: "0 0 0 rgba(0,0,0,0)",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.boxShadow = `0 0 15px ${lab.color}`;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.boxShadow = `0 0 0 rgba(0,0,0,0)`;
            }}
          >
            <h3 className="text-xl font-semibold mb-2 text-white">{lab.title}</h3>
            <p className="text-sm text-gray-400">{lab.desc}</p>
            {lab.content}
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default LabsBento;