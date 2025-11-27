// src/components/Reveal.jsx
import { motion } from 'framer-motion';

export const Reveal = ({ children }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 75 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.25 }}
      viewport={{ once: true }}
    >
      {children}
    </motion.div>
  );
};