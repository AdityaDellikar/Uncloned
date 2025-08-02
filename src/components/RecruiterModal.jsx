import React from 'react';
import { motion, AnimatePresence } from "framer-motion";

const backdrop = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
};

const modal = {
  hidden: { y: "-50%", opacity: 0, scale: 0.95 },
  visible: { y: "0%", opacity: 1, scale: 1 },
};

const RecruiterModal = ({ onClose }) => {
  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50"
        variants={backdrop}
        initial="hidden"
        animate="visible"
        exit="hidden"
        onClick={onClose}
      >
        <motion.div
          className="bg-white text-black rounded-2xl shadow-2xl p-8 max-w-md w-[90%] relative"
          variants={modal}
          initial="hidden"
          animate="visible"
          exit="hidden"
          transition={{ duration: 0.3, ease: "easeOut" }}
          onClick={(e) => e.stopPropagation()}
        >
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-gray-500 hover:text-gray-800 text-lg"
          >
            x
          </button>

          <h2 className="text-2xl font-bold mb-4">Hey Recruiter 👋</h2>
          <p className="text-sm text-gray-700 mb-6">
            I'm a design-focused frontend developer passionate about building beautiful and functional interfaces. Explore my work, and if you like what you see, let’s connect!
          </p>

          <div className="space-y-2">
            <a
              href="/"
              target="_blank"
              rel="noopener noreferrer"
              className="block text-sm font-medium text-purple-600 hover:underline"
            >
              📄 View Resume
            </a>
            <a
              href="https://github.com/AdityaDellikar"
              target="_blank"
              rel="noopener noreferrer"
              className="block text-sm font-medium text-gray-800 hover:underline"
            >
              💻 Github Profile
            </a>
            <a
              href="https://www.linkedin.com/in/aditya-dellikar/"
              target="_blank"
              rel="noopener noreferrer"
              className="block text-sm font-medium text-blue-700 hover:underline"
            >
              🔗 LinkedIn Profile
            </a>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default RecruiterModal;