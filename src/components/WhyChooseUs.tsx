import { Zap, DollarSign, Leaf, Users, Award, Clock } from "lucide-react";

const features = [
  {
    icon: Zap,
    title: "Fast & Efficient Teams",
    description: "Our experienced crews work quickly without compromising quality. Same-day service available."
  },
  {
    icon: DollarSign,
    title: "Affordable Pricing",
    description: "Transparent, upfront pricing with no hidden fees. You only pay for the space you use."
  },
  {
    icon: Leaf,
    title: "Eco-Friendly Disposal",
    description: "We recycle and donate whenever possible to minimize environmental impact."
  },
  {
    icon: Users,
    title: "Locally Owned & Operated",
    description: "Proud to serve our San Diego community with personalized, friendly service."
  },
  {
    icon: Award,
    title: "Top-Rated Customer Service",
    description: "5-star reviews from hundreds of satisfied customers throughout San Diego."
  },
  {
    icon: Clock,
    title: "Flexible Scheduling",
    description: "Book online 24/7 or call us for immediate service. We work around your schedule."
  }
];

import whyChooseBg from "@/assets/why-choose-bg.jpg";

const WhyChooseUs = () => {
  return (
    <section id="why-choose-us" className="py-24 bg-muted/30 relative overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img 
          src={whyChooseBg} 
          alt="Why choose us background" 
          className="w-full h-full object-cover opacity-10"
        />
      </div>
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-black text-foreground mb-4">
            Why Choose <span className="text-neon">Ashkaya</span>
          </h2>
          <p className="text-xl text-muted-foreground">
            We're not just another junk removal company — we're your trusted local partner
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div 
                key={index}
                className="group relative bg-card border-2 border-border rounded-xl p-6 hover:border-neon transition-all duration-300 hover:shadow-neon hover:-translate-y-2"
              >
                {/* Hexagon Background Pattern */}
                <div className="absolute top-0 right-0 w-32 h-32 opacity-5 overflow-hidden">
                  <div style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M20 0l17.32 10v20L20 40 2.68 30V10z' fill='none' stroke='%23A6FF00' stroke-width='1'/%3E%3C/svg%3E")`,
                    backgroundSize: '40px 40px',
                    width: '100%',
                    height: '100%'
                  }} />
                </div>

                <div className="relative">
                  <div className="w-14 h-14 rounded-lg bg-gradient-metallic flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                    <Icon className="w-7 h-7 text-background" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
