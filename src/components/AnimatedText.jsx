// src/components/AnimatedText.jsx
import { motion } from 'framer-motion';

export const AnimatedText = ({ text, className = '' }) => {
  // Pisahkan teks menjadi array kata-kata
  const words = text.split(' ');

  // Definisikan animasi untuk container dan kata-kata
  const container = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12, // Jeda antara kemunculan setiap kata
        delayChildren: 0.04,
      },
    },
  };

  const child = {
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        damping: 12,
        stiffness: 100,
      },
    },
    hidden: {
      opacity: 0,
      y: 20,
    },
  };

  return (
    <motion.div
      className={`overflow-hidden ${className}`}
      variants={container}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
    >
      {words.map((word, index) => (
        <motion.span
          key={index}
          className="inline-block mr-2"
          variants={child}
        >
          {word}
        </motion.span>
      ))}
    </motion.div>
  );
};