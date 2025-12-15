import { Button } from "@/components/ui/button";
import { Phone, CheckCircle } from "lucide-react";
import logo from "@/assets/logo.png";
import heroBackground from "@/assets/hero-bg.jpg";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src={heroBackground} 
          alt="Junk removal service" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/95 via-primary/80 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-primary/90" />
      </div>

      {/* Hexagon Pattern Overlay */}
      <div className="absolute inset-0 z-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 0l25.98 15v30L30 60 4.02 45V15z' fill='none' stroke='%23A6FF00' stroke-width='1'/%3E%3C/svg%3E")`,
          backgroundSize: '60px 60px'
        }} />
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 py-32 relative z-10">
        <div className="max-w-4xl mx-auto text-center space-y-8 animate-fade-in-up">
          {/* Headline */}
          <h1 className="text-5xl md:text-7xl font-black text-background leading-tight">
            Fast, Reliable <span className="text-neon">Junk Removal</span>
          </h1>
          
          <p className="text-2xl md:text-3xl text-background/90 font-bold">
            Less Mess, More Joy.
          </p>

          <p className="text-xl md:text-2xl text-background/80 max-w-3xl mx-auto">
            Residential, Commercial & Construction Junk Specialists Serving Greater San Diego
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-8">
            <Button variant="hero" size="xl" asChild>
              <a href="#contact">Get a Free Estimate</a>
            </Button>
            <Button variant="neon-outline" size="xl" asChild>
              <a href="tel:+17868262435" className="flex items-center gap-2">
                <Phone className="w-5 h-5" />
                (786) 826-2435
              </a>
            </Button>
          </div>

          {/* Trust Badges */}
          <div className="flex flex-wrap justify-center gap-6 pt-12">
            <div className="flex items-center gap-2 text-background bg-background/10 backdrop-blur-sm px-6 py-3 rounded-lg border border-neon/30">
              <CheckCircle className="w-5 h-5 text-neon" />
              <span className="font-bold">Licensed & Insured</span>
            </div>
            <div className="flex items-center gap-2 text-background bg-background/10 backdrop-blur-sm px-6 py-3 rounded-lg border border-neon/30">
              <CheckCircle className="w-5 h-5 text-neon" />
              <span className="font-bold">Fast Same-Day Service</span>
            </div>
            <div className="flex items-center gap-2 text-background bg-background/10 backdrop-blur-sm px-6 py-3 rounded-lg border border-neon/30">
              <CheckCircle className="w-5 h-5 text-neon" />
              <span className="font-bold">Eco-Friendly Disposal</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Wave */}
      <div className="absolute bottom-0 left-0 right-0 z-10">
        <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
          <path d="M0 120L60 105C120 90 240 60 360 45C480 30 600 30 720 37.5C840 45 960 60 1080 67.5C1200 75 1320 75 1380 75L1440 75V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z" fill="hsl(var(--background))"/>
        </svg>
      </div>
    </section>
  );
};

export default Hero;
