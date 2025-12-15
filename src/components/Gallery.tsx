import { useState } from "react";
import { X } from "lucide-react";

import gallery1 from "@/assets/gallery/gallery-1.jpg";
import gallery2 from "@/assets/gallery/gallery-2.jpg";
import gallery3 from "@/assets/gallery/gallery-3.jpg";
import gallery4 from "@/assets/gallery/gallery-4.jpg";
import gallery5 from "@/assets/gallery/gallery-5.jpg";
import gallery6 from "@/assets/gallery/gallery-6.jpg";
import gallery7 from "@/assets/gallery/gallery-7.jpg";
import gallery8 from "@/assets/gallery/gallery-8.jpg";
import gallery9 from "@/assets/gallery/gallery-9.jpg";
import gallery10 from "@/assets/gallery/gallery-10.jpg";

const galleryImages = [
  { src: gallery1, alt: "Junk removal service - loaded truck" },
  { src: gallery2, alt: "Commercial junk removal site" },
  { src: gallery3, alt: "Furniture removal service" },
  { src: gallery4, alt: "Pickup truck with loaded junk" },
  { src: gallery5, alt: "Construction debris removal" },
  { src: gallery6, alt: "Exercise equipment removal" },
  { src: gallery7, alt: "Residential junk removal" },
  { src: gallery8, alt: "Mattress removal service" },
  { src: gallery9, alt: "Yard waste removal with trailer" },
  { src: gallery10, alt: "Commercial property cleanup" },
  { src: "https://cdn.builder.io/api/v1/image/assets%2F912b3c236a77490f84a8711227d8eb05%2F64f92014414e4e488640698c7a3a8d24?format=webp&width=800", alt: "Tree removal and cleanup" },
  { src: "https://cdn.builder.io/api/v1/image/assets%2F912b3c236a77490f84a8711227d8eb05%2F02566af5841745a9bca0c9c844789565?format=webp&width=800", alt: "Palm tree removal service" },
  { src: "https://cdn.builder.io/api/v1/image/assets%2F912b3c236a77490f84a8711227d8eb05%2Ff43ee3175d7e4a6ea6c6e39cbc115fad?format=webp&width=800", alt: "Professional palm tree trimming" },
  { src: "https://cdn.builder.io/api/v1/image/assets%2F912b3c236a77490f84a8711227d8eb05%2Fa075328b78a94af2877cd783f247a2b1?format=webp&width=800", alt: "Palm trees landscape removal" }
];

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  return (
    <section id="gallery" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-black text-foreground mb-4">
            Our Work in <span className="text-neon">Action</span>
          </h2>
          <p className="text-xl text-muted-foreground">
            See the quality and efficiency of our junk removal services
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {galleryImages.map((image, index) => (
            <div 
              key={index}
              className="relative aspect-square overflow-hidden rounded-lg cursor-pointer group border-2 border-border hover:border-neon transition-all duration-300"
              onClick={() => setSelectedImage(index)}
            >
              <img 
                src={image.src} 
                alt={image.alt}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-4">
                <span className="text-background font-bold">View Image</span>
              </div>
            </div>
          ))}
        </div>

        {/* Lightbox */}
        {selectedImage !== null && (
          <div 
            className="fixed inset-0 bg-primary/95 z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedImage(null)}
          >
            <button 
              className="absolute top-4 right-4 text-background hover:text-neon transition-colors"
              onClick={() => setSelectedImage(null)}
            >
              <X className="w-8 h-8" />
            </button>
            <img 
              src={galleryImages[selectedImage].src} 
              alt={galleryImages[selectedImage].alt}
              className="max-w-full max-h-full object-contain rounded-lg shadow-neon"
            />
          </div>
        )}
      </div>
    </section>
  );
};

export default Gallery;
