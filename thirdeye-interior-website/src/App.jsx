import React, { useState, useEffect } from 'react';

export default function App() {
  // Page state
  const [activeCategory, setActiveCategory] = useState('All');
  const [lightboxImage, setLightboxImage] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    serviceType: 'Complete Home Interior Solutions',
    details: ''
  });

  // Load Google Fonts for premium serif and modern sans-serif typography
  useEffect(() => {
    const link = document.createElement('link');
    link.href = 'https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&family=Plus+Jakarta+Sans:wght@300;400;500;600;700&display=swap';
    link.rel = 'stylesheet';
    document.head.appendChild(link);
    return () => {
      document.head.removeChild(link);
    };
  }, []);

  // Services list
  const services = [
    {
      id: 'residential',
      title: 'Residential Interior Design',
      description: 'Custom bespoke homes tailored to your lifestyle. We craft elegant living spaces that maximize comfort, style, and flow.',
      image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 'kitchen',
      title: 'Modular Kitchen Design',
      description: 'State-of-the-art modular kitchens combining premium high-gloss/matte finishes, ergonomic storage, and heavy-duty smart fittings.',
      image: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 'bedroom',
      title: 'Bedroom Interiors',
      description: 'Your private sanctuary. Elegant false ceilings, customized headboards, smart ambient lighting, and serene color schemes.',
      image: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 'living',
      title: 'Living Room Interiors',
      description: 'Creating the perfect first impression. Grand custom TV units, paneling, luxury seating layouts, and timeless focal points.',
      image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 'office',
      title: 'Office Interior Design',
      description: 'High-performance commercial interiors designed to improve workflow, inspire creativity, and represent your brand identity.',
      image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 'ceiling',
      title: 'False Ceiling Design',
      description: 'Architectural gypsum designs, designer wooden coves, and customized lighting integrations that elevate your rooms height and depth.',
      image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 'wardrobe',
      title: 'Wardrobe Design',
      description: 'Premium floor-to-ceiling sliding systems, walk-in closets, and customized built-in storage with soft-close mechanisms.',
      image: 'https://images.unsplash.com/photo-1558882224-cca166733360?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 'complete',
      title: 'Complete Home Interior Solutions',
      description: 'A hassle-free end-to-end service from 2D/3D concept renders, material procurement, on-site supervision to final handover.',
      image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=800&q=80'
    }
  ];

  // Portfolio items (labelled as Design Inspiration)
  const portfolioItems = [
    {
      id: 1,
      category: 'Living Rooms',
      title: 'Opulent Beige Living Space',
      image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=80'
    },
    {
      id: 2,
      category: 'Modular Kitchens',
      title: 'Contemporary Minimalist Kitchen',
      image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80'
    },
    {
      id: 3,
      category: 'Bedrooms',
      title: 'Modern Oak & Velvet Bedroom',
      image: 'https://images.unsplash.com/photo-1617806118233-18e1db207faf?auto=format&fit=crop&w=1000&q=80'
    },
    {
      id: 4,
      category: 'Luxury Interiors',
      title: 'Symmetrical Architectural Foyer',
      image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=80'
    },
    {
      id: 5,
      category: 'Office Interiors',
      title: 'Organic Texture Executive Office',
      image: 'https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1000&q=80'
    },
    {
      id: 6,
      category: 'Commercial Spaces',
      title: 'Refined Madurai Commercial Showroom',
      image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1000&q=80'
    }
  ];

  const filteredPortfolio = activeCategory === 'All'
    ? portfolioItems
    : portfolioItems.filter(item => item.category === activeCategory);

  const handleFormChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    setFormSubmitted(true);

    // Build functional WhatsApp message text
    const text = `Hello THIRDEYE INTERIOR, I would like to get an enquiry.
*Name:* ${formData.fullName}
*Phone:* ${formData.phone}
*Email:* ${formData.email}
*Service Selected:* ${formData.serviceType}
*Project Details:* ${formData.details}`;

    const encodedText = encodeURIComponent(text);
    // WhatsApp number with country code
    const whatsappUrl = `https://wa.me/919500356333?text=${encodedText}`;

    // Open in a new tab
    setTimeout(() => {
      window.open(whatsappUrl, '_blank');
      setFormSubmitted(false);
    }, 1200);
  };

  const handleExploreClick = (e, targetId) => {
    e.preventDefault();
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setMobileMenuOpen(false);
  };

  return (
    <div className="bg-[#F5F1E9] text-[#222222] font-['Plus_Jakarta_Sans',sans-serif] selection:bg-[#B49A69] selection:text-white min-h-screen relative overflow-x-hidden">
      
      {/* Premium Navigation Header */}
      <header className="sticky top-0 z-50 bg-[#F5F1E9]/95 backdrop-blur-md border-b border-[#D8C9B5]/40 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex flex-col">
            <a href="#" className="flex items-center space-x-2">
              <span className="font-['Playfair_Display',serif] text-xl md:text-2xl font-bold tracking-[0.15em] text-[#222222]">
                THIRDEYE <span className="text-[#B49A69]">INTERIOR</span>
              </span>
            </a>
            <span className="text-[9px] uppercase tracking-[0.3em] text-[#B49A69] font-semibold mt-0.5">MADURAI'S PREMIER DESIGN STUDIO</span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8 text-sm font-medium tracking-wider uppercase">
            <a href="#" onClick={(e) => handleExploreClick(e, 'home')} className="hover:text-[#B49A69] transition-colors">Home</a>
            <a href="#about" onClick={(e) => handleExploreClick(e, 'about')} className="hover:text-[#B49A69] transition-colors">About</a>
            <a href="#services" onClick={(e) => handleExploreClick(e, 'services')} className="hover:text-[#B49A69] transition-colors">Services</a>
            <a href="#portfolio" onClick={(e) => handleExploreClick(e, 'portfolio')} className="hover:text-[#B49A69] transition-colors">Portfolio</a>
            <a href="#testimonials" onClick={(e) => handleExploreClick(e, 'testimonials')} className="hover:text-[#B49A69] transition-colors">Review</a>
            <a href="#contact" onClick={(e) => handleExploreClick(e, 'contact')} className="hover:text-[#B49A69] transition-colors">Contact</a>
          </nav>

          {/* Action CTA Desktop */}
          <div className="hidden md:flex items-center space-x-4">
            <a
              href="tel:+919500356333"
              className="flex items-center space-x-2 text-sm font-semibold text-[#222222] hover:text-[#B49A69] transition-colors mr-2"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M6.62 10.79a15.15 15.15 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.11-.27 11.36 11.36 0 0 0 3.58 1.24 1 1 0 0 1 .8 1V21a1 1 0 0 1-1 1A19 19 0 0 1 3 3a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 .8 11.36 11.36 0 0 0 1.24 3.58 1 1 0 0 1-.27 1.11z" />
              </svg>
              <span>+91 95003 56333</span>
            </a>
            <a
              href="#contact"
              onClick={(e) => handleExploreClick(e, 'contact')}
              className="bg-[#222222] text-[#F5F1E9] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.15em] hover:bg-[#B49A69] hover:text-white transition-all duration-300 shadow-lg"
            >
              Consult Free
            </a>
          </div>

          {/* Hamburger Menu Icon */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden flex items-center justify-center p-2 text-[#222222] hover:text-[#B49A69]"
          >
            {mobileMenuOpen ? (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-[#F5F1E9] border-t border-[#D8C9B5]/40 px-6 py-6 space-y-4 shadow-xl">
            <nav className="flex flex-col space-y-4 text-sm font-semibold tracking-wider uppercase">
              <a href="#" onClick={(e) => handleExploreClick(e, 'home')} className="block py-2 text-[#222222] hover:text-[#B49A69]">Home</a>
              <a href="#about" onClick={(e) => handleExploreClick(e, 'about')} className="block py-2 text-[#222222] hover:text-[#B49A69]">About</a>
              <a href="#services" onClick={(e) => handleExploreClick(e, 'services')} className="block py-2 text-[#222222] hover:text-[#B49A69]">Services</a>
              <a href="#portfolio" onClick={(e) => handleExploreClick(e, 'portfolio')} className="block py-2 text-[#222222] hover:text-[#B49A69]">Portfolio</a>
              <a href="#testimonials" onClick={(e) => handleExploreClick(e, 'testimonials')} className="block py-2 text-[#222222] hover:text-[#B49A69]">Review</a>
              <a href="#contact" onClick={(e) => handleExploreClick(e, 'contact')} className="block py-2 text-[#222222] hover:text-[#B49A69]">Contact Us</a>
            </nav>
            <div className="pt-4 border-t border-[#D8C9B5]/60 flex flex-col space-y-4">
              <a
                href="tel:+919500356333"
                className="flex items-center justify-center space-x-3 text-sm font-bold text-[#222222]"
              >
                <svg className="w-5 h-5 text-[#B49A69]" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M6.62 10.79a15.15 15.15 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.11-.27 11.36 11.36 0 0 0 3.58 1.24 1 1 0 0 1 .8 1V21a1 1 0 0 1-1 1A19 19 0 0 1 3 3a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 .8 11.36 11.36 0 0 0 1.24 3.58 1 1 0 0 1-.27 1.11z" />
                </svg>
                <span>+91 95003 56333</span>
              </a>
              <a
                href="#contact"
                onClick={(e) => handleExploreClick(e, 'contact')}
                className="bg-[#222222] text-white text-center py-3 text-xs font-semibold uppercase tracking-[0.2em] hover:bg-[#B49A69] transition-colors shadow-md"
              >
                Get Free Consultation
              </a>
            </div>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section id="home" className="relative min-h-[90vh] flex items-center justify-center bg-[#222222] text-[#F5F1E9] overflow-hidden">
        {/* Background Premium Image Overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1920&q=80"
            alt="Luxury Interior Living Room Designer Madurai"
            className="w-full h-full object-cover opacity-35 transform scale-105 transition-transform duration-10000"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#222222] via-[#222222]/60 to-transparent" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center py-20 flex flex-col items-center">
          <span className="text-xs uppercase tracking-[0.4em] text-[#B49A69] font-bold mb-4 bg-white/5 py-1 px-4 rounded-full backdrop-blur-sm">
            ELEGANT INTERIORS IN MADURAI
          </span>
          <h1 className="font-['Playfair_Display',serif] text-4xl sm:text-5xl md:text-7xl font-semibold leading-[1.1] mb-6 max-w-4xl tracking-tight">
            Spaces That Inspire.<br />
            <span className="italic text-[#D8C9B5]">Designs That Define.</span>
          </h1>
          <p className="text-sm sm:text-lg text-slate-300 font-light max-w-2xl leading-relaxed mb-10 tracking-wide">
            Transforming everyday residential and commercial spaces into extraordinary, luxury experiences through thoughtful modern interior layout optimization.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto">
            <a
              href="#portfolio"
              onClick={(e) => handleExploreClick(e, 'portfolio')}
              className="w-full sm:w-auto bg-[#B49A69] text-white px-8 py-4 text-xs font-semibold uppercase tracking-[0.2em] hover:bg-[#F5F1E9] hover:text-[#222222] transition-all duration-300 shadow-xl"
            >
              Explore Our Projects
            </a>
            <a
              href="#contact"
              onClick={(e) => handleExploreClick(e, 'contact')}
              className="w-full sm:w-auto border border-white/30 text-white px-8 py-4 text-xs font-semibold uppercase tracking-[0.2em] hover:bg-white hover:text-[#222222] transition-all duration-300 backdrop-blur-sm"
            >
              Get a Free Consultation
            </a>
          </div>

          {/* Quick Metrics */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-8 mt-20 pt-10 border-t border-white/10 w-full max-w-4xl">
            <div className="text-center">
              <h3 className="font-['Playfair_Display',serif] text-3xl font-bold text-[#B49A69]">5.0 ★</h3>
              <p className="text-[11px] uppercase tracking-wider text-slate-400 mt-1">Google Rating</p>
            </div>
            <div className="text-center">
              <h3 className="font-['Playfair_Display',serif] text-3xl font-bold text-[#B49A69]">100%</h3>
              <p className="text-[11px] uppercase tracking-wider text-slate-400 mt-1">Bespoke Layouts</p>
            </div>
            <div className="text-center col-span-2 md:col-span-1">
              <h3 className="font-['Playfair_Display',serif] text-3xl font-bold text-[#B49A69]">Madurai</h3>
              <p className="text-[11px] uppercase tracking-wider text-slate-400 mt-1">Tamil Nadu Studio</p>
            </div>
          </div>
        </div>

        {/* Floating Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce flex flex-col items-center opacity-70">
          <span className="text-[10px] tracking-widest text-[#D8C9B5] uppercase mb-1">Scroll Down</span>
          <svg className="w-5 h-5 text-[#B49A69]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Text Detail */}
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-2">
              <span className="text-xs uppercase tracking-[0.3em] font-semibold text-[#B49A69]">About THIRDEYE INTERIOR</span>
              <h2 className="font-['Playfair_Display',serif] text-3xl sm:text-5xl font-semibold text-[#222222] leading-tight">
                Designing Spaces.<br />Creating Experiences.
              </h2>
            </div>

            <p className="text-base text-slate-700 leading-relaxed font-light">
              At <strong className="font-semibold text-[#222222]">THIRDEYE INTERIOR</strong>, based in Madurai, Tamil Nadu, we create homes and commercial settings that tell a unique story. From initial custom design consulting to smart execution, our professional approach maximizes physical space, optimizes flow, and integrates highly detailed, modern aesthetic schemes.
            </p>

            <p className="text-base text-slate-700 leading-relaxed font-light">
              We focus heavily on materials that endure and styles that command respect. Rather than pursuing fleeting trends, we prioritize long-standing luxury, fine materials, modular high-tech ergonomics, and meticulous project handovers.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
              <div className="flex items-start space-x-3">
                <div className="p-2 bg-[#B49A69]/10 text-[#B49A69] rounded-lg mt-1">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-semibold text-base text-[#222222]">Creative Design Approach</h4>
                  <p className="text-sm text-slate-600 font-light">Custom designs focused entirely on the client's creative imagination.</p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <div className="p-2 bg-[#B49A69]/10 text-[#B49A69] rounded-lg mt-1">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-semibold text-base text-[#222222]">Space Optimization</h4>
                  <p className="text-sm text-slate-600 font-light">Engineered to bring utility, storage, and visual lightness to every nook.</p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <div className="p-2 bg-[#B49A69]/10 text-[#B49A69] rounded-lg mt-1">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-semibold text-base text-[#222222]">Attention to Detail</h4>
                  <p className="text-sm text-slate-600 font-light">From sleek switchboard panels to custom wall accents and baseboards.</p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <div className="p-2 bg-[#B49A69]/10 text-[#B49A69] rounded-lg mt-1">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-semibold text-base text-[#222222]">Client-focused Solutions</h4>
                  <p className="text-sm text-slate-600 font-light">Open communication, step-by-step progress, and transparent handoff.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Image Grid / Frame */}
          <div className="lg:col-span-5 relative">
            <div className="border border-[#D8C9B5] p-3 rounded-2xl">
              <img
                src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80"
                alt="Luxury design lounge inspiration"
                className="w-full h-[450px] object-cover rounded-xl"
              />
            </div>
            {/* Absolute Decorative Overlay */}
            <div className="absolute -bottom-6 -left-6 bg-[#222222] text-[#F5F1E9] p-6 rounded-lg max-w-[200px] border border-white/10 shadow-2xl hidden sm:block">
              <span className="block font-['Playfair_Display',serif] text-4xl font-semibold text-[#B49A69]">5.0</span>
              <p className="text-[10px] uppercase tracking-widest text-[#D8C9B5] mt-1 font-semibold">Perfect Google Score by verified local clients</p>
            </div>
          </div>

        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 bg-[#ECE6DA] border-t border-b border-[#D8C9B5]/40">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
            <span className="text-xs uppercase tracking-[0.3em] font-semibold text-[#B49A69]">OUR EXPERTISE</span>
            <h2 className="font-['Playfair_Display',serif] text-3xl sm:text-5xl font-semibold text-[#222222]">
              Interior Excellence Engineered
            </h2>
            <div className="w-20 h-0.5 bg-[#B49A69] mx-auto mt-4" />
            <p className="text-sm sm:text-base text-slate-600 font-light pt-2">
              From individual modular zones to complete design-to-delivery handovers, explore our specialized disciplines in Madurai.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, idx) => (
              <div
                key={idx}
                className="bg-[#F5F1E9] rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-[#D8C9B5]/30 group"
              >
                <div className="h-48 overflow-hidden relative">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#222222]/50 to-transparent" />
                  <span className="absolute bottom-4 left-4 text-xs font-semibold bg-[#B49A69] text-white py-1 px-3 uppercase tracking-wider">
                    0{idx + 1}
                  </span>
                </div>
                <div className="p-6 space-y-3">
                  <h3 className="font-['Playfair_Display',serif] text-lg font-bold text-[#222222] group-hover:text-[#B49A69] transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-sm text-slate-600 font-light leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Quick Consultation Ribbon */}
          <div className="mt-16 bg-[#222222] text-[#F5F1E9] p-8 md:p-12 rounded-3xl flex flex-col md:flex-row items-center justify-between shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 transform translate-x-12 -translate-y-12 opacity-10">
              <svg className="w-64 h-64" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z" />
              </svg>
            </div>
            <div className="relative z-10 space-y-2 mb-6 md:mb-0">
              <h3 className="font-['Playfair_Display',serif] text-2xl md:text-3xl font-semibold">Want to design custom interiors?</h3>
              <p className="text-xs md:text-sm text-slate-300 font-light">Get custom dimensions, site visits, and fully transparent raw material audits.</p>
            </div>
            <a
              href="#contact"
              onClick={(e) => handleExploreClick(e, 'contact')}
              className="relative z-10 w-full md:w-auto text-center bg-[#B49A69] text-white px-8 py-4 text-xs font-semibold uppercase tracking-[0.25em] hover:bg-white hover:text-[#222222] transition-colors shadow-lg shrink-0"
            >
              Consult On WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* Design Inspiration / Project Portfolio */}
      <section id="portfolio" className="py-24 px-6 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div className="space-y-3">
            <span className="text-xs uppercase tracking-[0.3em] font-semibold text-[#B49A69]">VISUAL PORTFOLIO</span>
            <h2 className="font-['Playfair_Display',serif] text-3xl sm:text-5xl font-semibold text-[#222222]">
              Design Inspiration
            </h2>
            <p className="text-sm text-slate-600 font-light max-w-xl">
              Curated architectural ideas and style guides demonstrating the modern layout trends we deliver. Actual local site photography available upon studio visit.
            </p>
          </div>

          {/* Filters */}
          <div className="flex flex-wrap gap-2 mt-6 md:mt-0 font-medium">
            {['All', 'Living Rooms', 'Modular Kitchens', 'Bedrooms', 'Luxury Interiors', 'Office Interiors', 'Commercial Spaces'].map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-2 text-xs uppercase tracking-wider border rounded-full transition-all duration-300 ${
                  activeCategory === category
                    ? 'bg-[#B49A69] text-white border-[#B49A69]'
                    : 'bg-transparent text-[#222222] border-[#D8C9B5] hover:border-[#222222]'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Portfolio Masonry Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPortfolio.map((item) => (
            <div
              key={item.id}
              onClick={() => setLightboxImage(item.image)}
              className="group cursor-pointer bg-[#ECE6DA] rounded-2xl overflow-hidden border border-[#D8C9B5]/40 shadow-sm relative"
            >
              <div className="h-80 overflow-hidden relative">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <span className="bg-[#F5F1E9] text-[#222222] py-2 px-5 text-xs uppercase tracking-[0.2em] font-semibold shadow-2xl">
                    View Inspiration
                  </span>
                </div>
              </div>
              <div className="p-5 flex justify-between items-center bg-[#F5F1E9]">
                <div>
                  <span className="text-[10px] text-[#B49A69] font-bold uppercase tracking-widest">{item.category}</span>
                  <h4 className="font-['Playfair_Display',serif] text-base font-semibold text-[#222222] mt-1">{item.title}</h4>
                </div>
                <div className="w-8 h-8 rounded-full border border-[#D8C9B5] flex items-center justify-center text-[#B49A69] group-hover:bg-[#B49A69] group-hover:text-white transition-colors duration-300">
                  →
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-[#222222] text-[#F5F1E9] relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Content Column */}
            <div className="lg:col-span-5 space-y-6">
              <span className="text-xs uppercase tracking-[0.4em] font-bold text-[#B49A69]">OUR BENCHMARKS</span>
              <h2 className="font-['Playfair_Display',serif] text-3xl sm:text-5xl font-semibold leading-tight">
                Why Discerning Families Choose Us
              </h2>
              <p className="text-sm text-slate-300 leading-relaxed font-light">
                We believe in delivering flawless aesthetics that integrate high-end comfort. Every cabinet sliding rail, hidden wall socket, or ceiling pendant light is meticulously selected for lifelong use.
              </p>
              <div className="pt-4">
                <a
                  href="#contact"
                  onClick={(e) => handleExploreClick(e, 'contact')}
                  className="inline-block bg-[#B49A69] text-white px-8 py-4 text-xs font-semibold uppercase tracking-[0.2em] hover:bg-[#F5F1E9] hover:text-[#222222] transition-colors"
                >
                  Schedule Site Survey
                </a>
              </div>
            </div>

            {/* Right Pillars List */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-8">
              
              <div className="p-8 bg-white/5 border border-white/10 rounded-2xl hover:border-[#B49A69] transition-all">
                <span className="text-2xl font-['Playfair_Display',serif] text-[#B49A69] block mb-3">01</span>
                <h4 className="font-bold text-lg mb-2">Thoughtful Space Planning</h4>
                <p className="text-xs text-slate-300 leading-relaxed font-light">
                  Customized layouts configured around sunlight vectors, heavy traffic patterns, and smart furniture positioning.
                </p>
              </div>

              <div className="p-8 bg-white/5 border border-white/10 rounded-2xl hover:border-[#B49A69] transition-all">
                <span className="text-2xl font-['Playfair_Display',serif] text-[#B49A69] block mb-3">02</span>
                <h4 className="font-bold text-lg mb-2">Modern & Elegant Designs</h4>
                <p className="text-xs text-slate-300 leading-relaxed font-light">
                  Striking harmony between minimalist contemporary palettes, warm metals, natural wood aesthetics, and subtle textured stone veneers.
                </p>
              </div>

              <div className="p-8 bg-white/5 border border-white/10 rounded-2xl hover:border-[#B49A69] transition-all">
                <span className="text-2xl font-['Playfair_Display',serif] text-[#B49A69] block mb-3">03</span>
                <h4 className="font-bold text-lg mb-2">Functional Interior Solutions</h4>
                <p className="text-xs text-slate-300 leading-relaxed font-light">
                  High-capacity pantry units, noise-dampening panels, built-in study desks, and tailored storage solutions for smart urban living.
                </p>
              </div>

              <div className="p-8 bg-white/5 border border-white/10 rounded-2xl hover:border-[#B49A69] transition-all">
                <span className="text-2xl font-['Playfair_Display',serif] text-[#B49A69] block mb-3">04</span>
                <h4 className="font-bold text-lg mb-2">Personalized Design Approach</h4>
                <p className="text-xs text-slate-300 leading-relaxed font-light">
                  Every house gets dedicated, personalized consultation and review checkpoints before execution starts to guarantee your happiness.
                </p>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* Testimonials - Ashok Kumar Google Review */}
      <section id="testimonials" className="py-24 bg-[#ECE6DA]">
        <div className="max-w-4xl mx-auto px-6 text-center space-y-8">
          <span className="text-xs uppercase tracking-[0.3em] font-semibold text-[#B49A69] block">CLIENT ENDORSEMENT</span>
          
          <div className="flex justify-center space-x-1 text-[#B49A69]">
            {[...Array(5)].map((_, i) => (
              <svg key={i} className="w-6 h-6 fill-current" viewBox="0 0 24 24">
                <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
              </svg>
            ))}
          </div>

          <blockquote className="font-['Playfair_Display',serif] text-2xl sm:text-4xl italic text-[#222222] font-light leading-relaxed">
            "Best interior designer in Madurai."
          </blockquote>

          <div className="space-y-1">
            <h5 className="font-bold text-base text-[#222222]">Ashok Kumar</h5>
            <p className="text-xs uppercase tracking-widest text-[#B49A69]">Verified Google Review • 5.0 / 5.0 Rating</p>
          </div>

          <p className="text-xs text-slate-500 max-w-lg mx-auto leading-relaxed pt-4 border-t border-[#D8C9B5]">
            This testimonial is proudly displayed directly from verified local client reviews left online for THIRDEYE INTERIOR on Google Maps business ratings.
          </p>
        </div>
      </section>

      {/* Contact Section / Enquiry Form & Map */}
      <section id="contact" className="py-24 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Block: Business details & Google maps */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-3">
              <span className="text-xs uppercase tracking-[0.3em] font-semibold text-[#B49A69] block">CONNECT WITH US</span>
              <h2 className="font-['Playfair_Display',serif] text-3xl sm:text-5xl font-semibold text-[#222222] tracking-tight">
                Let's Create Something Beautiful Together.
              </h2>
            </div>

            <p className="text-sm text-slate-600 leading-relaxed font-light">
              Visit our boutique consulting office or schedule a site inspection. Fill out the form, and we'll connect over call or WhatsApp immediately.
            </p>

            {/* Direct Contact info cards */}
            <div className="space-y-6 pt-4">
              <div className="flex items-start space-x-4">
                <div className="p-3 bg-[#B49A69]/10 rounded-xl text-[#B49A69] mt-1">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-semibold text-sm text-[#222222] uppercase tracking-wider">Studio Address</h4>
                  <p className="text-sm text-slate-600 font-light mt-1">
                    THIRDEYE INTERIOR<br />
                    2nd Floor, No. 43, N Masi Street,<br />
                    Simmakkal, Madurai Main,<br />
                    Madurai, Tamil Nadu – 625001.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="p-3 bg-[#B49A69]/10 rounded-xl text-[#B49A69] mt-1">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.94.725l.548 2.2a1 1 0 01-.321.988l-1.305.98a10.582 10.582 0 004.872 4.872l.98-1.305a1 1 0 01.988-.321l2.2.548a1 1 0 01.725.94V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-semibold text-sm text-[#222222] uppercase tracking-wider">Call Directly</h4>
                  <a href="tel:+919500356333" className="block text-base font-bold text-[#B49A69] hover:underline mt-1">
                    +91 95003 56333
                  </a>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="p-3 bg-emerald-50 text-emerald-600 rounded-xl mt-1">
                  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                    <path d="M12.012 2c-5.518 0-9.998 4.476-9.998 9.986 0 1.872.52 3.61 1.417 5.127l-1.42 5.186 5.33-1.4a9.9 9.9 0 004.67 1.176c5.52 0 10-4.478 10-9.987 0-5.51-4.48-9.986-10-9.986zM18.1 15.63c-.25.7-.1.14-.1.14l-1.28 1.1c-.56.5-.94.3-.94.3s-1.47-.38-3.08-1.55c-1.34-.97-2.13-2-2.38-2.45a.41.41 0 01.07-.49c.17-.18.36-.4.54-.62l.37-.45c.18-.23.14-.44-.01-.73l-1.04-2.14c-.26-.53-.47-.53-.73-.53h-.62c-.34 0-.8.14-1.14.54a3.8 3.8 0 00-1.14 2.82c0 1.63.85 3.12 1.15 3.53 1.03 1.42 2.7 3.6 5.56 4.7.75.29 1.48.5 2 .66.75.24 1.43.2 1.97.12.6-.09 1.83-.75 2.1-1.46.25-.7.25-1.31.17-1.44-.07-.11-.29-.2-.62-.35zm0 0" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-semibold text-sm text-[#222222] uppercase tracking-wider">WhatsApp</h4>
                  <a
                    href="https://wa.me/919500356333"
                    target="_blank"
                    rel="noreferrer"
                    className="block text-sm text-[#222222] hover:text-[#B49A69] mt-0.5"
                  >
                    Click to Open Chat Window
                  </a>
                </div>
              </div>
            </div>

            {/* Google Map Embedded */}
            <div className="w-full h-64 rounded-2xl overflow-hidden border border-[#D8C9B5]/60 shadow-inner">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3930.1235317079875!2d78.1215!3d9.9238!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b00c586bb2df6df%3A0x6b86df9d4b68db04!2sN%20Masi%20St%2C%20Madurai%20Main%2C%20Madurai%2C%20Tamil%20Nadu!5e0!3m2!1sen!2sin!4v1700000000000"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                title="THIRDEYE INTERIOR Madurai"
              ></iframe>
            </div>
          </div>

          {/* Right Column: Premium Form Card */}
          <div className="lg:col-span-7 bg-[#ECE6DA] p-8 sm:p-12 rounded-3xl border border-[#D8C9B5]/50 shadow-sm relative">
            <h3 className="font-['Playfair_Display',serif] text-2xl font-bold text-[#222222] mb-2">Enquire Now</h3>
            <p className="text-xs text-slate-600 mb-8">
              Receive a callback from our design specialists & get detailed cost estimation metrics.
            </p>

            <form onSubmit={handleFormSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs uppercase tracking-wider font-semibold text-[#222222] mb-2">Full Name</label>
                  <input
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleFormChange}
                    required
                    placeholder="Enter your name"
                    className="w-full p-4 text-sm bg-[#F5F1E9] border border-[#D8C9B5]/60 text-[#222222] placeholder-slate-400 focus:outline-none focus:border-[#B49A69]"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-wider font-semibold text-[#222222] mb-2">Phone Number</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleFormChange}
                    required
                    placeholder="e.g. +91 98765 43210"
                    className="w-full p-4 text-sm bg-[#F5F1E9] border border-[#D8C9B5]/60 text-[#222222] placeholder-slate-400 focus:outline-none focus:border-[#B49A69]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs uppercase tracking-wider font-semibold text-[#222222] mb-2">Email Address</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleFormChange}
                    required
                    placeholder="name@example.com"
                    className="w-full p-4 text-sm bg-[#F5F1E9] border border-[#D8C9B5]/60 text-[#222222] placeholder-slate-400 focus:outline-none focus:border-[#B49A69]"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-wider font-semibold text-[#222222] mb-2">Type of Interior Service</label>
                  <select
                    name="serviceType"
                    value={formData.serviceType}
                    onChange={handleFormChange}
                    className="w-full p-4 text-sm bg-[#F5F1E9] border border-[#D8C9B5]/60 text-[#222222] focus:outline-none focus:border-[#B49A69]"
                  >
                    <option>Complete Home Interior Solutions</option>
                    <option>Modular Kitchen Design</option>
                    <option>Living Room Makeover</option>
                    <option>Bedroom Wardrobes & Bed</option>
                    <option>Office Interior Layouts</option>
                    <option>False Ceiling & Custom Lights</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider font-semibold text-[#222222] mb-2">Project Details / Requirements</label>
                <textarea
                  name="details"
                  rows="4"
                  value={formData.details}
                  onChange={handleFormChange}
                  required
                  placeholder="Tell us about your apartment size, commercial site area or budget preferences..."
                  className="w-full p-4 text-sm bg-[#F5F1E9] border border-[#D8C9B5]/60 text-[#222222] placeholder-slate-400 focus:outline-none focus:border-[#B49A69] resize-none"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-[#222222] hover:bg-[#B49A69] text-white py-4 text-xs font-bold uppercase tracking-[0.25em] transition-colors duration-300 shadow-xl"
              >
                {formSubmitted ? 'Forwarding to WhatsApp...' : 'Submit & Connect on WhatsApp'}
              </button>

              <p className="text-[10px] text-slate-500 text-center">
                Your enquiry triggers a formatted WhatsApp chat request. Safe, instant, and private.
              </p>
            </form>
          </div>

        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#222222] text-[#F5F1E9] pt-16 pb-8 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 mb-12">
          
          {/* Brand Col */}
          <div className="lg:col-span-5 space-y-4">
            <h4 className="font-['Playfair_Display',serif] text-xl font-bold tracking-[0.2em] text-[#B49A69]">
              THIRDEYE INTERIOR
            </h4>
            <p className="text-xs text-slate-400 font-light max-w-sm leading-relaxed">
              Exquisite design ideas materialized through fine craftsmanship and heavy materials for families and luxury businesses across Madurai, Tamil Nadu.
            </p>
            <div className="flex space-x-3 pt-2">
              <a href="https://wa.me/919500356333" className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center hover:bg-[#B49A69] transition-colors text-[#F5F1E9]">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M12.012 2c-5.518 0-9.998 4.476-9.998 9.986 0 1.872.52 3.61 1.417 5.127l-1.42 5.186 5.33-1.4a9.9 9.9 0 004.67 1.176c5.52 0 10-4.478 10-9.987 0-5.51-4.48-9.986-10-9.986zM18.1 15.63c-.25.7-.1.14-.1.14l-1.28 1.1c-.56.5-.94.3-.94.3s-1.47-.38-3.08-1.55c-1.34-.97-2.13-2-2.38-2.45a.41.41 0 01.07-.49c.17-.18.36-.4.54-.62l.37-.45c.18-.23.14-.44-.01-.73l-1.04-2.14c-.26-.53-.47-.53-.73-.53h-.62c-.34 0-.8.14-1.14.54a3.8 3.8 0 00-1.14 2.82c0 1.63.85 3.12 1.15 3.53 1.03 1.42 2.7 3.6 5.56 4.7.75.29 1.48.5 2 .66.75.24 1.43.2 1.97.12.6-.09 1.83-.75 2.1-1.46.25-.7.25-1.31.17-1.44-.07-.11-.29-.2-.62-.35zm0 0" />
                </svg>
              </a>
              <span className="text-[10px] tracking-widest uppercase text-slate-500 self-center">Official Channels</span>
            </div>
          </div>

          {/* Nav quick links */}
          <div className="lg:col-span-3 space-y-4">
            <h5 className="font-semibold text-xs uppercase tracking-widest text-[#B49A69]">Studio Navigation</h5>
            <ul className="space-y-2 text-xs text-slate-400">
              <li><a href="#" onClick={(e) => handleExploreClick(e, 'home')} className="hover:text-white transition-colors">Home Studio</a></li>
              <li><a href="#about" onClick={(e) => handleExploreClick(e, 'about')} className="hover:text-white transition-colors">Our Ethos (About)</a></li>
              <li><a href="#services" onClick={(e) => handleExploreClick(e, 'services')} className="hover:text-white transition-colors">Design Packages</a></li>
              <li><a href="#portfolio" onClick={(e) => handleExploreClick(e, 'portfolio')} className="hover:text-white transition-colors">Portfolios</a></li>
              <li><a href="#testimonials" onClick={(e) => handleExploreClick(e, 'testimonials')} className="hover:text-white transition-colors">Google Reviews</a></li>
            </ul>
          </div>

          {/* Services Quicklinks */}
          <div className="lg:col-span-4 space-y-4">
            <h5 className="font-semibold text-xs uppercase tracking-widest text-[#B49A69]">Premium Services</h5>
            <ul className="space-y-2 text-xs text-slate-400">
              <li>Residential Room Space Planning</li>
              <li>Luxury High-Gloss Modular Kitchens</li>
              <li>Designer Gypsum False Ceiling Arrangements</li>
              <li>Acoustic & Modern Corporate Offices</li>
              <li>Walk-in Wardrobes & Custom Vanity Fittings</li>
            </ul>
          </div>

        </div>

        {/* Legal bar */}
        <div className="max-w-7xl mx-auto px-6 pt-8 border-t border-white/5 text-center md:text-left flex flex-col md:flex-row justify-between text-xs text-slate-500">
          <p>© {new Date().getFullYear()} THIRDEYE INTERIOR Madurai. All Rights Reserved.</p>
          <p className="mt-2 md:mt-0">Refined Luxury with Playfair Design Standards.</p>
        </div>
      </footer>

      {/* Lightbox Modal Component */}
      {lightboxImage && (
        <div
          className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex items-center justify-center p-4 cursor-zoom-out"
          onClick={() => setLightboxImage(null)}
        >
          <div className="relative max-w-4xl w-full max-h-[85vh] flex flex-col items-center">
            <button
              onClick={() => setLightboxImage(null)}
              className="absolute -top-12 right-0 text-white hover:text-[#B49A69] text-sm uppercase tracking-widest font-semibold p-2"
            >
              ✕ Close Preview
            </button>
            <img
              src={lightboxImage}
              alt="High-resolution architecture preview"
              className="max-w-full max-h-[75vh] object-contain border border-white/10 rounded-lg"
            />
            <span className="text-white/60 text-xs mt-4 tracking-widest uppercase">Click anywhere to close preview</span>
          </div>
        </div>
      )}

    </div>
  );
}
