/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Coffee,
  Sparkles,
  Leaf,
  Flame,
  Award,
  Home,
  Wifi,
  Calendar,
  Clock,
  User,
  Mail,
  Phone,
  MapPin,
  Facebook,
  Instagram,
  Twitter,
  Youtube,
  Check,
  ArrowUp,
  ChevronLeft,
  ChevronRight,
  Copy,
  FileCode,
  Menu,
  X,
  Star,
  ShoppingBag,
  Plus,
  Minus,
  CheckCircle,
  Code
} from 'lucide-react';

import { FEATURE_CARDS, WHY_CHOOSE_US_CARDS, MENU_ITEMS, SPECIAL_OFFERS, GALLERY_ITEMS, TESTIMONIALS, STATS, IMAGES } from './data';
import { VANILLA_HTML, VANILLA_CSS, VANILLA_JS } from './developerCode';

export default function App() {
  // Mobile navigation drawer state
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  // Active page section highlighting
  const [activeSection, setActiveSection] = useState('home');
  // Scrolling navbar state
  const [isScrolled, setIsScrolled] = useState(false);
  // Menu Category Filter state
  const [menuFilter, setMenuFilter] = useState<'all' | 'coffee' | 'cold' | 'desserts'>('all');
  // Back to Top button state
  const [showBackToTop, setShowBackToTop] = useState(false);

  // Simulated Cart State
  const [cart, setCart] = useState<{ id: string; name: string; price: number; quantity: number }[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutSuccess, setCheckoutSuccess] = useState(false);

  // Reservation Form State
  const [resForm, setResForm] = useState({
    name: '',
    phone: '',
    email: '',
    guests: '4',
    date: '',
    time: '',
  });
  const [resCompleted, setResCompleted] = useState(false);
  const [resReference, setResReference] = useState('');

  // Newsletter State
  const [newsEmail, setNewsEmail] = useState('');
  const [newsSuccess, setNewsSuccess] = useState(false);

  // Developer Internship Export tool drawer state
  const [devToolOpen, setDevToolOpen] = useState(false);
  const [activeCodeTab, setActiveCodeTab] = useState<'html' | 'css' | 'js'>('html');
  const [copiedText, setCopiedText] = useState(false);

  // Testimonial slide index
  const [testimonialIndex, setTestimonialIndex] = useState(0);

  // Stats Counters
  const [statsCounters, setStatsCounters] = useState({
    customers: 0,
    varieties: 0,
    baristas: 0,
    experience: 0,
  });
  const statsSectionRef = useRef<HTMLDivElement>(null);

  // Track scroll position for navbar style & back-to-top button
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      setShowBackToTop(window.scrollY > 400);

      // Active section calculation
      const sections = ['home', 'about', 'why-choose', 'menu', 'special-offers', 'gallery', 'testimonials', 'reservation', 'contact'];
      let currentSection = 'home';

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 150 && rect.bottom >= 150) {
            currentSection = section;
            break;
          }
        }
      }
      setActiveSection(currentSection);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Stats trigger animation upon entering viewport
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting) {
          // Trigger count-up animation
          const duration = 2000; // ms
          const steps = 50;
          const stepTime = duration / steps;

          let step = 0;
          const timer = setInterval(() => {
            step++;
            setStatsCounters({
              customers: Math.min(Math.round((5000 / steps) * step), 5000),
              varieties: Math.min(Math.round((50 / steps) * step), 50),
              baristas: Math.min(Math.round((15 / steps) * step), 15),
              experience: Math.min(Math.round((10 / steps) * step), 10),
            });

            if (step >= steps) {
              clearInterval(timer);
            }
          }, stepTime);

          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1 }
    );

    if (statsSectionRef.current) {
      observer.observe(statsSectionRef.current);
    }

    return () => {
      observer.disconnect();
    };
  }, []);

  // Navigation click handler (smooth scroll)
  const scrollToId = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Cart operations
  const addToCart = (id: string, name: string, price: number) => {
    setCart((prevCart) => {
      const existing = prevCart.find((item) => item.id === id);
      if (existing) {
        return prevCart.map((item) =>
          item.id === id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prevCart, { id, name, price, quantity: 1 }];
    });
    setCartOpen(true);
  };

  const updateQuantity = (id: string, delta: number) => {
    setCart((prevCart) =>
      prevCart
        .map((item) => {
          if (item.id === id) {
            const nextQuantity = item.quantity + delta;
            return { ...item, quantity: nextQuantity };
          }
          return item;
        })
        .filter((item) => item.quantity > 0)
    );
  };

  const handleCheckout = () => {
    setCheckoutSuccess(true);
    setTimeout(() => {
      setCheckoutSuccess(false);
      setCart([]);
      setCartOpen(false);
    }, 4000);
  };

  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  // Reservation Action
  const handleReservationSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!resForm.name || !resForm.phone || !resForm.email || !resForm.date || !resForm.time) {
      return;
    }
    // Generate mock reference
    const refNum = 'BH-' + Math.floor(100000 + Math.random() * 900000);
    setResReference(refNum);
    setResCompleted(true);
  };

  const resetReservation = () => {
    setResForm({
      name: '',
      phone: '',
      email: '',
      guests: '4',
      date: '',
      time: '',
    });
    setResCompleted(false);
  };

  // Newsletter action
  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsEmail) return;
    setNewsSuccess(true);
    setNewsEmail('');
    setTimeout(() => setNewsSuccess(false), 5000);
  };

  // Code Copy Action
  const copyCodeToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedText(true);
    setTimeout(() => setCopiedText(false), 2000);
  };

  // Helper function to resolve feature icons dynamically
  const getFeatureIcon = (name: string) => {
    switch (name) {
      case 'Coffee':
        return <Coffee className="w-8 h-8 text-gold" />;
      case 'Sparkles':
        return <Sparkles className="w-8 h-8 text-gold" />;
      case 'Leaf':
        return <Leaf className="w-8 h-8 text-gold" />;
      case 'Flame':
        return <Flame className="w-6 h-6 text-gold" />;
      case 'Award':
        return <Award className="w-6 h-6 text-gold" />;
      case 'Home':
        return <Home className="w-6 h-6 text-gold" />;
      case 'Wifi':
        return <Wifi className="w-6 h-6 text-gold" />;
      default:
        return <Coffee className="w-8 h-8 text-gold" />;
    }
  };

  return (
    <div className="bg-[#1C0D0B] text-white min-h-screen font-sans selection:bg-gold selection:text-darkBrown overflow-x-hidden relative">
      
      {/* Premium Sticky Header */}
      <header
        className={`fixed top-0 left-0 w-full z-40 transition-all duration-500 ${
          isScrolled ? 'py-4 px-4 md:px-12' : 'py-6 px-4 md:px-12'
        }`}
        id="navbar"
      >
        <div
          className={`max-w-7xl mx-auto flex justify-between items-center transition-all duration-500 rounded-2xl py-3.5 px-6 md:px-10 border ${
            isScrolled
              ? 'bg-[#1C0D0B]/90 backdrop-blur-md border-gold/15 shadow-2xl shadow-black/60'
              : 'bg-[#251614]/40 backdrop-blur-md border-white/5'
          }`}
        >
          {/* Logo */}
          <button
            onClick={() => scrollToId('home')}
            className="flex items-center gap-2.5 font-serif text-xl md:text-2xl font-bold tracking-tight text-white hover:text-gold transition group"
          >
            <span className="text-2xl group-hover:rotate-12 transition duration-300">☕</span> Brew Haven{' '}
            <span className="text-gold font-normal">Café</span>
          </button>

          {/* Desktop Nav links */}
          <nav className="hidden lg:flex items-center gap-7 text-xs sm:text-sm font-medium">
            {[
              { id: 'home', label: 'Home' },
              { id: 'about', label: 'About' },
              { id: 'why-choose', label: 'Why Us' },
              { id: 'menu', label: 'Menu' },
              { id: 'special-offers', label: 'Special Offers' },
              { id: 'gallery', label: 'Gallery' },
              { id: 'testimonials', label: 'Reviews' },
              { id: 'contact', label: 'Contact' },
            ].map((link) => (
              <button
                key={link.id}
                onClick={() => scrollToId(link.id)}
                className={`relative py-1 cursor-pointer transition duration-300 hover:text-gold ${
                  activeSection === link.id ? 'text-gold font-semibold' : 'text-white/70'
                }`}
              >
                {link.label}
                {activeSection === link.id && (
                  <motion.span
                    layoutId="activeIndicator"
                    className="absolute bottom-0 left-0 w-full h-0.5 bg-gold"
                    transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                  />
                )}
              </button>
            ))}
          </nav>

          {/* CTA & Shopping bag trigger */}
          <div className="hidden sm:flex items-center gap-5">
            {/* Interactive Cart Button */}
            <button
              onClick={() => setCartOpen(true)}
              className="relative p-2.5 rounded-full bg-[#251614] border border-white/5 text-white hover:text-gold hover:border-gold/30 transition cursor-pointer"
              title="View Tray"
            >
              <ShoppingBag className="w-5 h-5" />
              {cart.length > 0 && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-1 -right-1 bg-gold text-darkBrown text-[10px] font-extrabold rounded-full w-5 h-5 flex items-center justify-center shadow-md shadow-gold/20"
                >
                  {cart.reduce((sum, item) => sum + item.quantity, 0)}
                </motion.span>
              )}
            </button>

            <button
              onClick={() => scrollToId('reservation')}
              className="bg-gold hover:bg-gold/90 text-darkBrown font-semibold text-xs tracking-wider px-5 py-2.5 rounded-full transition duration-300 shadow-lg shadow-gold/20 cursor-pointer"
            >
              Reserve a Table
            </button>
          </div>

          {/* Mobile buttons */}
          <div className="flex items-center gap-3 lg:hidden">
            <button
              onClick={() => setCartOpen(true)}
              className="relative p-2.5 rounded-full bg-[#251614] border border-white/5 text-white hover:text-gold transition cursor-pointer"
            >
              <ShoppingBag className="w-5 h-5" />
              {cart.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-gold text-darkBrown text-[10px] font-extrabold rounded-full w-4 h-4 flex items-center justify-center">
                  {cart.reduce((sum, item) => sum + item.quantity, 0)}
                </span>
              )}
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-white hover:text-gold focus:outline-none cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="absolute top-full left-4 right-4 bg-[#251614] border border-white/10 rounded-2xl p-6 mt-2 shadow-2xl flex flex-col gap-4 text-center lg:hidden z-50 shadow-black/80"
            >
              {[
                { id: 'home', label: 'Home' },
                { id: 'about', label: 'About' },
                { id: 'why-choose', label: 'Why Us' },
                { id: 'menu', label: 'Menu' },
                { id: 'special-offers', label: 'Special Offers' },
                { id: 'gallery', label: 'Gallery' },
                { id: 'testimonials', label: 'Reviews' },
                { id: 'contact', label: 'Contact' },
              ].map((link) => (
                <button
                  key={link.id}
                  onClick={() => scrollToId(link.id)}
                  className={`py-2.5 border-b border-white/5 text-sm font-medium tracking-wide ${
                    activeSection === link.id ? 'text-gold' : 'text-white/80'
                  }`}
                >
                  {link.label}
                </button>
              ))}
              <button
                onClick={() => scrollToId('reservation')}
                className="bg-gold text-darkBrown font-bold py-3 rounded-full mt-2 w-full text-sm tracking-widest uppercase cursor-pointer"
              >
                Reserve a Table
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Hero Section */}
      <section
        id="home"
        className="relative min-h-screen flex items-center justify-center pt-28 pb-16 px-4 overflow-hidden bg-cover bg-center"
        style={{
          backgroundImage: `linear-gradient(to bottom, rgba(28, 13, 11, 0.75), rgba(28, 13, 11, 0.95)), url(${IMAGES.heroBg})`,
        }}
      >
        {/* Floating Ambient Steam Particles */}
        <div className="absolute bottom-1/4 left-1/2 -translate-x-1/2 flex gap-4 pointer-events-none opacity-40">
          <span className="steam-particle w-1.5 h-10 bg-white/20 rounded-full blur-xs" style={{ animationDelay: '0s' }}></span>
          <span className="steam-particle w-2 h-14 bg-white/15 rounded-full blur-xs" style={{ animationDelay: '0.8s' }}></span>
          <span className="steam-particle w-1.5 h-12 bg-white/25 rounded-full blur-xs" style={{ animationDelay: '1.6s' }}></span>
          <span className="steam-particle w-2.5 h-16 bg-white/10 rounded-full blur-xs" style={{ animationDelay: '2.4s' }}></span>
        </div>

        <div className="max-w-5xl mx-auto text-center relative z-10">
          {/* Accent Ribbon */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="inline-flex items-center gap-2 bg-gold/10 border border-gold/30 rounded-full px-4 py-1.5 text-gold text-xs font-semibold uppercase tracking-widest mb-6"
          >
            <span className="text-sm">☕</span> Artisanal Coffee Craft
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-serif text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-white mb-6 leading-[1.1]"
          >
            Experience the Perfect <br />
            <span className="text-gold italic font-normal">Cup of Coffee</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-cream/80 text-base sm:text-lg md:text-xl max-w-3xl mx-auto mb-10 leading-relaxed font-light"
          >
            "Freshly roasted beans, handcrafted beverages, and a warm atmosphere where every sip tells a story."
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row justify-center items-center gap-4 max-w-md mx-auto"
          >
            <button
              onClick={() => scrollToId('menu')}
              className="w-full sm:w-auto bg-coffee hover:bg-coffee/95 text-white font-semibold tracking-wide px-8 py-4 rounded-full border border-white/10 transition shadow-xl shadow-coffee/15 transform hover:-translate-y-1 cursor-pointer"
            >
              Explore Menu
            </button>
            <button
              onClick={() => scrollToId('reservation')}
              className="w-full sm:w-auto bg-gold hover:bg-gold/95 text-darkBrown font-bold tracking-wide px-8 py-4 rounded-full transition shadow-xl shadow-gold/10 transform hover:-translate-y-1 cursor-pointer"
            >
              Order Now
            </button>
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 px-4 bg-[#251614]/40 border-t border-white/5">
        <div class="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Image Block */}
            <div className="relative group">
              <div className="absolute -inset-1.5 bg-gradient-to-r from-gold to-coffee rounded-2xl blur opacity-25 group-hover:opacity-40 transition duration-500"></div>
              <img
                src={IMAGES.cafeInteriorImg}
                alt="Brew Haven Cozy Living Space"
                className="relative rounded-2xl w-full h-[320px] sm:h-[460px] object-cover border border-white/10 shadow-2xl transition duration-500 group-hover:scale-[1.005]"
                referrerPolicy="no-referrer"
              />
              <div className="absolute bottom-6 left-6 bg-[#1C0D0B] border border-white/10 rounded-xl p-5 shadow-2xl flex items-center gap-4">
                <span className="text-4xl text-gold font-serif font-extrabold">10+</span>
                <div className="text-xs tracking-wider uppercase text-white/70 font-semibold leading-tight">
                  Years of <br />
                  <span className="text-gold">Pure Craft</span>
                </div>
              </div>
            </div>

            {/* Text Block */}
            <div className="flex flex-col justify-center">
              <span className="text-gold text-sm font-semibold uppercase tracking-widest mb-3 block">Established 2016</span>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white mb-6">
                About Brew Haven Café
              </h2>
              <p className="text-cream/80 text-base sm:text-lg mb-8 leading-relaxed font-light">
                At Brew Haven Café, we believe coffee is more than a drink—it's an experience. Our expertly roasted beans are sourced from the world's finest sustainable farms, ensuring every cup delivers exceptional taste and intense aroma.
              </p>

              {/* Three Feature Cards */}
              <div className="grid sm:grid-cols-3 gap-4">
                {FEATURE_CARDS.map((item) => (
                  <div
                    key={item.id}
                    className="bg-[#251614] border border-white/5 hover:border-gold/25 rounded-xl p-5 transition duration-300"
                  >
                    <div className="mb-3">{getFeatureIcon(item.icon)}</div>
                    <h3 className="font-serif font-bold text-base text-white mb-1">{item.title}</h3>
                    <p className="text-xs text-white/60 leading-relaxed font-light">{item.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section id="why-choose" className="py-24 px-4 bg-[#1C0D0B] border-t border-white/5">
        <div className="max-w-7xl mx-auto text-center">
          <span className="text-gold text-sm font-semibold uppercase tracking-widest mb-3 block">Our Handcrafted Values</span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white mb-16">
            Why Choose Us
          </h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {WHY_CHOOSE_US_CARDS.map((card) => (
              <motion.div
                key={card.id}
                whileHover={{ y: -8 }}
                className="bg-[#251614]/30 backdrop-blur-md border border-white/5 hover:border-gold/30 rounded-2xl p-8 hover:bg-[#251614]/75 transition-all duration-300 group"
              >
                <div className="w-14 h-14 bg-gold/10 border border-gold/20 rounded-xl flex items-center justify-center text-gold text-2xl mx-auto mb-6 group-hover:bg-gold group-hover:text-darkBrown transition duration-300">
                  {getFeatureIcon(card.icon)}
                </div>
                <h3 className="font-serif font-bold text-xl text-white mb-3">{card.title}</h3>
                <p className="text-white/70 text-sm leading-relaxed font-light">{card.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Menu Section with Real category filter */}
      <section id="menu" className="py-24 px-4 bg-[#251614]/25 border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-gold text-sm font-semibold uppercase tracking-widest mb-3 block">Sensory Indulgence</span>
            <h2 class="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white mb-6">
              Our Elegant Menu
            </h2>

            {/* Filter controls */}
            <div className="flex justify-center items-center gap-3 mt-8 flex-wrap">
              {[
                { category: 'all', label: 'All Items' },
                { category: 'coffee', label: 'Coffee' },
                { category: 'cold', label: 'Cold Drinks' },
                { category: 'desserts', label: 'Desserts' },
              ].map((tab) => (
                <button
                  key={tab.category}
                  onClick={() => setMenuFilter(tab.category as any)}
                  className={`px-6 py-2 rounded-full text-xs sm:text-sm font-semibold transition cursor-pointer ${
                    menuFilter === tab.category
                      ? 'bg-gold text-darkBrown font-bold shadow-lg shadow-gold/15'
                      : 'border border-white/10 text-white hover:border-gold hover:text-gold'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Filtered grid output */}
          <motion.div layout className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatePresence mode="popLayout">
              {MENU_ITEMS.filter((item) => menuFilter === 'all' || item.category === menuFilter).map(
                (item) => (
                  <motion.div
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.3 }}
                    key={item.id}
                    className="bg-[#251614] border border-white/5 hover:border-gold/30 rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition duration-300 flex flex-col justify-between"
                  >
                    <div className="relative h-48 overflow-hidden group">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                        referrerPolicy="no-referrer"
                      />
                      {item.tag && (
                        <span className="absolute top-4 right-4 bg-gold text-darkBrown font-extrabold text-[10px] tracking-wider px-3 py-1 rounded-full uppercase shadow-md shadow-black/20">
                          {item.tag}
                        </span>
                      )}
                    </div>
                    <div className="p-6 flex-grow flex flex-col justify-between">
                      <div>
                        <div className="flex justify-between items-center mb-3">
                          <h3 className="font-serif font-bold text-xl text-white">{item.name}</h3>
                          <span className="text-gold font-bold font-serif text-lg">₹{item.price}</span>
                        </div>
                        <p className="text-white/60 text-xs sm:text-sm mb-6 leading-relaxed font-light">
                          {item.description}
                        </p>
                      </div>
                      <button
                        onClick={() => addToCart(item.id, item.name, item.price)}
                        className="w-full border border-gold text-gold hover:bg-gold hover:text-darkBrown font-bold text-xs tracking-wider py-3 rounded-xl transition duration-300 cursor-pointer uppercase"
                      >
                        Add to Tray
                      </button>
                    </div>
                  </motion.div>
                )
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Featured Section (Highlight Signature Caramel Latte) */}
      <section className="py-24 px-4 bg-[#1C0D0B] border-t border-white/5 relative overflow-hidden">
        <div className="max-w-7xl mx-auto bg-gradient-to-r from-darkBrown to-[#2E1A17] border border-white/10 rounded-3xl p-8 md:p-16 relative z-10">
          <div className="absolute top-1/2 left-0 -translate-y-1/2 w-80 h-80 bg-gold/5 rounded-full blur-3xl pointer-events-none"></div>

          <div className="grid lg:grid-cols-12 gap-12 items-center">
            {/* Left Content */}
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-2 bg-gold/15 border border-gold/30 rounded-full px-4 py-1 text-gold text-xs font-semibold uppercase tracking-widest mb-4">
                ⭐ Chef's Premium Pick
              </span>
              <h2 className="font-serif text-3xl sm:text-5xl font-bold text-white mb-6">
                Signature Caramel Latte
              </h2>
              <p className="text-cream/80 text-base sm:text-lg mb-8 leading-relaxed font-light">
                Our customer favorite made with freshly brewed espresso, steamed organic whole milk, and rich handcrafted buttery caramel. Topped with a dense microfoam cloud and sweet artistic lattice design.
              </p>
              <div className="flex items-center gap-6 mb-8">
                <div className="font-serif text-4xl font-extrabold text-gold">₹249</div>
                <div className="text-xs text-white/50 tracking-wider uppercase font-semibold leading-tight border-l border-white/20 pl-6">
                  Single Origin <br />
                  <span className="text-white">Medium Roast</span>
                </div>
              </div>
              <button
                onClick={() => addToCart('menu-signature-latte', 'Signature Caramel Latte', 249)}
                className="bg-gold hover:bg-gold/90 text-darkBrown font-bold text-xs sm:text-sm tracking-wider px-8 py-4 rounded-full transition shadow-lg shadow-gold/20 cursor-pointer transform hover:-translate-y-0.5 uppercase"
              >
                Order Now
              </button>
            </div>

            {/* Right Image */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative group max-w-sm w-full">
                <div className="absolute -inset-2 bg-gold/15 rounded-3xl blur-md transition duration-500 group-hover:blur-lg"></div>
                <img
                  src={IMAGES.signatureLatteImg}
                  alt="Signature Caramel Latte Cup Art"
                  className="relative rounded-3xl w-full h-[320px] object-cover border border-white/10 shadow-2xl transition duration-500 group-hover:scale-[1.01]"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Special Offers Section */}
      <section id="special-offers" class="py-24 px-4 bg-[#251614]/40 border-t border-white/5">
        <div className="max-w-7xl mx-auto text-center">
          <span className="text-gold text-sm font-semibold uppercase tracking-widest mb-3 block">Limited Promotions</span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white mb-16">
            Special Offers
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {SPECIAL_OFFERS.map((offer) => (
              <div
                key={offer.id}
                className="bg-[#1C0D0B] border border-white/5 hover:border-gold/30 rounded-2xl p-8 flex flex-col justify-between items-center text-center shadow-lg transition duration-300 group"
              >
                <div className="w-full">
                  <span className="text-gold text-xs font-semibold tracking-wider uppercase block mb-3 opacity-85">
                    {offer.badge}
                  </span>
                  <h3 className="font-serif font-bold text-2xl text-white mb-4">{offer.title}</h3>
                  <div className="text-3xl font-bold font-serif text-gold mb-6">{offer.discount}</div>
                  <p className="text-white/70 text-sm leading-relaxed mb-6 font-light">{offer.description}</p>
                </div>
                {/* Simulated Coupon Copy Bar */}
                <button
                  onClick={() => copyCodeToClipboard(offer.code)}
                  className="w-full bg-[#251614] hover:bg-[#251614]/85 border border-white/5 hover:border-gold/20 rounded-xl py-3 px-4 flex justify-between items-center text-xs text-white/50 cursor-pointer transition group-hover:shadow-md"
                >
                  <span className="font-medium">CODE:</span>
                  <span className="font-mono font-bold text-gold tracking-wider flex items-center gap-1.5">
                    {offer.code} <Copy className="w-3.5 h-3.5 opacity-60" />
                  </span>
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Animated Statistics Section */}
      <section
        ref={statsSectionRef}
        className="py-20 px-4 bg-gradient-to-b from-[#251614] to-[#1C0D0B] border-t border-white/5"
      >
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="font-serif text-4xl sm:text-5xl font-extrabold text-gold mb-3">
                {statsCounters.customers.toLocaleString()}
                <span className="text-white">+</span>
              </div>
              <div className="text-white/60 text-xs sm:text-sm uppercase tracking-widest font-semibold font-sans">
                Happy Customers
              </div>
            </div>

            <div className="text-center">
              <div className="font-serif text-4xl sm:text-5xl font-extrabold text-gold mb-3">
                {statsCounters.varieties}
                <span className="text-white">+</span>
              </div>
              <div className="text-white/60 text-xs sm:text-sm uppercase tracking-widest font-semibold font-sans">
                Coffee Varieties
              </div>
            </div>

            <div className="text-center">
              <div className="font-serif text-4xl sm:text-5xl font-extrabold text-gold mb-3">
                {statsCounters.baristas}
                <span className="text-white">+</span>
              </div>
              <div className="text-white/60 text-xs sm:text-sm uppercase tracking-widest font-semibold font-sans">
                Expert Baristas
              </div>
            </div>

            <div className="text-center">
              <div className="font-serif text-4xl sm:text-5xl font-extrabold text-gold mb-3">
                {statsCounters.experience}
                <span className="text-white">+</span>
              </div>
              <div className="text-white/60 text-xs sm:text-sm uppercase tracking-widest font-semibold font-sans">
                Years Experience
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" class="py-24 px-4 bg-[#1C0D0B] border-t border-white/5">
        <div className="max-w-7xl mx-auto text-center">
          <span className="text-gold text-sm font-semibold uppercase tracking-widest mb-3 block">Visual Aesthetic</span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white mb-16">
            Our Gallery
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {GALLERY_ITEMS.map((item) => (
              <div
                key={item.id}
                className="relative rounded-2xl overflow-hidden aspect-[4/3] group border border-white/10 shadow-lg cursor-pointer"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-darkBrown via-darkBrown/10 to-transparent opacity-0 group-hover:opacity-90 transition-opacity duration-300 flex flex-col justify-end p-6 text-left">
                  <h4 className="font-serif font-bold text-xl text-white">{item.title}</h4>
                  <p className="text-gold text-xs uppercase tracking-wider mt-1">Aesthetic Capture</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-24 px-4 bg-[#251614]/40 border-t border-white/5">
        <div className="max-w-7xl mx-auto text-center">
          <span className="text-gold text-sm font-semibold uppercase tracking-widest mb-3 block">Guest Stories</span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white mb-16">
            Customer Testimonials
          </h2>

          {/* Testimonial slider / bento cards */}
          <div className="grid md:grid-cols-3 gap-8 text-left">
            {TESTIMONIALS.map((test) => (
              <div
                key={test.id}
                className="bg-[#1C0D0B] border border-white/5 hover:border-gold/20 rounded-2xl p-8 shadow-xl flex flex-col justify-between transition-all duration-300 group"
              >
                <div>
                  <div className="flex gap-1 text-gold mb-4">
                    {Array.from({ length: test.rating }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <p className="text-cream/90 italic leading-relaxed text-sm md:text-base font-light mb-6">
                    "{test.review}"
                  </p>
                </div>
                <div className="flex items-center gap-4 border-t border-white/5 pt-6">
                  <img
                    src={test.image}
                    alt={test.name}
                    className="w-12 h-12 rounded-full object-cover border border-gold/30 shadow-md"
                    referrerPolicy="no-referrer"
                  />
                  <div>
                    <h4 className="font-serif font-bold text-white text-base leading-tight">{test.name}</h4>
                    <p className="text-white/50 text-xs uppercase tracking-wider font-medium mt-0.5">
                      {test.profession}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reservation Booking Form (Interactive Ticket Generation) */}
      <section id="reservation" class="py-24 px-4 bg-[#1C0D0B] border-t border-white/5">
        <div className="max-w-4xl mx-auto">
          <div className="bg-gradient-to-b from-[#251614] to-[#1E110F] border border-white/10 rounded-3xl p-8 md:p-12 shadow-2xl relative">
            <AnimatePresence mode="wait">
              {!resCompleted ? (
                <motion.div
                  key="booking-form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <div className="text-center mb-10">
                    <span className="text-gold text-sm font-semibold uppercase tracking-widest mb-3 block">Seamless Booking</span>
                    <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white mb-4">Reserve a Table</h2>
                    <p class="text-cream/70 text-sm max-w-lg mx-auto font-light">
                      Avoid long wait lines. Lock in your favorite study corner or cozy leather booth. We hold reservations for up to 15 minutes.
                    </p>
                  </div>

                  <form onSubmit={handleReservationSubmit} className="space-y-6">
                    <div className="grid sm:grid-cols-2 gap-6">
                      <div className="flex flex-col gap-2">
                        <label className="text-xs uppercase tracking-wider text-white/70 font-semibold" htmlFor="name">
                          Your Full Name *
                        </label>
                        <input
                          id="name"
                          type="text"
                          required
                          value={resForm.name}
                          onChange={(e) => setResForm({ ...resForm, name: e.target.value })}
                          placeholder="e.g. John Doe"
                          className="bg-[#1C0D0B] border border-white/10 rounded-xl px-4 py-3.5 text-sm text-white focus:outline-none focus:border-gold transition w-full"
                        />
                      </div>
                      <div className="flex flex-col gap-2">
                        <label className="text-xs uppercase tracking-wider text-white/70 font-semibold" htmlFor="phone">
                          Phone Number *
                        </label>
                        <input
                          id="phone"
                          type="tel"
                          required
                          value={resForm.phone}
                          onChange={(e) => setResForm({ ...resForm, phone: e.target.value })}
                          placeholder="e.g. +91 98765 43210"
                          className="bg-[#1C0D0B] border border-white/10 rounded-xl px-4 py-3.5 text-sm text-white focus:outline-none focus:border-gold transition w-full"
                        />
                      </div>
                    </div>

                    <div class="grid sm:grid-cols-2 gap-6">
                      <div className="flex flex-col gap-2">
                        <label className="text-xs uppercase tracking-wider text-white/70 font-semibold" htmlFor="email">
                          Email Address *
                        </label>
                        <input
                          id="email"
                          type="email"
                          required
                          value={resForm.email}
                          onChange={(e) => setResForm({ ...resForm, email: e.target.value })}
                          placeholder="e.g. john@domain.com"
                          className="bg-[#1C0D0B] border border-white/10 rounded-xl px-4 py-3.5 text-sm text-white focus:outline-none focus:border-gold transition w-full"
                        />
                      </div>
                      <div className="flex flex-col gap-2">
                        <label className="text-xs uppercase tracking-wider text-white/70 font-semibold" htmlFor="guests">
                          Number of Guests *
                        </label>
                        <select
                          id="guests"
                          value={resForm.guests}
                          onChange={(e) => setResForm({ ...resForm, guests: e.target.value })}
                          className="bg-[#1C0D0B] border border-white/10 rounded-xl px-4 py-3.5 text-sm text-white/80 focus:outline-none focus:border-gold transition w-full"
                        >
                          <option value="1">1 Guest (Single Desk)</option>
                          <option value="2">2 Guests (Classic Table)</option>
                          <option value="3">3 Guests</option>
                          <option value="4">4 Guests (Family Booth)</option>
                          <option value="5">5 Guests</option>
                          <option value="6">6+ Guests (Meeting Setup)</option>
                        </select>
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-6">
                      <div className="flex flex-col gap-2">
                        <label className="text-xs uppercase tracking-wider text-white/70 font-semibold" htmlFor="date">
                          Booking Date *
                        </label>
                        <input
                          id="date"
                          type="date"
                          required
                          value={resForm.date}
                          onChange={(e) => setResForm({ ...resForm, date: e.target.value })}
                          className="bg-[#1C0D0B] border border-white/10 rounded-xl px-4 py-3.5 text-sm text-white focus:outline-none focus:border-gold transition w-full"
                        />
                      </div>
                      <div className="flex flex-col gap-2">
                        <label className="text-xs uppercase tracking-wider text-white/70 font-semibold" htmlFor="time">
                          Booking Time *
                        </label>
                        <input
                          id="time"
                          type="time"
                          required
                          value={resForm.time}
                          onChange={(e) => setResForm({ ...resForm, time: e.target.value })}
                          className="bg-[#1C0D0B] border border-white/10 rounded-xl px-4 py-3.5 text-sm text-white focus:outline-none focus:border-gold transition w-full"
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="w-full bg-gold hover:bg-gold/95 text-darkBrown font-bold tracking-wider uppercase text-sm py-4 rounded-xl transition shadow-lg shadow-gold/10 cursor-pointer"
                    >
                      Reserve Table Now
                    </button>
                  </form>
                </motion.div>
              ) : (
                <motion.div
                  key="booking-success"
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.9, opacity: 0 }}
                  className="text-center py-6"
                >
                  <div className="w-20 h-20 bg-gold/10 border border-gold/30 rounded-full flex items-center justify-center mx-auto mb-6">
                    <CheckCircle className="w-10 h-10 text-gold" />
                  </div>
                  <h3 className="font-serif text-3xl font-bold text-gold mb-2">Booking Confirmed!</h3>
                  <p className="text-white/85 text-sm max-w-md mx-auto mb-8 font-light">
                    Your table at Brew Haven Café has been secured successfully. We look forward to serving you artisanal cup perfection!
                  </p>

                  {/* Golden Ticket Output */}
                  <div className="bg-[#1C0D0B] border-2 border-dashed border-gold/30 rounded-2xl max-w-md mx-auto p-6 text-left relative overflow-hidden">
                    <div className="absolute top-0 right-0 bg-gold text-darkBrown text-[10px] font-extrabold tracking-widest px-4 py-1 uppercase rounded-bl-xl font-sans">
                      VIP PASS
                    </div>
                    <h4 className="font-serif font-bold text-lg text-white mb-4 border-b border-white/5 pb-2">
                      Brew Haven Seating Slip
                    </h4>

                    <div className="grid grid-cols-2 gap-y-4 gap-x-6 text-xs sm:text-sm">
                      <div>
                        <span className="text-white/40 block text-[10px] uppercase tracking-wider font-semibold">Guest Name</span>
                        <span className="text-white font-medium">{resForm.name}</span>
                      </div>
                      <div>
                        <span className="text-white/40 block text-[10px] uppercase tracking-wider font-semibold">Booking Code</span>
                        <span className="text-gold font-mono font-bold">{resReference}</span>
                      </div>
                      <div>
                        <span className="text-white/40 block text-[10px] uppercase tracking-wider font-semibold">Booths / Seats</span>
                        <span className="text-white font-medium">{resForm.guests} Guests</span>
                      </div>
                      <div>
                        <span className="text-white/40 block text-[10px] uppercase tracking-wider font-semibold">Date & Time</span>
                        <span className="text-white font-medium">
                          {resForm.date} @ {resForm.time}
                        </span>
                      </div>
                    </div>

                    <div className="mt-6 pt-4 border-t border-dashed border-white/10 flex items-center justify-between text-xs text-white/50 leading-relaxed font-light">
                      <span>Verification code dispatched to your mailbox.</span>
                      <span className="text-lg">☕</span>
                    </div>
                  </div>

                  <button
                    onClick={resetReservation}
                    className="mt-8 bg-[#251614] border border-white/10 hover:border-gold/30 text-white hover:text-gold text-xs uppercase tracking-wider font-bold py-3 px-8 rounded-full transition cursor-pointer"
                  >
                    Place Another Booking
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 px-4 bg-[#251614]/40 border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-12 gap-12 items-stretch">
            {/* Left Details */}
            <div className="lg:col-span-7 flex flex-col justify-between">
              <div>
                <span className="text-gold text-sm font-semibold uppercase tracking-widest mb-3 block">Reach Us Out</span>
                <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white mb-10">
                  Our Contact Details
                </h2>

                <div className="grid sm:grid-cols-2 gap-8 mb-10 text-left">
                  {/* Map Pin */}
                  <div className="flex gap-4">
                    <div className="w-12 h-12 rounded-xl bg-gold/10 flex items-center justify-center text-gold shrink-0">
                      <MapPin className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="font-serif font-bold text-white text-lg mb-1">Our Location</h4>
                      <p className="text-white/70 text-sm leading-relaxed font-light">
                        12, Coffee Boulevard, Sector 4,<br />
                        Connaught Place, New Delhi, 110001
                      </p>
                    </div>
                  </div>

                  {/* Phone */}
                  <div className="flex gap-4">
                    <div className="w-12 h-12 rounded-xl bg-gold/10 flex items-center justify-center text-gold shrink-0">
                      <Phone className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 class="font-serif font-bold text-white text-lg mb-1">Phone Number</h4>
                      <p class="text-white/70 text-sm leading-relaxed font-light">
                        +91 98765 43210 <br />
                        +91 11 2345 6789
                      </p>
                    </div>
                  </div>

                  {/* Mail */}
                  <div className="flex gap-4">
                    <div className="w-12 h-12 rounded-xl bg-gold/10 flex items-center justify-center text-gold shrink-0">
                      <Mail className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="font-serif font-bold text-white text-lg mb-1">Email Address</h4>
                      <p className="text-white/70 text-sm leading-relaxed font-light">
                        hello@brewhavencafe.com<br />
                        bookings@brewhavencafe.com
                      </p>
                    </div>
                  </div>

                  {/* Clock */}
                  <div className="flex gap-4">
                    <div className="w-12 h-12 rounded-xl bg-gold/10 flex items-center justify-center text-gold shrink-0">
                      <Clock className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 class="font-serif font-bold text-white text-lg mb-1">Opening Hours</h4>
                      <p class="text-white/70 text-sm leading-relaxed font-light">
                        Monday – Sunday <br />
                        <span class="text-gold font-semibold">8:00 AM – 10:00 PM</span>
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Social links */}
              <div className="border-t border-white/5 pt-8">
                <h5 className="text-xs uppercase tracking-wider text-white/50 font-bold mb-4">Follow Our Coffee Story</h5>
                <div className="flex gap-4">
                  {[
                    { icon: <Facebook className="w-5 h-5" />, label: 'Facebook' },
                    { icon: <Instagram className="w-5 h-5" />, label: 'Instagram' },
                    { icon: <Twitter className="w-5 h-5" />, label: 'Twitter' },
                    { icon: <Youtube className="w-5 h-5" />, label: 'Youtube' },
                  ].map((soc, i) => (
                    <a
                      key={i}
                      href="#"
                      className="w-10 h-10 bg-[#1C0D0B] border border-white/10 hover:border-gold hover:text-gold rounded-full flex items-center justify-center text-white/75 transition duration-300"
                      title={soc.label}
                    >
                      {soc.icon}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Google Maps Embed iframe (Connaught Place New Delhi) */}
            <div className="lg:col-span-5 h-[350px] lg:h-auto rounded-3xl overflow-hidden border border-white/10 shadow-xl relative group">
              <div className="absolute inset-0 bg-darkBrown/10 mix-blend-color pointer-events-none"></div>
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3502.138473335529!2d77.2183216!3d28.6323861!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cfd37e6000001%3A0x6e2cbbf8d1ebc96d!2sConnaught%20Place%2C%20New%20Delhi%2C%20Delhi%20110001!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                className="w-full h-full border-0 grayscale opacity-80 group-hover:opacity-100 transition duration-500"
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer"
              ></iframe>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action Banner */}
      <section className="py-24 px-4 bg-[#1C0D0B] relative overflow-hidden text-center border-t border-white/5">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(111,78,55,0.15),transparent)]"></div>
        <div className="max-w-4xl mx-auto relative z-10">
          <h2 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight text-white mb-6">
            Start Your Coffee Journey Today
          </h2>
          <p className="text-cream/80 text-base sm:text-lg mb-10 max-w-xl mx-auto font-light">
            "Visit Brew Haven Café and enjoy freshly brewed happiness in every cup."
          </p>
          <button
            onClick={() => scrollToId('reservation')}
            className="bg-gold hover:bg-gold/95 text-darkBrown font-bold tracking-wide px-8 py-4 rounded-full transition shadow-xl shadow-gold/20 transform hover:-translate-y-0.5 cursor-pointer uppercase"
          >
            Visit Us Today
          </button>
        </div>
      </section>

      {/* Elegant Footer */}
      <footer className="bg-[#110605] border-t border-white/5 pt-16 pb-8 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
            {/* Col 1: Brand */}
            <div>
              <button
                onClick={() => scrollToId('home')}
                className="flex items-center gap-2 font-serif text-2xl font-bold tracking-tight text-white mb-6"
              >
                <span>☕</span> Brew Haven
              </button>
              <p className="text-white/60 text-sm leading-relaxed mb-6 font-light">
                Creating exceptional sensory experiences using sustainable bean farms and artisanal roasting practices since 2016.
              </p>
            </div>

            {/* Col 2: Quick Links */}
            <div>
              <h4 class="font-serif font-bold text-lg text-white mb-6">Quick Links</h4>
              <ul className="space-y-3 text-sm text-white/70 font-light">
                {['home', 'about', 'why-choose', 'gallery', 'testimonials'].map((section) => (
                  <li key={section}>
                    <button
                      onClick={() => scrollToId(section)}
                      className="hover:text-gold transition duration-300 cursor-pointer capitalize"
                    >
                      {section.replace('-', ' ')}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Col 3: Menu Links */}
            <div>
              <h4 className="font-serif font-bold text-lg text-white mb-6">Our Menus</h4>
              <ul className="space-y-3 text-sm text-white/70 font-light">
                <li>
                  <button onClick={() => { setMenuFilter('coffee'); scrollToId('menu'); }} className="hover:text-gold transition cursor-pointer">
                    Artisanal Espresso
                  </button>
                </li>
                <li>
                  <button onClick={() => { setMenuFilter('cold'); scrollToId('menu'); }} className="hover:text-gold transition cursor-pointer">
                    Cold Steeped Brews
                  </button>
                </li>
                <li>
                  <button onClick={() => { setMenuFilter('desserts'); scrollToId('menu'); }} className="hover:text-gold transition cursor-pointer">
                    Handmade Cakes
                  </button>
                </li>
                <li>
                  <button onClick={() => scrollToId('reservation')} className="hover:text-gold transition cursor-pointer">
                    VIP Table Reserves
                  </button>
                </li>
              </ul>
            </div>

            {/* Col 4: Newsletter */}
            <div>
              <h4 className="font-serif font-bold text-lg text-white mb-6">Newsletter</h4>
              <p className="text-white/60 text-sm leading-relaxed mb-4 font-light">
                Join our newsletter list to access secret tasting events and fresh seasonal bean vouchers.
              </p>
              <form onSubmit={handleNewsletterSubmit} className="flex flex-col gap-2.5">
                <input
                  type="email"
                  required
                  value={newsEmail}
                  onChange={(e) => setNewsEmail(e.target.value)}
                  placeholder="Your Email Address"
                  className="bg-[#1C0D0B] border border-white/10 rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:border-gold transition w-full"
                />
                <button
                  type="submit"
                  className="bg-gold hover:bg-gold/95 text-darkBrown font-bold text-xs uppercase tracking-wider py-3 rounded-lg transition w-full cursor-pointer"
                >
                  Subscribe Now
                </button>
              </form>
              {newsSuccess && (
                <p className="text-gold text-xs mt-2.5 animate-pulse flex items-center gap-1.5 font-medium">
                  <Check className="w-3.5 h-3.5" /> Subscribed successfully! Thank you.
                </p>
              )}
            </div>
          </div>

          {/* Bottom attribution */}
          <div className="border-t border-white/5 pt-8 text-center text-white/40 text-xs sm:text-sm flex flex-col sm:flex-row justify-between items-center gap-4">
            <p>© 2026 Brew Haven Café. All Rights Reserved.</p>
            <p className="font-light">Designed for CodSoft Web Development Internship — Level 1 Task 2</p>
          </div>
        </div>
      </footer>

      {/* Interactive Floating CodSoft Internship Export Panel (Drawer) */}
      <div className="fixed bottom-6 left-6 z-40">
        <motion.div
          layout
          className="bg-[#251614] border border-gold/30 rounded-2xl shadow-2xl shadow-black/80 p-3 flex items-center gap-3 overflow-hidden"
        >
          <button
            onClick={() => setDevToolOpen(!devToolOpen)}
            className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gold hover:text-white transition cursor-pointer px-2"
          >
            <Code className="w-5 h-5 text-gold" />
            <span>Internship Source Files</span>
          </button>
        </motion.div>

        <AnimatePresence>
          {devToolOpen && (
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.95 }}
              className="fixed inset-4 sm:inset-auto sm:bottom-24 sm:left-6 sm:w-[600px] bg-[#110605] border border-gold/30 rounded-3xl shadow-2xl shadow-black/90 flex flex-col overflow-hidden z-50 h-[80vh] sm:h-[550px]"
            >
              {/* Header */}
              <div className="p-4 bg-[#251614] border-b border-white/5 flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <FileCode className="w-5 h-5 text-gold" />
                  <div>
                    <h3 className="font-serif font-bold text-white text-sm leading-tight">CodSoft Submission Files</h3>
                    <p className="text-[10px] text-white/50">Level 1 Task 2: Responsive Landing Page (HTML, CSS, JS)</p>
                  </div>
                </div>
                <button
                  onClick={() => setDevToolOpen(false)}
                  className="p-1.5 hover:bg-white/5 text-white/70 hover:text-white rounded-lg transition"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Tabs */}
              <div className="flex bg-[#251614]/50 border-b border-white/5 text-xs">
                {[
                  { id: 'html', label: 'index.html', code: VANILLA_HTML },
                  { id: 'css', label: 'style.css', code: VANILLA_CSS },
                  { id: 'js', label: 'script.js', code: VANILLA_JS },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => {
                      setActiveCodeTab(tab.id as any);
                    }}
                    className={`flex-1 py-3 text-center border-b-2 font-mono transition ${
                      activeCodeTab === tab.id
                        ? 'border-gold text-gold font-bold bg-[#110605]/50'
                        : 'border-transparent text-white/50 hover:text-white/80'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* Code display container */}
              <div className="flex-1 p-4 overflow-auto font-mono text-xs text-left bg-black/60 relative">
                {/* Copy Overlay Button */}
                <button
                  onClick={() =>
                    copyCodeToClipboard(
                      activeCodeTab === 'html'
                        ? VANILLA_HTML
                        : activeCodeTab === 'css'
                        ? VANILLA_CSS
                        : VANILLA_JS
                    )
                  }
                  className="absolute top-4 right-4 bg-gold hover:bg-gold/90 text-darkBrown font-bold text-[10px] uppercase tracking-wider px-3.5 py-1.5 rounded-lg flex items-center gap-1.5 transition shadow-lg cursor-pointer"
                >
                  {copiedText ? (
                    <>
                      <Check className="w-3.5 h-3.5" /> Copied!
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" /> Copy Code
                    </>
                  )}
                </button>

                <pre className="text-white/70 overflow-x-auto select-all selection:bg-gold/30 pt-8">
                  {activeCodeTab === 'html'
                    ? VANILLA_HTML
                    : activeCodeTab === 'css'
                    ? VANILLA_CSS
                    : VANILLA_JS}
                </pre>
              </div>

              {/* Footer info */}
              <div className="p-3.5 bg-[#251614] border-t border-white/5 text-center text-[10px] text-white/50 flex justify-between items-center gap-4">
                <span>📂 Files are pre-built inside <code>/public/codsoft/</code></span>
                <span className="text-gold font-semibold">Ready to upload!</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Cart Tray Sheet Overlay */}
      <AnimatePresence>
        {cartOpen && (
          <div className="fixed inset-0 z-50 overflow-hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              exit={{ opacity: 0 }}
              onClick={() => setCartOpen(false)}
              className="absolute inset-0 bg-black/70 backdrop-blur-xs cursor-pointer"
            />

            <div className="absolute inset-y-0 right-0 max-w-full flex">
              <motion.div
                initial={{ x: '100%' }}
                animate={{ x: 0 }}
                exit={{ x: '100%' }}
                transition={{ type: 'spring', damping: 25, stiffness: 220 }}
                className="w-screen max-w-md bg-[#1C0D0B] border-l border-white/10 flex flex-col justify-between shadow-2xl relative"
              >
                {/* Cart Header */}
                <div className="p-6 bg-[#251614] border-b border-white/5 flex justify-between items-center">
                  <div className="flex items-center gap-2">
                    <ShoppingBag className="w-5 h-5 text-gold" />
                    <h3 className="font-serif font-bold text-lg text-white">Your Tasting Tray</h3>
                  </div>
                  <button
                    onClick={() => setCartOpen(false)}
                    className="p-1.5 hover:bg-white/5 text-white/70 hover:text-white rounded-lg transition"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Cart Body */}
                <div className="flex-grow overflow-y-auto p-6 space-y-4">
                  <AnimatePresence mode="popLayout">
                    {checkoutSuccess ? (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="text-center py-12"
                      >
                        <span className="text-6xl block mb-4">🎉</span>
                        <h4 className="font-serif text-2xl text-gold font-bold mb-2">Order Confirmed!</h4>
                        <p className="text-white/70 text-xs sm:text-sm leading-relaxed max-w-xs mx-auto">
                          Our master baristas are now grinding single-origin beans. Prepare to receive handcrafted perfection!
                        </p>
                      </motion.div>
                    ) : cart.length === 0 ? (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="text-center py-12 text-white/50 flex flex-col items-center justify-center h-full gap-4"
                      >
                        <Coffee className="w-12 h-12 stroke-[1.2] text-white/20" />
                        <div>
                          <p className="text-sm font-semibold">Your tray is completely empty.</p>
                          <p className="text-xs text-white/40 mt-1 leading-relaxed">
                            Click 'Add to Tray' on our elegant menu below to select handcrafted treats.
                          </p>
                        </div>
                      </motion.div>
                    ) : (
                      cart.map((item) => (
                        <motion.div
                          layout
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -10 }}
                          key={item.id}
                          className="bg-[#251614] border border-white/5 rounded-xl p-4 flex justify-between items-center"
                        >
                          <div>
                            <h4 className="font-serif font-bold text-white text-sm sm:text-base">{item.name}</h4>
                            <span className="text-gold text-xs font-mono font-bold mt-1 block">₹{item.price}</span>
                          </div>

                          <div className="flex items-center gap-3">
                            <button
                              onClick={() => updateQuantity(item.id, -1)}
                              className="p-1 rounded bg-[#1C0D0B] text-white/80 hover:text-gold border border-white/5 transition"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="font-mono text-sm font-semibold w-4 text-center">{item.quantity}</span>
                            <button
                              onClick={() => updateQuantity(item.id, 1)}
                              className="p-1 rounded bg-[#1C0D0B] text-white/80 hover:text-gold border border-white/5 transition"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>
                        </motion.div>
                      ))
                    )}
                  </AnimatePresence>
                </div>

                {/* Cart Footer */}
                {cart.length > 0 && !checkoutSuccess && (
                  <div className="p-6 bg-[#251614] border-t border-white/5 space-y-4">
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-white/60">Subtotal:</span>
                      <span className="font-serif font-bold text-lg text-gold">₹{cartTotal}</span>
                    </div>
                    <div className="flex justify-between items-center text-xs text-white/40 border-b border-white/5 pb-4">
                      <span>SGST + CGST (Included):</span>
                      <span>₹0.00</span>
                    </div>

                    <button
                      onClick={handleCheckout}
                      className="w-full bg-gold hover:bg-gold/95 text-darkBrown font-bold tracking-wider uppercase text-sm py-3.5 rounded-xl transition shadow-lg shadow-gold/10 cursor-pointer"
                    >
                      Confirm Order & Brew
                    </button>
                  </div>
                )}
              </motion.div>
            </div>
          </div>
        )}
      </AnimatePresence>

      {/* Back to Top Indicator */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className={`fixed bottom-6 right-6 z-30 w-12 h-12 bg-gold text-darkBrown rounded-full flex items-center justify-center shadow-2xl transition duration-300 transform cursor-pointer hover:bg-gold/90 hover:-translate-y-1 ${
          showBackToTop ? 'opacity-100 scale-100' : 'opacity-0 scale-70 pointer-events-none'
        }`}
        title="Back to Top"
      >
        <ArrowUp className="w-5 h-5 stroke-[2.5]" />
      </button>
    </div>
  );
}
