// src/components/Navbar.jsx
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion'; // Impor AnimatePresence
import { Link } from 'react-scroll';

export const Navbar = ({ isDarkMode, setIsDarkMode }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  // --- MOBILE MENU ---
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Tentang', to: 'about' },
    { name: 'Menu', to: 'menu' },
    { name: 'Testimoni', to: 'testimonials' },
    { name: 'Kontak', to: 'contact' },
  ];

  // --- LOGIKA WARNA (Tetap Sama) ---
  const navBgClass = isScrolled
    ? isDarkMode ? 'bg-gray-900/95' : 'bg-white/95'
    : 'bg-transparent';

  const navTextClass = isScrolled
    ? isDarkMode ? 'text-white' : 'text-gray-900'
    : 'text-white';

  // --- Variasi Animasi untuk Mobile Menu ---
  const menuVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: 'spring',
        stiffness: 100,
        staggerChildren: 0.1,
      },
    },
    exit: {
      opacity: 0,
      y: -20,
      transition: { ease: 'easeInOut' },
    },
  };

  const linkVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0 },
  };

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ type: 'spring', stiffness: 80, damping: 10 }}
        className={`fixed top-0 w-full z-40 transition-all duration-300 ${navBgClass} backdrop-blur-md shadow-lg`}
      >
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
          <a href="#" className={`${navTextClass} text-2xl font-serif font-bold transition-colors duration-300`}>
            Nama Restoran
          </a>

          {/* --- Desktop Menu --- */}
          <div className="hidden md:flex space-x-6 items-center">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                spy={true}
                smooth={true}
                offset={-70}
                duration={500}
                className={`relative cursor-pointer group ${navTextClass} transition-colors duration-300`}
              >
                {link.name}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full"></span>
              </Link>
            ))}
            <button
              onClick={() => setIsDarkMode(!isDarkMode)}
              className={`ml-4 p-2 rounded-lg transition-colors duration-300 ${
                isScrolled
                  ? isDarkMode ? 'bg-gray-700 text-white' : 'bg-gray-200 text-gray-900'
                  : 'bg-white/20 text-white'
              }`}
            >
              {isDarkMode ? '☀️' : '🌙'}
            </button>
          </div>

          {/* --- Hamburger Button (Mobile) --- */}
          <button
            className={`md:hidden ${navTextClass} transition-colors duration-300`}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            <div className="w-6 h-5 relative flex flex-col justify-between">
              <span className={`block h-0.5 w-full origin-left transform transition-transform duration-300 ${isMobileMenuOpen ? 'rotate-45' : ''} ${isScrolled && !isDarkMode ? 'bg-gray-900' : 'bg-white'}`}></span>
              <span className={`block h-0.5 w-full transition-opacity duration-300 ${isMobileMenuOpen ? 'opacity-0' : ''} ${isScrolled && !isDarkMode ? 'bg-gray-900' : 'bg-white'}`}></span>
              <span className={`block h-0.5 w-full origin-left transform transition-transform duration-300 ${isMobileMenuOpen ? '-rotate-45 -translate-y-1.5' : ''} ${isScrolled && !isDarkMode ? 'bg-gray-900' : 'bg-white'}`}></span>
            </div>
          </button>
        </div>
      </motion.nav>

      {/* --- Mobile Menu --- */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            className={`fixed top-0 left-0 w-full h-full z-30 flex flex-col items-center justify-center bg-white dark:bg-gray-900 md:hidden`}
            variants={menuVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
          >
            <button
              onClick={() => setIsMobileMenuOpen(false)}
              className="absolute top-6 right-6 text-gray-900 dark:text-white text-3xl"
            >
              &times;
            </button>
            {navLinks.map((link) => (
              <motion.div key={link.to} variants={linkVariants}>
                <Link
                  to={link.to}
                  spy={true}
                  smooth={true}
                  offset={-70}
                  duration={500}
                  onClick={() => setIsMobileMenuOpen(false)} // Tutup menu setelah klik
                  className="text-2xl font-semibold text-gray-900 dark:text-white my-4 cursor-pointer hover:text-primary transition-colors"
                >
                  {link.name}
                </Link>
              </motion.div>
            ))}
            <motion.button
              onClick={() => setIsDarkMode(!isDarkMode)}
              className="mt-6 p-3 rounded-lg bg-gray-200 dark:bg-gray-700 text-gray-900 dark:text-white"
              variants={linkVariants}
            >
              {isDarkMode ? '☀️ Light Mode' : '🌙 Dark Mode'}
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};