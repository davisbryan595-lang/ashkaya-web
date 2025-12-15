import { useState, useEffect } from "react";
import { Phone, Mail, Facebook, X, Menu } from "lucide-react";
import logo from "@/assets/logo.png";

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      // Determine active section based on scroll position
      const sections = ["services", "pricing", "why-choose-us", "gallery", "reviews", "contact"];
      for (const sectionId of sections) {
        const element = document.getElementById(sectionId);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= window.innerHeight / 2) {
            setActiveSection(sectionId);
          }
        }
      }

      if (window.scrollY < window.innerHeight / 2) {
        setActiveSection("home");
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setMobileMenuOpen(false);
    }
  };

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 overflow-hidden`}>
      {/* Top Bar - Hidden on Scroll */}
      <div className={`border-b border-neon/20 transition-all duration-300 ${scrolled ? 'max-h-0 opacity-0' : 'max-h-20 opacity-100 bg-gradient-dark'}`}>
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between py-2 text-sm">
            {/* Left: Contact Info */}
            <div className="flex items-center gap-6">
              <a href="tel:+17868262435" className="flex items-center gap-2 text-background hover:text-neon transition-colors">
                <Phone className="w-4 h-4" />
                <span className="hidden sm:inline">(786) 826-2435</span>
              </a>
              <a href="mailto:info@ashkaya.com" className="flex items-center gap-2 text-background hover:text-neon transition-colors">
                <Mail className="w-4 h-4" />
                <span className="hidden sm:inline">info@ashkaya.com</span>
              </a>
            </div>

            {/* Right: Social Icons */}
            <div className="flex items-center gap-4">
              <a href="https://www.facebook.com/profile.php?id=61583967556018&mibextid=wwXIfr" target="_blank" rel="noopener noreferrer" className="text-background hover:text-neon transition-colors">
                <Facebook className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <div className={`transition-all duration-300 ${scrolled ? 'bg-primary/95 backdrop-blur-sm shadow-strong' : 'bg-gradient-dark'}`}>
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between py-4">
            {/* Logo */}
            <div className="flex-shrink-0">
              <img src={logo} alt="Ashkaya Junk Removal & More" className="h-12 md:h-16 w-auto cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} />
            </div>

            {/* Navigation Links */}
            <nav className="hidden md:flex items-center gap-8">
              <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className={`transition-colors font-bold ${activeSection === 'home' ? 'text-neon' : 'text-background hover:text-neon'}`}>
                Home
              </button>
              <button onClick={() => scrollToSection('services')} className={`transition-colors font-bold ${activeSection === 'services' ? 'text-neon' : 'text-background hover:text-neon'}`}>
                Services
              </button>
              <button onClick={() => scrollToSection('pricing')} className={`transition-colors font-bold ${activeSection === 'pricing' ? 'text-neon' : 'text-background hover:text-neon'}`}>
                Pricing
              </button>
              <button onClick={() => scrollToSection('why-choose-us')} className={`transition-colors font-bold ${activeSection === 'why-choose-us' ? 'text-neon' : 'text-background hover:text-neon'}`}>
                Why Choose Us
              </button>
              <button onClick={() => scrollToSection('gallery')} className={`transition-colors font-bold ${activeSection === 'gallery' ? 'text-neon' : 'text-background hover:text-neon'}`}>
                Gallery
              </button>
              <button onClick={() => scrollToSection('reviews')} className={`transition-colors font-bold ${activeSection === 'reviews' ? 'text-neon' : 'text-background hover:text-neon'}`}>
                Reviews
              </button>
              <button onClick={() => scrollToSection('contact')} className={`transition-colors font-bold ${activeSection === 'contact' ? 'text-neon' : 'text-background hover:text-neon'}`}>
                Contact
              </button>
            </nav>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden text-background hover:text-neon transition-colors"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Menu */}
          <nav className={`md:hidden transition-all duration-300 overflow-hidden ${mobileMenuOpen ? 'max-h-64 opacity-100' : 'max-h-0 opacity-0'}`}>
            <div className="flex flex-col gap-4 py-4 border-t border-neon/20">
              <button
                onClick={() => {
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                  setMobileMenuOpen(false);
                }}
                className={`transition-colors font-bold text-left ${activeSection === 'home' ? 'text-neon' : 'text-background hover:text-neon'}`}
              >
                Home
              </button>
              <button
                onClick={() => scrollToSection('services')}
                className={`transition-colors font-bold text-left ${activeSection === 'services' ? 'text-neon' : 'text-background hover:text-neon'}`}
              >
                Services
              </button>
              <button
                onClick={() => scrollToSection('pricing')}
                className={`transition-colors font-bold text-left ${activeSection === 'pricing' ? 'text-neon' : 'text-background hover:text-neon'}`}
              >
                Pricing
              </button>
              <button
                onClick={() => scrollToSection('why-choose-us')}
                className={`transition-colors font-bold text-left ${activeSection === 'why-choose-us' ? 'text-neon' : 'text-background hover:text-neon'}`}
              >
                Why Choose Us
              </button>
              <button
                onClick={() => scrollToSection('gallery')}
                className={`transition-colors font-bold text-left ${activeSection === 'gallery' ? 'text-neon' : 'text-background hover:text-neon'}`}
              >
                Gallery
              </button>
              <button
                onClick={() => scrollToSection('reviews')}
                className={`transition-colors font-bold text-left ${activeSection === 'reviews' ? 'text-neon' : 'text-background hover:text-neon'}`}
              >
                Reviews
              </button>
              <button
                onClick={() => scrollToSection('contact')}
                className={`transition-colors font-bold text-left ${activeSection === 'contact' ? 'text-neon' : 'text-background hover:text-neon'}`}
              >
                Contact
              </button>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;
