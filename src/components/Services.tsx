import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Home, Building2, HardHat, Warehouse, Clock, Zap, Users, Star } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const CountUp = ({ end, duration = 2000, prefix = "", suffix = "" }: { end: number; duration?: number; prefix?: string; suffix?: string }) => {
  const [count, setCount] = useState(0);
  const countRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (countRef.current) {
      observer.observe(countRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    let startTime: number;
    let animationFrame: number;

    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / duration, 1);

      const value = progress * end;
      setCount(end % 1 !== 0 ? Math.round(value * 10) / 10 : Math.floor(value));

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    animationFrame = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(animationFrame);
  }, [isVisible, end, duration]);

  return (
    <div ref={countRef} className="text-5xl md:text-6xl font-black text-white">
      {prefix}{count}{suffix}
    </div>
  );
};

const stats = [
  {
    icon: Clock,
    value: 5,
    suffix: "+",
    label: "Number of Experience"
  },
  {
    icon: Zap,
    value: 100,
    suffix: "%",
    label: "Satisfaction Guaranteed"
  },
  {
    icon: Users,
    value: 500,
    suffix: "+",
    label: "Number of Customers"
  },
  {
    icon: Star,
    value: 4.8,
    suffix: "",
    label: "Customer Rating"
  }
];

const services = [
  {
    icon: Home,
    title: "Residential Junk Removal",
    description: "Furniture, appliances, yard waste, and home decluttering. Perfect for moving, downsizing, or spring cleaning.",
    features: ["Furniture removal", "Appliance hauling", "Yard waste cleanup", "Estate cleanouts"]
  },
  {
    icon: Building2,
    title: "Commercial Junk Removal",
    description: "Offices, warehouses, retail cleanouts, and property management services for businesses of all sizes.",
    features: ["Office equipment", "Retail inventory", "Warehouse clearing", "Property maintenance"]
  },
  {
    icon: HardHat,
    title: "Construction Junk Removal",
    description: "Debris, lumber, drywall, metal, and renovation cleanup for contractors and homeowners.",
    features: ["Construction debris", "Renovation waste", "Demolition cleanup", "Building materials"]
  },
  {
    icon: Warehouse,
    title: "Garage Cleanout",
    description: "Complete garage decluttering, hauling, and sweeping to reclaim your valuable space.",
    features: ["Full garage clearing", "Old tools & equipment", "Storage cleanup", "Floor sweeping"]
  }
];

const Services = () => {
  return (
    <section id="services" className="py-24 bg-background scroll-mt-20">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-black text-foreground mb-4">
            Our <span className="text-neon">Services</span>
          </h2>
          <p className="text-xl text-muted-foreground">
            Professional junk removal solutions for every need
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <Card 
                key={index} 
                className="border-2 border-border hover:border-neon transition-all duration-300 hover:shadow-neon group bg-card overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-neon opacity-0 group-hover:opacity-5 transition-opacity duration-300" />
                <CardHeader className="relative">
                  <div className="w-16 h-16 rounded-lg bg-gradient-neon flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                    <Icon className="w-8 h-8 text-primary" />
                  </div>
                  <CardTitle className="text-2xl font-bold text-foreground">{service.title}</CardTitle>
                  <CardDescription className="text-lg text-muted-foreground">
                    {service.description}
                  </CardDescription>
                </CardHeader>
                <CardContent className="relative">
                  <ul className="space-y-2">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-foreground">
                        <div className="w-2 h-2 rounded-full bg-neon" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Key Benefits */}
        <div className="mt-16 rounded-2xl p-12 md:p-16" style={{ backgroundColor: '#001f3d' }}>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div
                  key={index}
                  className="text-center group"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-lg bg-white/20 mb-4 group-hover:scale-110 transition-transform duration-300">
                    <Icon className="w-8 h-8" style={{ color: '#c2ff0a' }} />
                  </div>
                  <CountUp
                    end={stat.value}
                    prefix={stat.prefix}
                    suffix={stat.suffix}
                  />
                  <p className="text-white/90 font-bold mt-2">{stat.label}</p>
                </div>
              );
            })}
          </div>
        </div>

        <div className="text-center mt-16">
          <Button variant="hero" size="xl" asChild>
            <a href="#contact">Book a Pickup Today</a>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Services;
