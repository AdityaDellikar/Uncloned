import React from 'react';
import { motion } from "framer-motion";
import Orb from './Orb';

const HeroSection = () => {
  return (
    <section className = "relative h-screen flex flex-col justify-center items-center overflow-hidden bg-gradient-to-br from-black via-zinc-900 to-neutral-800 text-white px-4 text-center" >
        <Orb/>
      <motion.div 
      initial={{opacity: 0, scale: 1.1}}
      animate={{opacity: 0.2, scale: 1}}
      transition={{duration: 1.5, ease:"easeOut"}}
      className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-purple-900 via-indigo-800 to-transparent z-0"
      />

      <motion.h1 
      className="text-5xl md:text-7xl font-extrabold relative z-10 leading-tight tracking-tight"
      initial={{opacity: 0, y:50}}
      animate={{opacity: 1, y:0}}
      transition={{delay: 0.3, duration: 1}}
      >
        Rebuilding <span className='bg-gradient-to-r from-purple-500 to-blue-500 bg-clip-text text-transparent'>Brilliance</span>
      </motion.h1>

      <motion.p
      className='mt-4 max-w-xl text-lg md:text-xl text-zinc-300 z-10'
      initial={{opacity: 0, y:30}}
      animate={{opacity: 1, y:0}}
      transition={{delay: 0.6, duration: 1}} 
      >
        Clean rebuilds. Sharper UX. A portfolio of interpretation and mastery.
      </motion.p>

      <motion.button 
      className='mt-10 px-6 py-3 text-lg font-semibold bg-purple-600 hover:bg-purple-700 transition-colors rounded-full shadow-lg z-10 '
      whileHover={{scale: 1.05}}
      whileTap={{scale: 0.95}}
      >
        Start Exploring ↓
      </motion.button>

    </section>
  )
}

export default HeroSection