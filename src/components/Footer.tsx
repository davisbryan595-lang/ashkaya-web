import logo from "@/assets/logo.png";
import { Phone, Mail, MapPin } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-dark text-background border-t-4 border-neon">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Logo & Tagline */}
          <div className="space-y-4">
            <img src={logo} alt="Ashkaya Junk Removal & More" className="w-48 h-auto" />
            <p className="text-neon font-bold text-lg">Less Mess, More Joy.</p>
            <p className="text-background/80 text-sm">
              Professional junk removal services serving San Diego and surrounding areas with pride.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold text-background mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <a href="#services" className="text-background/80 hover:text-neon transition-colors">
                  Our Services
                </a>
              </li>
              <li>
                <a href="#contact" className="text-background/80 hover:text-neon transition-colors">
                  Get a Quote
                </a>
              </li>
              <li>
                <a href="#" className="text-background/80 hover:text-neon transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="tel:+17868262435" className="text-background/80 hover:text-neon transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-bold text-background mb-4">Services</h3>
            <ul className="space-y-2 text-sm">
              <li className="text-background/80">Residential Junk Removal</li>
              <li className="text-background/80">Commercial Junk Removal</li>
              <li className="text-background/80">Construction Debris</li>
              <li className="text-background/80">Garage Cleanouts</li>
              <li className="text-background/80">Same-Day Service</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-bold text-background mb-4">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2">
                <Phone className="w-5 h-5 text-neon flex-shrink-0 mt-0.5" />
                <div>
                  <a href="tel:+17868262435" className="text-background/80 hover:text-neon transition-colors">
                    (786) 826-2435
                  </a>
                  <p className="text-xs text-background/60">Available 24/7</p>
                </div>
              </li>
              <li className="flex items-start gap-2">
                <Mail className="w-5 h-5 text-neon flex-shrink-0 mt-0.5" />
                <a href="mailto:info@ashkaya.com" className="text-background/80 hover:text-neon transition-colors break-all">
                  info@ashkaya.com
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="w-5 h-5 text-neon flex-shrink-0 mt-0.5" />
                <span className="text-background/80">
                  San Diego, CA<br />& Surrounding Areas
                </span>
              </li>
            </ul>
            
            {/* Social Icons */}
            <div className="mt-6">
              <h4 className="text-sm font-bold text-background mb-3">Follow Us</h4>
              <div className="flex gap-4">
                <a href="https://www.facebook.com/profile.php?id=61583967556018&mibextid=wwXIfr" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-lg bg-background/10 flex items-center justify-center text-background hover:bg-neon hover:text-primary transition-all duration-300">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-background/20 pt-8 mt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-background/60">
              © {currentYear} Ashkaya Junk Removal & More. All rights reserved.
            </p>
            <div className="flex gap-6 text-sm">
              <a href="#" className="text-background/60 hover:text-neon transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="text-background/60 hover:text-neon transition-colors">
                Terms of Service
              </a>
              <a href="#" className="text-background/60 hover:text-neon transition-colors">
                Sitemap
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
