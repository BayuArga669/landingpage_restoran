// src/App.jsx
import { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Reveal } from './components/Reveal';
import { AnimatedText } from './components/AnimatedText';
import { TiltCard } from './components/TiltCard';
import { motion } from 'framer-motion';

// --- Komponen Bagian Lainnya (dengan penyesuaian dark mode) ---

const About = () => (
  <section id="about" className="py-20 bg-gray-100 dark:bg-gray-900 transition-colors duration-300">
    <div className="container mx-auto px-6 flex flex-col md:flex-row items-center gap-12">
      <Reveal>
        <motion.img 
          src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=2070" 
          alt="Chef" 
          className="rounded-lg shadow-xl md:w-1/2"
          whileHover={{ scale: 1.03 }}
        />
      </Reveal>
      <Reveal>
        <div className="md:w-1/2">
          <AnimatedText text="Cerita Kami" className="text-4xl font-serif font-bold text-gray-900 dark:text-white mb-4" />
          <p className="text-gray-700 dark:text-gray-300 mb-4">
            Berdiri sejak 2020, Nama Restoran didirikan dengan passion untuk menyajikan hidangan autentik dengan sentuhan modern. Kami percaya bahwa makanan bukan hanya tentang rasa, tetapi juga tentang pengalaman dan kenangan.
          </p>
          <p className="text-gray-700 dark:text-gray-300">
            Dengan bahan-bahan pilihan terbaik dari petani lokal dan resep rahasia turun-temurun, kami berkomitmen untuk memberikan yang terbaik di setiap suapan.
          </p>
        </div>
      </Reveal>
    </div>
  </section>
);

