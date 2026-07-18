import React, { useState, useEffect, useRef } from 'react';
import { 
    Search, 
    MessageCircle, 
    X, 
    Award, 
    Globe, 
    Gift, 
    Truck, 
    MapPin, 
    Clock, 
    Phone, 
    Mail, 
    Navigation, 
    ChevronLeft, 
    ChevronRight, 
    Instagram, 
    Facebook,
    ShieldCheck,
    Sparkles,
    Leaf,
    CheckCircle2
} from 'lucide-react';
import './App.css';

// Product Database
const productDatabase = [
    {
        id: "dates",
        name: "Premium Arabian Dates",
        category: "dates",
        categoryLabel: "Premium Dates",
        shortDesc: "Authentic Medjool, Ajwa, and Safawi dates sourced directly from the finest groves of Saudi Arabia and Jordan.",
        description: "Sourced directly from the fertile soils of Medina, Saudi Arabia, and Jordan. Our collection features premium Ajwa dates (known for their dark color, soft texture, and healing properties), large Medjool dates (celebrated for their sweet, caramel-like taste), and Safawi dates. These are hand-selected, cleaned, and packed in optimal climate-controlled conditions to maintain their natural moisture, softness, and nutritional values.",
        highlights: [
            "100% Organic & Handpicked",
            "Rich in Essential Fiber & Potassium",
            "Natural Energy Boosters",
            "No Added Sugars or Preservatives"
        ],
        origin: "Saudi Arabia & Jordan",
        image: "/premium_dates.png",
        badge: "Best Seller"
    },
    {
        id: "nuts",
        name: "Exotic Mixed Nuts",
        category: "nuts",
        categoryLabel: "Exotic Nuts",
        shortDesc: "Gourmet mix of Jumbo Cashews, California Almonds, Turkish Pistachios, Chilean Walnuts, and Macadamia nuts.",
        description: "A wholesome mix of dry roasted nuts from around the world. Perfect crunch in every bite with premium jumbo Cashews, light-roasted California Almonds, shelled Turkish Pistachios, Chilean Walnut halves, and rich Macadamia nuts. Excellent source of proteins, minerals, and healthy fats, roasted to perfection in-house without any added artificial oils or heavy salts.",
        highlights: [
            "Lightly roasted to preserve natural oils",
            "Zero added preservatives or artificial salts",
            "High in heart-healthy Omega-3 fatty acids",
            "A-grade jumbo-sized selections"
        ],
        origin: "Global Imports",
        image: "/mixed_nuts.png",
        badge: "100% Organic"
    },
    {
        id: "chocolates",
        name: "Imported Gourmet Chocolates",
        category: "chocolates",
        categoryLabel: "Imported Chocolates",
        shortDesc: "Premium collection of European truffles, Swiss bars, Belgian dark chocolates, Lindt, Ferrero, and Toblerone.",
        description: "Indulge in our exquisite collection of premium imported chocolates. We source finest European truffles, Swiss milk and dark chocolate bars, and Belgian pralines. Featuring iconic brands like Lindt Excellence, Ferrero Rocher, Toblerone, Hershey's, and specialty artisanal dark chocolates. Perfect for chocolate connoisseurs and luxury gifts.",
        highlights: [
            "Premium Belgian & Swiss cocoa imports",
            "Exquisite gourmet gifting options",
            "Rich, authentic texture and flavor",
            "Available in assorted flavor platters"
        ],
        origin: "Switzerland & Belgium",
        image: "/imported_chocolates.png",
        badge: "Limited Stock"
    },
    {
        id: "boxes",
        name: "Luxury Chocolate & Nut Boxes",
        category: "boxes",
        categoryLabel: "Gift Boxes",
        shortDesc: "Elegantly packaged wooden gift boxes and festive platters featuring customized assortments of dates, nuts, and truffles.",
        description: "Elevate your corporate gifting and festive celebrations with our handcrafted luxury gift hampers. Choose from laser-cut wooden boxes, gold-rimmed trays, and elegant leather baskets, beautifully decorated and custom-packed with dry fruits, gourmet dates, and imported chocolates. We specialize in designing customized wedding invitations and corporate greetings.",
        highlights: [
            "Highly customizable assortments",
            "Premium wooden and velvet packaging",
            "Perfect for weddings, festivals, and corporate events",
            "Includes personalized greeting cards"
        ],
        origin: "Custom Curated",
        image: "/gift_boxes.png",
        badge: "Customizable"
    }
];

