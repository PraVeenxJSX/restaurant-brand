import React, { useState, useRef, useEffect } from 'react';
import { motion, useScroll, useTransform, AnimatePresence, useInView } from 'framer-motion';
import { Utensils, Wine, Coffee, ChefHat, ArrowRight, Clock, MapPin, Menu as MenuIcon, X, Instagram, Facebook } from 'lucide-react';
import './App.scss';

// --- ANIMATION VARIANTS ---
const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2, delayChildren: 0.3 }
  }
};

// A premium "Curtain Reveal" component for images
const RevealImage = ({ src, alt, className }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <div ref={ref} className={`reveal-image-container ${className}`}>
      <motion.img 
        src={src} alt={alt} 
        initial={{ scale: 1.1 }}
        animate={isInView ? { scale: 1 } : { scale: 1.1 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
      />
      <motion.div 
        className="reveal-mask"
        initial={{ scaleY: 1 }}
        animate={isInView ? { scaleY: 0 } : { scaleY: 1 }}
        transition={{ duration: 1, ease: [0.83, 0, 0.17, 1] }} // Custom bezier for luxurious feel
        style={{ originY: "bottom" }} // Reveal upwards
      />
    </div>
  );
};

// --- COMPONENTS ---

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (isOpen) document.body.style.overflow = 'hidden';
    else document.body.style.overflow = 'unset';
  }, [isOpen]);

  const navLinks = [
    { name: "The Menu", href: "#menu" },
    { name: "Our Story", href: "#story" },
    { name: "Gallery", href: "#gallery" },
  ];

  return (
    <nav className="navbar">
      <div className="container nav-inner">
        <div className="logo">AURUM<span className="outline">&</span>EMBER</div>
        <div className="nav-links desktop-only">
          {navLinks.map((link) => (<a key={link.name} href={link.href}>{link.name}</a>))}
          <button className="btn-gold">BOOK A TABLE</button>
        </div>
        <div className="mobile-toggle" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={30} color="#D4AF37" /> : <MenuIcon size={30} color="#f5f5dc" />}
        </div>
      </div>
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: "-100%" }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: "-100%" }}
            transition={{ type: "tween", ease: "easeInOut", duration: 0.6 }}
            className="mobile-menu"
          >
            <div className="mobile-links">
              {navLinks.map((link) => (<a key={link.name} href={link.href} onClick={() => setIsOpen(false)}>{link.name}</a>))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const yBg = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]); // Subtle parallax on video

  return (
    <div className="hero" ref={ref}>
      <motion.div style={{ y: yBg }} className="hero-bg">
        <div className="overlay"></div>
        {/* UPGRADE: Video Background for more life */}
        <video autoPlay loop muted playsInline poster="https://images.unsplash.com/photo-1544148103-0773bf10d330?q=80&w=2070&auto=format&fit=crop">
          <source src="https://cdn.coverr.co/videos/coverr-chef-preparing-a-gourmet-dish-2897/1080p.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
      </motion.div>

      <div className="hero-content container">
        <motion.div variants={staggerContainer} initial="hidden" animate="visible">
           <motion.h2 variants={fadeInUp} className="sub-head">A SYMPHONY OF TASTE</motion.h2>
           <h1 className="mega-head">
            <motion.div variants={fadeInUp} className="block">CULINARY</motion.div>
            <motion.div variants={fadeInUp} className="text-outline block">ALCHEMY</motion.div>
          </h1>
          <motion.div variants={fadeInUp} className="cta-group">
            <button className="btn-gold">EXPLORE MENU</button>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

const Marquee = () => (
  <div className="marquee-wrapper">
    <div className="marquee">
      <span>SAVOR • INDULGE • TASTE • AROMA • CRAFT • PASSION • FIRE • EARTH • </span>
      <span>SAVOR • INDULGE • TASTE • AROMA • CRAFT • PASSION • FIRE • EARTH • </span>
    </div>
  </div>
);

const MenuShowcase = () => {
  const [activeTab, setActiveTab] = useState(0);
  const categories = ["The Beginning", "The Main Event", "Sweet Finale"];
  
  const content = [
    { title: "Scallop Crudo", icon: <Utensils />, img: "https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?q=80&w=2070&auto=format&fit=crop", desc: "Hand-dived scallops, yuzu pearls, chili oil, coriander shoots." },
    { title: "Dry Aged Wagyu", icon: <Wine />, img: "https://images.unsplash.com/photo-1546833998-877b37c2e5c4?q=80&w=2070&auto=format&fit=crop", desc: "30-day aged A5 Wagyu ribeye, truffle potato dauphinoise, bone marrow jus." },
    { title: "Valrhona Sphere", icon: <Coffee />, img: "https://images.unsplash.com/photo-1599122609981-a73008d6f6d0?q=80&w=1974&auto=format&fit=crop", desc: "Dark chocolate dome, warm salted caramel pour, hazelnut praline." },
  ];

  return (
    <section id="menu" className="menu-section container">
      <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="section-header">
        <h2 className="section-title">SIGNATURE <span className="text-outline">CREATIONS</span></h2>
        <div className="tabs">
          {categories.map((cat, i) => (
            <button key={i} onClick={() => setActiveTab(i)} className={activeTab === i ? 'active' : ''}>{cat}</button>
          ))}
        </div>
      </motion.div>

      <div className="menu-display">
        <AnimatePresence mode='wait'>
          <motion.div 
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            className="display-content"
          >
            {/* UPGRADE: Use the RevealImage component here */}
            <RevealImage src={content[activeTab].img} alt={content[activeTab].title} className="display-image" />
            
            <div className="display-text">
              <div className="dish-icon">{content[activeTab].icon}</div>
              <h3>{content[activeTab].title}</h3>
              <div className="divider-gold"></div>
              <p>{content[activeTab].desc}</p>
              <button className="btn-link">VIEW FULL MENU <ArrowRight size={18} /></button>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};

const OurStory = () => {
  return (
    <section id="story" className="story-section">
      <div className="container story-grid">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={staggerContainer} className="story-content">
          <motion.h2 variants={fadeInUp} className="section-title">THE <span className="text-outline">MASTERS</span></motion.h2>
          <motion.p variants={fadeInUp} className="lead-text">"We don't just cook; we curate experiences. Every plate is a canvas, every ingredient a color."</motion.p>
          <motion.p variants={fadeInUp}>Led by Executive Chef Marco Rossi, our kitchen is a crucible of creativity. We source locally, respect tradition, and embrace innovation.</motion.p>
          <motion.div variants={fadeInUp} className="signatures">
            <div><ChefHat size={32} color="#D4AF37" /><h4>Marco Rossi</h4><span>Executive Chef</span></div>
          </motion.div>
        </motion.div>
        
         {/* UPGRADE: Use RevealImage here too */}
        <RevealImage src="https://images.unsplash.com/photo-1577219491135-ce391730fb2c?q=80&w=1977&auto=format&fit=crop" alt="Chef" className="story-image-wrapper" />
      </div>
    </section>
  );
};

// --- NEW SECTION: GALLERY ---
const GallerySection = () => {
    const images = [
        "https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?q=80&w=2070&auto=format&fit=crop", // Ambiance
        "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?q=80&w=2070&auto=format&fit=crop", // Cocktail
        "https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=1974&auto=format&fit=crop", // Interior detail
        "https://images.unsplash.com/photo-1582558275956-25337a228627?q=80&w=1935&auto=format&fit=crop", // Plating detail
        "https://images.unsplash.com/photo-1560624052-449f5ddf0c31?q=80&w=1935&auto=format&fit=crop", // Another dish
        "https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?q=80&w=1974&auto=format&fit=crop" // Lifestyle
    ];

    return (
        <section id="gallery" className="gallery-section container">
            <motion.h2 initial="hidden" whileInView="visible" viewport={{once:true}} variants={fadeInUp} className="section-title center">
                A VISUAL <span className="text-outline">JOURNEY</span>
            </motion.h2>
            
            <motion.div 
                className="gallery-grid"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
                variants={staggerContainer}
            >
                {images.map((src, i) => (
                    <motion.div key={i} variants={fadeInUp} className={`gallery-item item-${i}`}>
                        <img src={src} alt="Gallery" />
                        <div className="img-overlay"></div>
                    </motion.div>
                ))}
            </motion.div>
        </section>
    );
};


const Footer = () => (
  <footer>
    <div className="container footer-inner">
      <div className="col">
        <div className="logo">AURUM<span className="outline">&</span>EMBER</div>
      </div>
      <div className="col center-col">
        <div className="socials"><Instagram size={24} /><Facebook size={24} /></div>
      </div>
      <div className="col right">
        <p>© 2024 Aurum & Ember.</p>
      </div>
    </div>
  </footer>
);

function App() {
  return (
    <div className="app-wrapper">
      <div className="noise-overlay"></div>
      <Navbar />
      <Hero />
      <Marquee />
      <MenuShowcase />
      <OurStory />
      <GallerySection /> {/* NEW SECTION ADDED */}
      <Footer />
    </div>
  );
}

export default App;