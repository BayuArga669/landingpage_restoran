// src/components/Hero.jsx
import { motion, useScroll, useTransform } from 'framer-motion';
import { AnimatedText } from './AnimatedText';

export const Hero = () => {
  const { scrollY } = useScroll();
  const yBg = useTransform(scrollY, [0, 1000], [0, -200]);

  return (
    <section id="hero" className="relative h-screen flex items-center justify-center overflow-hidden">
      <motion.div 
        className="absolute inset-0 z-0" 
        style={{ y: yBg }}
      >
        <img
          src="https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=1974"
          alt="Fine Dining"
          className="w-full h-full object-cover"
        />
        {/* Ganti overlay solid dengan gradien kustom */}
        <div className="absolute inset-0 bg-hero-gradient"></div>
      </motion.div>
      <div className="relative z-10 text-center text-white px-6">
        <AnimatedText 
          text="Pengalaman Kuliner Terbaik" 
          className="text-5xl md:text-7xl font-serif font-bold mb-4"
        />
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="text-xl md:text-2xl mb-8"
        >
          Nikmati hidangan istimewa di suasana yang tak terlupakan.
        </motion.p>
        <motion.a
          href="#menu"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 1 }}
          whileHover={{ scale: 1.1, boxShadow: "0px 0px 20px rgba(255,255,255,0.5)" }}
          whileTap={{ scale: 0.95 }}
          className="bg-primary-gradient text-white px-8 py-3 rounded-full text-lg inline-block"
        >
          Lihat Menu
        </motion.a>
      </div>
    </section>
  );
};