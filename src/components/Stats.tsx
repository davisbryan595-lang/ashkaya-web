import { useEffect, useRef, useState } from "react";
import { Clock, Zap, DollarSign, Star } from "lucide-react";

const stats = [
  {
    icon: Clock,
    value: 24,
    suffix: "hr",
    label: "Fast Response Time"
  },
  {
    icon: Zap,
    value: 100,
    suffix: "%",
    label: "Satisfaction Guaranteed"
  },
  {
    icon: DollarSign,
    value: 0,
    prefix: "$",
    label: "Hidden Fees"
  },
  {
    icon: Star,
    value: 5,
    suffix: "★",
    label: "Customer Rating"
  }
];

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
      
      setCount(Math.floor(progress * end));

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    animationFrame = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(animationFrame);
  }, [isVisible, end, duration]);

  return (
    <div ref={countRef} className="text-5xl md:text-6xl font-black text-neon">
      {prefix}{count}{suffix}
    </div>
  );
};

const Stats = () => {
  return (
    <section className="py-16 relative overflow-hidden" style={{ backgroundColor: '#001f3d' }}>
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 0l25.98 15v30L30 60 4.02 45V15z' fill='none' stroke='%23A6FF00' stroke-width='1'/%3E%3C/svg%3E")`,
          backgroundSize: '60px 60px',
          width: '100%',
          height: '100%'
        }} />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div 
                key={index}
                className="text-center group"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-lg bg-gradient-metallic mb-4 group-hover:scale-110 transition-transform duration-300">
                  <Icon className="w-8 h-8" style={{ color: '#c2ff0a' }} />
                </div>
                <CountUp 
                  end={stat.value} 
                  prefix={stat.prefix} 
                  suffix={stat.suffix}
                />
                <p className="text-background/80 font-bold mt-2">{stat.label}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Stats;
