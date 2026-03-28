import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  MapPin, 
  Info, 
  Award, 
  UserCheck, 
  Users, 
  History, 
  Clock, 
  Star, 
  Phone, 
  CreditCard, 
  Map as MapIcon,
  Menu,
  X,
  Globe,
  MessageCircle
} from 'lucide-react';
import { content } from './constants';
import { Language } from './types';

const IconMap: Record<string, React.ReactNode> = {
  MapPin: <MapPin className="w-8 h-8" />,
  Info: <Info className="w-8 h-8" />,
  Award: <Award className="w-6 h-6" />,
  UserCheck: <UserCheck className="w-6 h-6" />,
  Users: <Users className="w-6 h-6" />,
  History: <History className="w-6 h-6" />,
  Clock: <Clock className="w-6 h-6" />,
};

export default function App() {
  const [lang, setLang] = useState<Language>('es');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const t = content[lang];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleLang = () => setLang(lang === 'es' ? 'en' : 'es');

  return (
    <div className="min-h-screen">
      {/* Navbar */}
      <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-earth/95 shadow-lg py-2' : 'bg-transparent py-4'}`}>
        <div className="max-w-7xl mx-auto px-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <motion.div 
              initial={{ rotate: -10 }}
              animate={{ rotate: 0 }}
              className="w-10 h-10 bg-gold rounded-full flex items-center justify-center text-earth font-bold text-xl"
            >
              OM
            </motion.div>
            <span className={`font-display text-xl font-bold ${scrolled ? 'text-cream' : 'text-white'}`}>
              Over the Mountains
            </span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {t.nav.map((link) => (
              <a 
                key={link.href} 
                href={link.href} 
                className={`text-sm uppercase tracking-widest font-medium hover:text-gold transition-colors ${scrolled ? 'text-cream' : 'text-white'}`}
              >
                {link.label}
              </a>
            ))}
            <button 
              onClick={toggleLang}
              className="flex items-center gap-1 text-gold border border-gold px-3 py-1 rounded-full text-xs font-bold hover:bg-gold hover:text-earth transition-all"
            >
              <Globe size={14} />
              {lang === 'es' ? 'EN' : 'ES'}
            </button>
          </div>

          {/* Mobile Toggle */}
          <div className="md:hidden flex items-center gap-4">
            <button onClick={toggleLang} className="text-gold">
              <Globe size={20} />
            </button>
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className={scrolled ? 'text-cream' : 'text-white'}>
              {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="absolute top-full left-0 w-full bg-earth text-cream p-6 flex flex-col gap-4 md:hidden shadow-2xl"
            >
              {t.nav.map((link) => (
                <a 
                  key={link.href} 
                  href={link.href} 
                  onClick={() => setIsMenuOpen(false)}
                  className="text-lg font-display border-b border-cream/10 pb-2"
                >
                  {link.label}
                </a>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Hero Section */}
      <section id="inicio" className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1587590227264-0ac64ce63ce8?q=80&w=2070&auto=format&fit=crop" 
            alt="Machu Picchu" 
            className="w-full h-full object-cover scale-110"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-black/50" />
        </div>
        
        <div className="relative z-10 text-center px-4 max-w-4xl">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-8xl text-white mb-6 leading-tight"
          >
            {t.hero.title}
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl md:text-2xl text-gold italic mb-10 font-display"
          >
            {t.hero.tagline}
          </motion.p>
          <motion.a 
            href="#contacto"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-block bg-gold text-earth px-10 py-4 rounded-full font-bold text-lg uppercase tracking-widest shadow-xl hover:bg-white transition-all"
          >
            {t.hero.cta}
          </motion.a>
        </div>
        
        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/50"
        >
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center p-1">
            <div className="w-1 h-2 bg-white/50 rounded-full" />
          </div>
        </motion.div>
      </section>

      {/* About Us */}
      <section id="nosotros" className="py-24 bg-cream relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-terracotta/5 rounded-full -translate-y-1/2 translate-x-1/2" />
        <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl mb-8 text-terracotta">{t.about.title}</h2>
            <p className="text-lg leading-relaxed text-earth/80 mb-8">
              {t.about.text}
            </p>
            <div className="grid grid-cols-2 gap-6">
              <div className="border-l-4 border-gold pl-4">
                <span className="block text-3xl font-bold text-earth">10+</span>
                <span className="text-sm uppercase tracking-widest text-earth/60">Años de Experiencia</span>
              </div>
              <div className="border-l-4 border-gold pl-4">
                <span className="block text-3xl font-bold text-earth">100%</span>
                <span className="text-sm uppercase tracking-widest text-earth/60">Guías Certificados</span>
              </div>
            </div>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <img 
              src="https://images.unsplash.com/photo-1526392060635-9d6019884377?q=80&w=2070&auto=format&fit=crop" 
              alt="Cusco Culture" 
              className="rounded-2xl shadow-2xl z-10 relative"
              referrerPolicy="no-referrer"
            />
            <div className="absolute -bottom-6 -right-6 w-full h-full border-2 border-gold rounded-2xl -z-0" />
          </motion.div>
        </div>
      </section>

      {/* Services */}
      <section id="servicios" className="py-24 bg-slate-green text-cream">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl mb-4 text-gold">{t.services.title}</h2>
            <div className="w-24 h-1 bg-gold mx-auto" />
          </div>
          
          <div className="grid md:grid-cols-2 gap-12">
            {t.services.items.map((service, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.2 }}
                className="bg-earth/30 p-10 rounded-3xl border border-cream/10 hover:border-gold/50 transition-all group"
              >
                <div className="text-gold mb-6 group-hover:scale-110 transition-transform">
                  {IconMap[service.icon]}
                </div>
                <h3 className="text-2xl mb-4 text-white">{service.title}</h3>
                <p className="text-cream/70 leading-relaxed mb-8">
                  {service.description}
                </p>
                <a href="#contacto" className="text-gold font-bold uppercase tracking-widest text-sm flex items-center gap-2 hover:gap-4 transition-all">
                  {lang === 'es' ? 'Contactar' : 'Contact Us'} <span>→</span>
                </a>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Us */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl text-center mb-16 text-earth">{t.whyUs.title}</h2>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
            {t.whyUs.items.map((item, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="text-center"
              >
                <div className="w-16 h-16 bg-cream rounded-full flex items-center justify-center text-terracotta mx-auto mb-4 shadow-inner">
                  {IconMap[item.icon]}
                </div>
                <p className="text-sm font-bold uppercase tracking-tighter text-earth/80">{item.title}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section id="galeria" className="py-24 bg-cream">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl text-center mb-16 text-terracotta">{t.gallery.title}</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              "https://images.unsplash.com/photo-1587590227264-0ac64ce63ce8?q=80&w=800&auto=format&fit=crop",
              "https://images.unsplash.com/photo-1526392060635-9d6019884377?q=80&w=800&auto=format&fit=crop",
              "https://images.unsplash.com/photo-1590050752117-23a9d7fc6f9d?q=80&w=800&auto=format&fit=crop",
              "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=800&auto=format&fit=crop",
              "https://images.unsplash.com/photo-1531968455001-5c5272a41129?q=80&w=800&auto=format&fit=crop",
              "https://images.unsplash.com/photo-1544735716-392fe2489ffa?q=80&w=800&auto=format&fit=crop"
            ].map((src, idx) => (
              <motion.div 
                key={idx}
                whileHover={{ scale: 1.02 }}
                className="h-64 overflow-hidden rounded-xl shadow-lg"
              >
                <img src={src} alt="Gallery" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-earth text-cream">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl text-center mb-16 text-gold">{t.testimonials.title}</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {t.testimonials.items.map((test, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, x: idx % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="bg-white/5 p-8 rounded-2xl border border-white/10"
              >
                <div className="flex gap-1 text-gold mb-4">
                  {[...Array(test.rating)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
                </div>
                <p className="text-lg italic mb-6 text-cream/80">"{test.text}"</p>
                <div>
                  <p className="font-bold text-white">{test.name}</p>
                  <p className="text-sm text-gold uppercase tracking-widest">{test.country}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact & Reservations */}
      <section id="contacto" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-16">
          <div>
            <h2 className="text-4xl mb-8 text-terracotta">{t.contact.title}</h2>
            <div className="space-y-6 mb-12">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-cream rounded-full flex items-center justify-center text-terracotta">
                  <Phone size={20} />
                </div>
                <p className="font-medium">{t.contact.info.phone}</p>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-cream rounded-full flex items-center justify-center text-terracotta">
                  <CreditCard size={20} />
                </div>
                <p className="font-medium">{t.contact.info.payment}</p>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-cream rounded-full flex items-center justify-center text-terracotta">
                  <MapIcon size={20} />
                </div>
                <p className="font-medium">{t.contact.info.location}</p>
              </div>
            </div>
            
            {/* Simple Map Placeholder */}
            <div className="w-full h-64 bg-cream rounded-2xl overflow-hidden relative shadow-inner">
               <div className="absolute inset-0 flex items-center justify-center text-earth/30 flex-col gap-2">
                  <MapIcon size={48} />
                  <p className="font-display italic">Cusco, Perú</p>
               </div>
               <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d62065.1824364491!2d-71.9772594!3d-13.5226402!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x916dd5d826598431%3A0x2aa996cc235795a2!2sCusco!5e0!3m2!1sen!2spe!4v1711315323456!5m2!1sen!2spe" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={true} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>
          
          <form className="bg-cream p-10 rounded-3xl shadow-xl space-y-4">
            <div>
              <label className="block text-sm font-bold uppercase tracking-widest mb-2 text-earth/60">{t.contact.name}</label>
              <input type="text" className="w-full bg-white border border-earth/10 rounded-lg p-3 focus:outline-none focus:border-gold transition-colors" />
            </div>
            <div>
              <label className="block text-sm font-bold uppercase tracking-widest mb-2 text-earth/60">{t.contact.email}</label>
              <input type="email" className="w-full bg-white border border-earth/10 rounded-lg p-3 focus:outline-none focus:border-gold transition-colors" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-bold uppercase tracking-widest mb-2 text-earth/60">{t.contact.date}</label>
                <input type="date" className="w-full bg-white border border-earth/10 rounded-lg p-3 focus:outline-none focus:border-gold transition-colors" />
              </div>
              <div>
                <label className="block text-sm font-bold uppercase tracking-widest mb-2 text-earth/60">{t.contact.destination}</label>
                <select className="w-full bg-white border border-earth/10 rounded-lg p-3 focus:outline-none focus:border-gold transition-colors">
                  <option>Machu Picchu</option>
                  <option>Valle Sagrado</option>
                  <option>Cusco City Tour</option>
                  <option>Museos</option>
                </select>
              </div>
            </div>
            <div>
              <label className="block text-sm font-bold uppercase tracking-widest mb-2 text-earth/60">{t.contact.message}</label>
              <textarea rows={4} className="w-full bg-white border border-earth/10 rounded-lg p-3 focus:outline-none focus:border-gold transition-colors"></textarea>
            </div>
            <button className="w-full bg-terracotta text-white py-4 rounded-lg font-bold uppercase tracking-widest hover:bg-earth transition-all shadow-lg">
              {t.contact.send}
            </button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-earth text-cream py-16">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <div className="mb-8">
            <span className="font-display text-3xl font-bold text-gold">Over the Mountains</span>
          </div>
          <div className="flex justify-center gap-8 mb-12">
            {t.nav.map((link) => (
              <a key={link.href} href={link.href} className="text-sm uppercase tracking-widest hover:text-gold transition-colors">
                {link.label}
              </a>
            ))}
          </div>
          <div className="pt-8 border-t border-white/10 text-sm text-cream/40">
            <p>© {new Date().getFullYear()} Over the Mountains Tours. All rights reserved.</p>
            <p className="mt-2 italic">Cusco, Perú</p>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <motion.a 
        href="https://wa.me/51984711627"
        target="_blank"
        rel="noopener noreferrer"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="fixed bottom-8 right-8 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-2xl flex items-center justify-center"
      >
        <MessageCircle size={32} />
      </motion.a>
    </div>
  );
}
