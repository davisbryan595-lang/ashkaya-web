import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const reviews = [
  {
    name: "Sarah M.",
    location: "La Jolla, CA",
    rating: 5,
    text: "Quick and professional! Cleaned my garage in under 2 hours. The team was courteous and left the space spotless. Highly recommend!",
    service: "Garage Cleanout"
  },
  {
    name: "Michael R.",
    location: "Downtown San Diego",
    rating: 5,
    text: "Amazing service — reliable and affordable! They helped us clear out our office during a move. No stress, no hassle.",
    service: "Commercial Junk Removal"
  },
  {
    name: "Jennifer L.",
    location: "Chula Vista, CA",
    rating: 5,
    text: "Highly recommended! They made the whole process super easy. Same-day service and great pricing. Will definitely use again.",
    service: "Residential Junk Removal"
  },
  {
    name: "David K.",
    location: "Coronado, CA",
    rating: 5,
    text: "Best junk removal company in San Diego! Professional crew, fair prices, and eco-friendly disposal practices. Five stars!",
    service: "Construction Junk Removal"
  }
];

const Reviews = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % reviews.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const nextReview = () => {
    setCurrentIndex((prev) => (prev + 1) % reviews.length);
  };

  const prevReview = () => {
    setCurrentIndex((prev) => (prev - 1 + reviews.length) % reviews.length);
  };

  const review = reviews[currentIndex];

  return (
    <section id="reviews" className="py-24 bg-gradient-dark relative overflow-hidden scroll-mt-20">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='80' height='80' viewBox='0 0 80 80' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M40 0l34.64 20v40L40 80 5.36 60V20z' fill='none' stroke='%23A6FF00' stroke-width='1'/%3E%3C/svg%3E")`,
          backgroundSize: '80px 80px',
          height: '100%'
        }} />
      </div>

      <div className="container mx-auto px-4 relative">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-black text-background mb-4">
            What Our <span className="text-neon">Customers Say</span>
          </h2>
          <p className="text-xl text-background/80">
            Real reviews from real San Diego residents
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <Card className="border-2 border-neon/50 bg-card/95 backdrop-blur-sm shadow-neon">
            <CardContent className="p-8 md:p-12">
              <div className="flex justify-center mb-6">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} className="w-8 h-8 fill-neon text-neon" />
                ))}
              </div>

              <blockquote className="text-xl md:text-2xl text-foreground text-center mb-6 font-medium leading-relaxed">
                "{review.text}"
              </blockquote>

              <div className="text-center">
                <div className="font-bold text-lg text-foreground">{review.name}</div>
                <div className="text-muted-foreground">{review.location}</div>
                <div className="inline-block mt-2 px-4 py-1 rounded-full bg-neon/20 text-neon text-sm font-semibold border border-neon/40">
                  {review.service}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Navigation */}
          <div className="flex justify-center items-center gap-4 mt-8">
            <Button
              variant="neon-outline"
              size="icon"
              onClick={prevReview}
              aria-label="Previous review"
            >
              <ChevronLeft className="w-5 h-5" />
            </Button>

            <div className="flex gap-2">
              {reviews.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === currentIndex 
                      ? 'bg-neon w-8' 
                      : 'bg-background/40 hover:bg-background/60'
                  }`}
                  aria-label={`Go to review ${index + 1}`}
                />
              ))}
            </div>

            <Button
              variant="neon-outline"
              size="icon"
              onClick={nextReview}
              aria-label="Next review"
            >
              <ChevronRight className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Reviews;