const Menu = () => {
  const menuItems = [
    { name: 'Nasi Goreng Special', price: 'Rp 75.000', img: 'data:image/jpeg;base64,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' },
    { name: 'Steak Wagyu Premium', price: 'Rp 450.000', img: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?q=80&w=2079' },
    { name: 'Salmon Teriyaki', price: 'Rp 150.000', img: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?q=80&w=2070' },
  ];

  const containerVariants = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.2 } } };
  const itemVariants = { hidden: { y: 20, opacity: 0 }, visible: { y: 0, opacity: 1, transition: { type: 'spring', stiffness: 100 } } };

  return (
    <section id="menu" className="py-20 bg-white dark:bg-gray-800 transition-colors duration-300">
      <div className="container mx-auto px-6 text-center">
        <Reveal>
          <AnimatedText text="Menu Unggulan" className="text-4xl font-serif font-bold text-gray-900 dark:text-white mb-4" />
          <p className="text-gray-600 dark:text-gray-400 mb-12">Pilihan terbaik dari dapur kami untuk Anda</p>
        </Reveal>
        <motion.div className="grid grid-cols-1 md:grid-cols-3 gap-8" variants={containerVariants} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          {menuItems.map((item, index) => (
            <motion.div key={index} variants={itemVariants}>
              <TiltCard className="bg-white dark:bg-gray-700 rounded-lg shadow-lg overflow-hidden border border-gray-200 dark:border-gray-600">
                <img src={item.img} alt={item.name} className="w-full h-48 object-cover" />
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">{item.name}</h3>
                  <p className="text-primary font-bold">{item.price}</p>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

const Testimonials = () => {
    const testimonials = [
        { name: 'Andi Pratama', text: 'Makanan enak, pelayanan memuaskan. Suasana nyaman dan cocok untuk kumpul keluarga.' },
        { name: 'Siti Nurhaliza', text: 'Salmon Teriyakinya wajib dicoba! Fresh dan bumbunya meresap sempurna.' },
    ];

    return (
        <section id="testimonials" className="py-20 bg-gray-100 dark:bg-gray-900 transition-colors duration-300">
            <div className="container mx-auto px-6 text-center">
                <Reveal>
                    <AnimatedText text="Apa Kata Mereka" className="text-4xl font-serif font-bold text-gray-900 dark:text-white mb-12" />
                </Reveal>
                <div className="flex flex-col md:flex-row justify-center gap-8">
                    {testimonials.map((testimonial, index) => (
                        <Reveal key={index}>
                            <motion.div 
                                className="bg-white dark:bg-gray-800 p-8 rounded-lg shadow-md max-w-md border border-gray-200 dark:border-gray-600"
                                whileHover={{ y: -10, boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)" }}
                                transition={{ type: 'spring', stiffness: 100 }}
                            >
                                <motion.span className="text-5xl text-primary opacity-50" animate={{ rotate: [0, 10, -10, 0] }} transition={{ duration: 2, repeat: Infinity, repeatDelay: 5 }}>“</motion.span>
                                <p className="text-gray-700 dark:text-gray-300 italic mb-4 mt-4">"{testimonial.text}"</p>
                                <p className="font-semibold text-gray-900 dark:text-white">- {testimonial.name}</p>
                            </motion.div>
                        </Reveal>
                    ))}
                </div>
            </div>
        </section>
    );
};

// --- WHATSAPP RESERVASI ---
const Reservation = () => {
    const [formData, setFormData] = useState({ name: '', email: '', date: '', time: '', people: '1' });
    const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

    const handleReserveViaWhatsApp = () => {
        const phoneNumber = '085952923730'; // !!! GANTI DENGAN NOMOR WHATSAPP RESTORAN ANDA (tanpa + dan 0 di depan)
        
        const message = `
Halo, saya ingin melakukan reservasi.

*Nama:* ${formData.name}
*Tanggal:* ${formData.date}
*Waktu:* ${formData.time}
*Jumlah Orang:* ${formData.people}
        `.trim();

        const encodedMessage = encodeURIComponent(message);
        const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
        
        window.open(whatsappURL, '_blank');
    };

    return (
        <section id="reservation" className="py-20 bg-white dark:bg-gray-800 transition-colors duration-300">
            <div className="container mx-auto px-6">
                <Reveal>
                    <AnimatedText text="Reservasi Meja" className="text-4xl font-serif font-bold text-gray-900 dark:text-white text-center mb-12" />
                </Reveal>
                <Reveal>
                    <motion.div // Menggunakan div biasa, bukan form
                        className="max-w-lg mx-auto bg-gray-100 dark:bg-gray-700 p-8 rounded-lg shadow-xl border border-gray-200 dark:border-gray-600"
                        initial={{ scale: 0.9, opacity: 0 }}
                        whileInView={{ scale: 1, opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ type: 'spring', stiffness: 100 }}
                    >
                        <div className="mb-4">
                            <label className="block text-gray-700 dark:text-gray-300 text-sm font-bold mb-2" htmlFor="name">Nama Lengkap</label>
                            <motion.input type="text" id="name" name="name" value={formData.name} onChange={handleChange} required className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:border-primary bg-white dark:bg-gray-600 text-gray-900 dark:text-white" whileFocus={{ scale: 1.02 }} />
                        </div>
                        <div className="mb-4">
                            <label className="block text-gray-700 dark:text-gray-300 text-sm font-bold mb-2" htmlFor="email">Email</label>
                            <motion.input type="email" id="email" name="email" value={formData.email} onChange={handleChange} required className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:border-primary bg-white dark:bg-gray-600 text-gray-900 dark:text-white" whileFocus={{ scale: 1.02 }} />
                        </div>
                        <div className="grid grid-cols-2 gap-4 mb-4">
                            <div>
                                <label className="block text-gray-700 dark:text-gray-300 text-sm font-bold mb-2" htmlFor="date">Tanggal</label>
                                <motion.input type="date" id="date" name="date" value={formData.date} onChange={handleChange} required className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:border-primary bg-white dark:bg-gray-600 text-gray-900 dark:text-white" whileFocus={{ scale: 1.02 }} />
                            </div>
                            <div>
                                <label className="block text-gray-700 dark:text-gray-300 text-sm font-bold mb-2" htmlFor="time">Waktu</label>
                                <motion.input type="time" id="time" name="time" value={formData.time} onChange={handleChange} required className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:border-primary bg-white dark:bg-gray-600 text-gray-900 dark:text-white" whileFocus={{ scale: 1.02 }} />
                            </div>
                        </div>
                        <div className="mb-6">
                            <label className="block text-gray-700 dark:text-gray-300 text-sm font-bold mb-2" htmlFor="people">Jumlah Orang</label>
                            <motion.select id="people" name="people" value={formData.people} onChange={handleChange} className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:border-primary bg-white dark:bg-gray-600 text-gray-900 dark:text-white" whileFocus={{ scale: 1.02 }}>
                                <option value="1">1 Orang</option>
                                <option value="2">2 Orang</option>
                                <option value="3">3 Orang</option>
                                <option value="4">4 Orang</option>
                                <option value="5+">5+ Orang</option>
                            </motion.select>
                        </div>
                        <motion.button 
                            type="button" // Ubah ke type="button"
                            onClick={handleReserveViaWhatsApp} // Tambahkan event handler
                            className="w-full bg-primary text-white font-bold py-3 px-4 rounded-lg"
                            whileHover={{ scale: 1.05, boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1)" }}
                            whileTap={{ scale: 0.98 }}
                        >
                            Pesan via WhatsApp
                        </motion.button>
                    </motion.div>
                </Reveal>
            </div>
        </section>
    );
};

const Contact = () => (
    <section id="contact" className="py-20 bg-gray-900 text-white">
        <div className="container mx-auto px-6">
            <Reveal>
                <AnimatedText text="Temui Kami" className="text-4xl font-serif font-bold text-center mb-12" />
            </Reveal>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                <Reveal>
                    <div>
                        <h3 className="text-2xl font-semibold mb-4">Informasi Kontak</h3>
                        <p className="mb-2"><strong>Alamat:</strong> Jl. Sudirman No. 123, Jakarta Pusat</p>
                        <p className="mb-2"><strong>Telepon:</strong> (021) 1234-5678</p>
                        <p className="mb-4"><strong>Email:</strong> info@namarestoran.com</p>
                        <p className="mb-2"><strong>Jam Buka:</strong></p>
                        <p>Senin - Jumat: 11:00 - 22:00</p>
                        <p>Sabtu - Minggu: 10:00 - 23:00</p>
                    </div>
                </Reveal>
                <Reveal>
                    <motion.div className="rounded-lg overflow-hidden shadow-xl h-64 md:h-auto" initial={{ opacity: 0, x: 50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
                        <iframe title="Lokasi Restoran" src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.521260322283!2d106.8195613507864!3d-6.194741395493371!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f5390917b759%3A0x6b45e67356080477%2sMonas!5e0!3m2!1sen!2sid!4v1678886377545!5m2!1sen!2sid" width="100%" height="100%" style={{ border: 0 }} allowFullScreen="" loading="lazy" referrerPolicy="no-referrer-when-downgrade"></iframe>
                    </motion.div>
                </Reveal>
            </div>
        </div>
    </section>
);

const Footer = () => (
    <footer className="bg-black text-white py-6 text-center">
        <p>&copy; {new Date().getFullYear()} Nama Restoran. All Rights Reserved.</p>
        <div className="mt-4 space-x-4">
            <motion.a href="#" className="hover:text-primary transition inline-block" whileHover={{ y: -3 }}>Facebook</motion.a>
            <motion.a href="#" className="hover:text-primary transition inline-block" whileHover={{ y: -3 }}>Instagram</motion.a>
            <motion.a href="#" className="hover:text-primary transition inline-block" whileHover={{ y: -3 }}>Twitter</motion.a>
        </div>
    </footer>
);


// --- Komponen Utama App dengan Logika Dark Mode ---
function App() {
  // --- DARK MODE ---
  const [isDarkMode, setIsDarkMode] = useState(() => {
    // Cek localStorage saat pertama kali load
    return localStorage.getItem('theme') === 'dark';
  });

  useEffect(() => {
    // Tambahkan atau hapus class 'dark' di elemen <html>
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDarkMode]);

  return (
    <div className="App bg-white dark:bg-gray-900 text-gray-900 dark:text-white transition-colors duration-300">
      <Navbar isDarkMode={isDarkMode} setIsDarkMode={setIsDarkMode} />
      <Hero />
      <main>
        <About />
        <Menu />
        <Testimonials />
        <Reservation />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;