export default function App() {
    // States
    const [loading, setLoading] = useState(true);
    const [scrolled, setScrolled] = useState(false);
    const [menuActive, setMenuActive] = useState(false);
    const [searchOpen, setSearchOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedCategory, setSelectedCategory] = useState("all");
    const [activeProduct, setActiveProduct] = useState(null);
    const [currentSlide, setCurrentSlide] = useState(0);
    const [activeSection, setActiveSection] = useState("home");
    
    // Stats Counter States
    const [stats, setStats] = useState({
        customers: 0,
        varieties: 0,
        hampers: 0,
        years: 0
    });
    const statsTriggered = useRef(false);
    const carouselTimer = useRef(null);

    // Filter Products
    const filteredProducts = selectedCategory === "all" 
        ? productDatabase 
        : productDatabase.filter(p => p.category === selectedCategory);

    // Search Results
    const searchResults = searchQuery.trim() === "" 
        ? [] 
        : productDatabase.filter(p => 
            p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            p.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
            p.categoryLabel.toLowerCase().includes(searchQuery.toLowerCase())
        );

    // Effects
    useEffect(() => {
        // Preloader
        const timer = setTimeout(() => {
            setLoading(false);
        }, 800);
        return () => clearTimeout(timer);
    }, []);

    useEffect(() => {
        // Scroll listener for sticky header
        const handleScroll = () => {
            if (window.scrollY > 50) {
                setScrolled(true);
            } else {
                setScrolled(false);
            }
            
            // Track active section for navigation highlighting
            const sections = ["home", "products", "about", "gallery", "contact"];
            const scrollPosition = window.scrollY + 150;

            for (const section of sections) {
                const element = document.getElementById(section);
                if (element) {
                    const offsetTop = element.offsetTop;
                    const offsetHeight = element.offsetHeight;
                    if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
                        setActiveSection(section);
                        break;
                    }
                }
            }
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    // Gallery Carousel Loop
    useEffect(() => {
        startCarouselTimer();
        return () => stopCarouselTimer();
    }, [currentSlide]);

    const startCarouselTimer = () => {
        stopCarouselTimer();
        carouselTimer.current = setInterval(() => {
            setCurrentSlide(prev => (prev + 1) % 3);
        }, 5000);
    };

    const stopCarouselTimer = () => {
        if (carouselTimer.current) {
            clearInterval(carouselTimer.current);
        }
    };

    // Intersection Observer for Stats
    const statsRef = useRef(null);
    useEffect(() => {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !statsTriggered.current) {
                    statsTriggered.current = true;
                    animateStats();
                }
            });
        }, { threshold: 0.3 });

        if (statsRef.current) {
            observer.observe(statsRef.current);
        }
        return () => observer.disconnect();
    }, []);

    const animateStats = () => {
        const duration = 2000;
        const targets = {
            customers: 15000,
            varieties: 120,
            hampers: 5000,
            years: 8
        };

        const startTime = performance.now();

        const step = (currentTime) => {
            const elapsedTime = currentTime - startTime;
            const progress = Math.min(elapsedTime / duration, 1);
            
            // Easing function (easeOutQuad)
            const easeProgress = progress * (2 - progress);

            setStats({
                customers: Math.floor(easeProgress * targets.customers),
                varieties: Math.floor(easeProgress * targets.varieties),
                hampers: Math.floor(easeProgress * targets.hampers),
                years: Math.floor(easeProgress * targets.years)
            });

            if (progress < 1) {
                requestAnimationFrame(step);
            }
        };

        requestAnimationFrame(step);
    };

    // Touch Swipe for Carousel
    const touchStartX = useRef(0);
    const touchEndX = useRef(0);

    const handleTouchStart = (e) => {
        touchStartX.current = e.touches[0].clientX;
        stopCarouselTimer();
    };

    const handleTouchEnd = (e) => {
        touchEndX.current = e.changedTouches[0].clientX;
        const diff = touchStartX.current - touchEndX.current;
        const threshold = 50;

        if (diff > threshold) {
            // Swipe left -> Next
            setCurrentSlide(prev => (prev + 1) % 3);
        } else if (diff < -threshold) {
            // Swipe right -> Prev
            setCurrentSlide(prev => (prev - 1 + 3) % 3);
        }
        startCarouselTimer();
    };

    // Helper functions
    const getWhatsAppLink = (message) => {
        return `https://wa.me/919994998877?text=${encodeURIComponent(message)}`;
    };

    const handleSearchItemClick = (id) => {
        setSearchOpen(false);
        setSearchQuery("");
        const product = productDatabase.find(p => p.id === id);
        if (product) {
            setActiveProduct(product);
        }
    };

    return (
        <>
            {/* Preloader */}
            {loading && (
                <div id="preloader">
                    <div className="spinner"></div>
                    <div className="preloader-text">ROSE DATES & NUTS</div>
                </div>
            )}

            {/* Header Sticky Navigation */}
            <header className={`sticky-nav ${scrolled ? 'scrolled' : ''}`}>
                <div className="nav-container">
                    <a href="#home" className="logo">
                        <span className="logo-accent">Rose</span> Dates & Nuts
                    </a>
                    
                    <nav className={`nav-menu ${menuActive ? 'active' : ''}`} id="navMenu">
                        <a 
                            href="#home" 
                            className={`nav-link ${activeSection === 'home' ? 'active' : ''}`}
                            onClick={() => setMenuActive(false)}
                        >Home</a>
                        <a 
                            href="#products" 
                            className={`nav-link ${activeSection === 'products' ? 'active' : ''}`}
                            onClick={() => setMenuActive(false)}
                        >Products</a>
                        <a 
                            href="#about" 
                            className={`nav-link ${activeSection === 'about' ? 'active' : ''}`}
                            onClick={() => setMenuActive(false)}
                        >About</a>
                        <a 
                            href="#gallery" 
                            className={`nav-link ${activeSection === 'gallery' ? 'active' : ''}`}
                            onClick={() => setMenuActive(false)}
                        >Gallery</a>
                        <a 
                            href="#contact" 
                            className={`nav-link ${activeSection === 'contact' ? 'active' : ''}`}
                            onClick={() => setMenuActive(false)}
                        >Contact</a>
                        <a 
                            href="#contact" 
                            className="nav-cta"
                            onClick={() => setMenuActive(false)}
                        >Get Directions</a>
                    </nav>

                    <div className="nav-actions">
                        <button 
                            className="search-toggle-btn" 
                            onClick={() => setSearchOpen(true)}
                            aria-label="Search Products"
                        >
                            <Search size={20} />
                        </button>
                        <a 
                            href={getWhatsAppLink("Hello Rose Dates and Nuts! I would like to view your product catalog and place an order.")} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="whatsapp-nav-btn" 
                            aria-label="Order on WhatsApp"
                        >
                            <MessageCircle size={18} />
                            <span>Order Now</span>
                        </a>
                        <button 
                            className={`hamburger-btn ${menuActive ? 'active' : ''}`} 
                            id="hamburgerBtn" 
                            aria-label="Toggle Navigation" 
                            onClick={() => setMenuActive(!menuActive)}
                        >
                            <span className="bar"></span>
                            <span className="bar"></span>
                            <span className="bar"></span>
                        </button>
                    </div>
                </div>
            </header>

            {/* Search Overlay */}
            <div className={`search-overlay ${searchOpen ? 'active' : ''}`} id="searchOverlay">
                <div className="search-container">
                    <button 
                        className="search-close-btn" 
                        onClick={() => {
                            setSearchOpen(false);
                            setSearchQuery("");
                        }}
                        aria-label="Close Search"
                    >
                        <X size={24} />
                    </button>
                    <div className="search-input-wrapper">
                        <Search className="search-input-icon" size={24} />
                        <input 
                            type="text" 
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder="Search premium dates, almonds, chocolates, gift hampers..." 
                            autoFocus={searchOpen}
                        />
                    </div>
                    <div className="search-results" id="searchResults">
                        {searchResults.map((prod) => (
                            <div 
                                key={prod.id} 
                                className="search-result-item" 
                                onClick={() => handleSearchItemClick(prod.id)}
                            >
                                <div className="search-result-img">
                                    <img src={prod.image} alt={prod.name} />
                                </div>
                                <div className="search-result-info">
                                    <h4>{prod.name}</h4>
                                    <p>{prod.categoryLabel} • {prod.origin}</p>
                                </div>
                                <ChevronRight size={18} style={{ marginLeft: 'auto', color: 'var(--primary-color)' }} />
                            </div>
                        ))}
                        {searchQuery.trim() !== "" && searchResults.length === 0 && (
                            <div style={{ textAlign: 'center', padding: '40px 20px', color: 'var(--text-light)' }}>
                                <Search size={32} style={{ display: 'block', margin: '0 auto 12px', color: 'var(--primary-color)' }} />
                                <p>No products found matching "{searchQuery}"</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Hero Section */}
            <section 
                id="home" 
                className="hero-section" 
                style={{ 
                    backgroundImage: `linear-gradient(rgba(45, 45, 45, 0.65), rgba(45, 45, 45, 0.75)), url('/storefront_hero.png')`
                }}
            >
                <div className="hero-content">
                    <span className="hero-badge">Taste Luxury, Savor Wellness</span>
                    <h1 className="hero-title">Premium Dry Fruits & Imported Chocolates</h1>
                    <p className="hero-subtitle">Taste Excellence Since 2018</p>
                    <div className="hero-ctas">
                        <a 
                            href={getWhatsAppLink("Hello Rose Dates and Nuts! I'm visiting your website and would like to place an order.")} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="btn btn-whatsapp"
                        >
                            <MessageCircle size={18} /> Order Now via WhatsApp
                        </a>
                        <a href="#products" className="btn btn-secondary">
                            View Products
                        </a>
                    </div>
                </div>
                <div className="scroll-indicator">
                    <span className="mouse-icon">
                        <span className="mouse-wheel"></span>
                    </span>
                    <span className="scroll-text">Scroll Down</span>
                </div>
            </section>

            {/* Quick Info Bar */}
            <div className="quick-info-bar">
                <div className="quick-info-container">
                    <div className="info-item">
                        <div className="info-icon">
                            <Award size={22} />
                        </div>
                        <div className="info-text">
                            <h4>Premium Quality</h4>
                            <p>A-grade Handpicked Products</p>
                        </div>
                    </div>
                    <div className="info-item">
                        <div className="info-icon">
                            <Globe size={22} />
                        </div>
                        <div className="info-text">
                            <h4>Imported Selection</h4>
                            <p>Finest Global Brands</p>
                        </div>
                    </div>
                    <div className="info-item">
                        <div className="info-icon">
                            <Gift size={22} />
                        </div>
                        <div className="info-text">
                            <h4>Custom Gift Boxes</h4>
                            <p>Elegantly Personalized</p>
                        </div>
                    </div>
                    <div className="info-item">
                        <div className="info-icon">
                            <Truck size={22} />
                        </div>
                        <div className="info-text">
                            <h4>Fast Local Delivery</h4>
                            <p>Same-day in Coimbatore</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Featured Products Section */}
            <section id="products" className="products-section">
                <div className="section-container">
                    <div className="section-header">
                        <span className="section-tag">Our Curated Collection</span>
                        <h2>Taste Our Exquisite Offerings</h2>
                        <div className="divider"></div>
                        <p className="section-desc">Handpicked for health, richness, and pure indulgence. Explore our gourmet collection of dates, nuts, chocolates, and bespoke hampers.</p>
                    </div>

                    {/* Category Tabs */}
                    <div className="product-tabs">
                        <button 
                            className={`tab-btn ${selectedCategory === 'all' ? 'active' : ''}`}
                            onClick={() => setSelectedCategory("all")}
                        >All Items</button>
                        <button 
                            className={`tab-btn ${selectedCategory === 'dates' ? 'active' : ''}`}
                            onClick={() => setSelectedCategory("dates")}
                        >Premium Dates</button>
                        <button 
                            className={`tab-btn ${selectedCategory === 'nuts' ? 'active' : ''}`}
                            onClick={() => setSelectedCategory("nuts")}
                        >Exotic Nuts</button>
                        <button 
                            className={`tab-btn ${selectedCategory === 'chocolates' ? 'active' : ''}`}
                            onClick={() => setSelectedCategory("chocolates")}
                        >Imported Chocolates</button>
                        <button 
                            className={`tab-btn ${selectedCategory === 'boxes' ? 'active' : ''}`}
                            onClick={() => setSelectedCategory("boxes")}
                        >Gift Boxes</button>
                    </div>

                    {/* Product Grid */}
                    <div className="product-grid" id="productGrid">
                        {filteredProducts.map((product) => (
                            <div key={product.id} className="product-card" data-category={product.category}>
                                <div className="product-image-wrapper">
                                    <img src={product.image} alt={product.name} loading="lazy" />
                                    {product.badge && <span className="product-badge">{product.badge}</span>}
                                </div>
                                <div className="product-info">
                                    <h3>{product.name}</h3>
                                    <p className="product-short-desc">{product.shortDesc}</p>
                                    <div className="product-meta">
                                        <span className="product-origin">
                                            <MapPin size={14} /> {product.origin}
                                        </span>
                                    </div>
                                    <button 
                                        className="btn btn-card-details" 
                                        onClick={() => setActiveProduct(product)}
                                    >
                                        View Details
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Why Choose Us Section */}
            <section id="about" className="about-section" ref={statsRef}>
                <div className="section-container">
                    <div className="section-header">
                        <span className="section-tag">Our Promise</span>
                        <h2>Why Connoisseurs Choose Us</h2>
                        <div className="divider"></div>
                        <p className="section-desc">At Rose Dates And Nuts, we believe that healthy snacking should be a luxurious experience. Here is what makes us Coimbatore's preferred choice.</p>
                    </div>

                    {/* Stats Counters */}
                    <div className="stats-counter-wrapper">
                        <div className="stat-card">
                            <h3 className="stat-number">
                                {stats.customers.toLocaleString()}{stats.customers >= 15000 ? '+' : ''}
                            </h3>
                            <p className="stat-label">Happy Customers</p>
                        </div>
                        <div className="stat-card">
                            <h3 className="stat-number">
                                {stats.varieties.toLocaleString()}
                            </h3>
                            <p className="stat-label">Imported Varieties</p>
                        </div>
                        <div className="stat-card">
                            <h3 className="stat-number">
                                {stats.hampers.toLocaleString()}{stats.hampers >= 5000 ? '+' : ''}
                            </h3>
                            <p className="stat-label">Gift Hampers Delivered</p>
                        </div>
                        <div className="stat-card">
                            <h3 className="stat-number">
                                {stats.years.toLocaleString()}
                            </h3>
                            <p className="stat-label">Years of Excellence</p>
                        </div>
                    </div>

                    {/* Value Propositions */}
                    <div className="grid-3-col">
                        <div className="why-card">
                            <div className="why-icon-box">
                                <ShieldCheck size={26} />
                            </div>
                            <h3>100% Authentic Imported</h3>
                            <p>We source our products directly from global origins - premium Medjool dates from Jordan, authentic Swiss chocolates, and premium quality nuts from California.</p>
                        </div>

                        <div className="why-card">
                            <div className="why-icon-box">
                                <Sparkles size={26} />
                            </div>
                            <h3>Premium Quality Guarantee</h3>
                            <p>Every single item undergoes rigorous quality check and handpicking so that you receive only uniform sizes, rich textures, and defect-free items.</p>
                        </div>

                        <div className="why-card">
                            <div className="why-icon-box">
                                <Leaf size={26} />
                            </div>
                            <h3>Freshness Assured</h3>
                            <p>Our climate-controlled store and premium air-tight packaging guarantee that all dry fruits and nuts retain their natural crunch, oils, and nutritional values.</p>
                        </div>

                        <div className="why-card">
                            <div className="why-icon-box">
                                <Gift size={26} />
                            </div>
                            <h3>Custom Gift Boxes Available</h3>
                            <p>Choose from our exquisite collection of premium laser-cut wooden boxes, leather baskets, and metallic platters, and customize them for weddings, corporate gifting, or family celebrations.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Shop Gallery Section */}
            <section id="gallery" className="gallery-section">
                <div className="section-container">
                    <div className="section-header">
                        <span className="section-tag">A Glimpse of Elegance</span>
                        <h2>Explore Our Store</h2>
                        <div className="divider"></div>
                        <p className="section-desc">Take a visual tour of our premium boutique showroom in Ukkadam, Coimbatore. Experience the luxurious ambience designed for a wonderful shopping journey.</p>
                    </div>

                    {/* Auto-play Carousel */}
                    <div className="carousel-wrapper">
                        <div 
                            className="carousel" 
                            id="storeCarousel"
                            onTouchStart={handleTouchStart}
                            onTouchEnd={handleTouchEnd}
                            onMouseEnter={stopCarouselTimer}
                            onMouseLeave={startCarouselTimer}
                        >
                            <div 
                                className="carousel-inner" 
                                style={{ 
                                    transform: `translateX(-${currentSlide * 100}%)`,
                                    width: '300%'
                                }}
                            >
                                <div className="carousel-item">
                                    <img src="/storefront_hero.png" alt="Rose Dates And Nuts Storefront Ukkadam" />
                                    <div className="carousel-caption">
                                        <h3>Storefront Elegance</h3>
                                        <p>Conveniently located at Ukkadam Bypass, Sundakkamuthur Road.</p>
                                    </div>
                                </div>
                                <div className="carousel-item">
                                    <img src="/store_interior_one.png" alt="Premium Dry Fruits and Date Display Jars" />
                                    <div className="carousel-caption">
                                        <h3>Handpicked Luxury Selection</h3>
                                        <p>Exquisitely arranged rows of organic dry fruits and imported date varieties.</p>
                                    </div>
                                </div>
                                <div className="carousel-item">
                                    <img src="/store_interior_two.png" alt="Imported Chocolate Counter & Gift Boxes" />
                                    <div className="carousel-caption">
                                        <h3>Chocolate & Gifting Counter</h3>
                                        <p>Featuring premium imported chocolates and customizable wooden hampers.</p>
                                    </div>
                                </div>
                            </div>
                            
                            {/* Controls */}
                            <button 
                                className="carousel-control prev" 
                                onClick={() => setCurrentSlide(prev => (prev - 1 + 3) % 3)}
                                aria-label="Previous Slide"
                            >
                                <ChevronLeft size={24} />
                            </button>
                            <button 
                                className="carousel-control next" 
                                onClick={() => setCurrentSlide(prev => (prev + 1) % 3)}
                                aria-label="Next Slide"
                            >
                                <ChevronRight size={24} />
                            </button>

                            {/* Indicators */}
                            <div className="carousel-indicators">
                                {[0, 1, 2].map((idx) => (
                                    <span 
                                        key={idx}
                                        className={`indicator ${idx === currentSlide ? 'active' : ''}`} 
                                        onClick={() => setCurrentSlide(idx)}
                                    ></span>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Contact & Location Section */}
            <section id="contact" className="contact-section">
                <div className="section-container">
                    <div className="section-header">
                        <span className="section-tag">Locate Us</span>
                        <h2>We'd Love to Hear From You</h2>
                        <div className="divider"></div>
                        <p className="section-desc">Visit our boutique store for a sensory tasting experience, or reach out to us directly for home delivery, custom gift orders, and inquiries.</p>
                    </div>

                    <div className="contact-grid">
                        
                        {/* Contact Details */}
                        <div className="contact-details-box">
                            <div className="detail-card">
                                <div className="detail-icon">
                                    <MapPin size={20} />
                                </div>
                                <div className="detail-info">
                                    <h3>Store Address</h3>
                                    <p>20/3, 20/4, Sundakkamuthur Road,<br />Bypass Road, Ukkadam,<br />Coimbatore, Tamil Nadu 641001</p>
                                </div>
                            </div>

                            <div className="detail-card">
                                <div className="detail-icon">
                                    <Clock size={20} />
                                </div>
                                <div className="detail-info">
                                    <h3>Business Hours</h3>
                                    <p><strong>Everyday:</strong> 10:00 AM - 9:30 PM</p>
                                    <span className="status-badge open">Open · Closes 9:30 pm</span>
                                </div>
                            </div>

                            <div className="detail-card">
                                <div className="detail-icon">
                                    <Phone size={20} />
                                </div>
                                <div className="detail-info">
                                    <h3>Phone & WhatsApp</h3>
                                    <p><a href="tel:+919994998877">+91 99949 98877</a></p>
                                    <p><a href="tel:+914222300500">+91 (422) 230 0500</a></p>
                                </div>
                            </div>

                            <div className="detail-card">
                                <div className="detail-icon">
                                    <Mail size={20} />
                                </div>
                                <div className="detail-info">
                                    <h3>Email Support</h3>
                                    <p><a href="mailto:info@rosedatesandnuts.com">info@rosedatesandnuts.com</a></p>
                                </div>
                            </div>

                            <div className="quick-contact-actions">
                                <a 
                                    href={getWhatsAppLink("Hello Rose Dates and Nuts! I would like to place an order.")} 
                                    target="_blank" 
                                    rel="noopener noreferrer"
                                    className="btn btn-whatsapp"
                                >
                                    <MessageCircle size={18} /> Chat on WhatsApp
                                </a>
                                <a 
                                    href="https://maps.google.com/?q=Rose+Dates+And+Nuts+Ukkadam+Coimbatore" 
                                    target="_blank" 
                                    rel="noopener noreferrer"
                                    className="btn btn-directions"
                                >
                                    <Navigation size={18} /> Get Directions
                                </a>
                            </div>
                        </div>

                        {/* Embedded Map */}
                        <div className="map-container">
                            <iframe 
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3916.6346062779035!2d76.95350357504505!3d10.985655089176378!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba859ab95db4dcf%3A0x64cf4494eb751508!2sSundakkamuthur%20Bypass%20Rd%2C%20Ukkadam%2C%20Coimbatore%2C%20Tamil%20Nadu!5e0!3m2!1sen!2sin!4v1721200000000!5m2!1sen!2sin" 
                                width="100%" 
                                height="100%" 
                                style={{ border: 0 }} 
                                allowFullScreen="" 
                                loading="lazy" 
                                referrerPolicy="no-referrer-when-downgrade"
                                title="Rose Dates And Nuts Location Map"
                            ></iframe>
                        </div>

                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="site-footer">
                <div className="footer-container">
                    <div className="footer-info">
                        <h3>Rose Dates & Nuts</h3>
                        <p>Coimbatore's premium boutique destination for organic dry fruits, selected nuts, imported confectionery, and custom chocolate gift hampers.</p>
                        <div className="footer-socials">
                            <a href={getWhatsAppLink("Hello!")} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
                                <MessageCircle size={18} />
                            </a>
                            <a href="tel:+919994998877" aria-label="Phone">
                                <Phone size={18} />
                            </a>
                            <a href="#instagram" aria-label="Instagram">
                                <Instagram size={18} />
                            </a>
                            <a href="#facebook" aria-label="Facebook">
                                <Facebook size={18} />
                            </a>
                        </div>
                    </div>
                    
                    <div className="footer-links">
                        <h4>Quick Links</h4>
                        <ul>
                            <li><a href="#home">Home</a></li>
                            <li><a href="#products">Products</a></li>
                            <li><a href="#about">Why Choose Us</a></li>
                            <li><a href="#gallery">Store Gallery</a></li>
                            <li><a href="#contact">Contact & Location</a></li>
                        </ul>
                    </div>

                    <div className="footer-hours">
                        <h4>Store Hours</h4>
                        <ul>
                            <li><span>Monday - Sunday:</span> 10:00 AM - 9:30 PM</li>
                            <li><span>Store Status:</span> <span className="status-indicator-footer">Open Daily</span></li>
                            <li><span>Home Delivery:</span> Available from 11:00 AM</li>
                        </ul>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p>&copy; 2026 Rose Dates And Nuts. All rights reserved. Designed for Premium Taste. | Coimbatore, Tamil Nadu</p>
                    {/* Placeholder for future backend integration:
                        TODO: Integrate a headless CMS or Node.js server to fetch products, opening status, and receive real-time order inquiries from the customer.
                    */}
                </div>
            </footer>

            {/* Product Details Modal */}
            <div className={`modal ${activeProduct ? 'active' : ''}`} id="detailsModal">
                {activeProduct && (
                    <div className="modal-content">
                        <button 
                            className="modal-close-btn" 
                            onClick={() => setActiveProduct(null)} 
                            aria-label="Close details"
                        >
                            <X size={20} />
                        </button>
                        <div className="modal-body">
                            <div className="modal-detail-wrapper">
                                <div className="modal-detail-img">
                                    <img src={activeProduct.image} alt={activeProduct.name} />
                                </div>
                                <div className="modal-detail-info">
                                    <span className="modal-detail-category">{activeProduct.categoryLabel}</span>
                                    <h2>{activeProduct.name}</h2>
                                    <div className="product-origin" style={{ marginBottom: '16px' }}>
                                        <MapPin size={14} /> <span>Origin: {activeProduct.origin}</span>
                                    </div>
                                    <p className="modal-detail-desc">{activeProduct.description}</p>
                                    <h4 style={{ fontFamily: 'var(--font-body)', fontSize: '14px', fontWeight: '600', marginBottom: '12px', color: 'var(--secondary-color)' }}>
                                        Key Features:
                                    </h4>
                                    <ul className="modal-detail-highlights">
                                        {activeProduct.highlights.map((h, i) => (
                                            <li key={i}>
                                                <CheckCircle2 size={16} /> {h}
                                            </li>
                                        ))}
                                    </ul>
                                    <div className="modal-cta-box">
                                        <a 
                                            href={getWhatsAppLink(`Hi Rose Dates and Nuts, I am interested in ordering "${activeProduct.name}". Please provide pricing and availability details.`)} 
                                            target="_blank" 
                                            rel="noopener noreferrer"
                                            className="btn btn-whatsapp" 
                                            style={{ width: '100%' }}
                                        >
                                            <MessageCircle size={18} /> Inquiry / Order via WhatsApp
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>

            {/* Mobile Sticky WhatsApp Button */}
            <a 
                href={getWhatsAppLink("Hello Rose Dates and Nuts! I'm visiting your website and would like to order some products.")} 
                className="sticky-whatsapp-btn" 
                target="_blank" 
                rel="noopener noreferrer"
                aria-label="Order on WhatsApp"
            >
                <MessageCircle size={30} />
            </a>
        </>
    );
}
