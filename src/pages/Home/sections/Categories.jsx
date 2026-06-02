import React from "react";
import { motion } from "framer-motion";

// Reconstructed Card Component from snippet using the brand theme
const CategoryCard = ({ name, image }) => {
  return (
    <motion.div 
      whileHover={{ y: -5, scale: 1.02 }}
      className="group relative h-40 sm:h-48 rounded-[24px] overflow-hidden cursor-pointer bg-white shadow-[0_10px_30px_rgba(0,0,0,0.02)] transition-all duration-300 hover:shadow-[0_20px_40px_rgba(255,107,53,0.12)] border border-black/[0.03]"
    >
      {/* Food Image with Subtle Elegant Overlay */}
      <div className="absolute inset-0">
        <img 
          src={image} 
          alt={name} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
        />
        {/* Swapped dark gradient overlay for a clean light-protective blend */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent" />
      </div>

      {/* Premium Light Glassmorphism Label */}
      <div className="absolute bottom-3 left-3 right-3 p-3.5 rounded-[16px] bg-white/80 backdrop-blur-md border border-white/40 flex items-center justify-between shadow-lg">
        <span className="text-[#1A1A1A] font-semibold text-sm sm:text-base tracking-tight">{name}</span>
        <div className="h-2 w-2 rounded-full bg-[#FF6B35] shadow-[0_0_10px_rgba(255,107,53,0.6)]" />
      </div>
    </motion.div>
  );
};

export default function Categories() {
  // Placeholder array structure to cleanly render your provided mapping loop
  const categories = [
    { name: "Burgers", image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd" },
    { name: "Pizza", image: "https://images.unsplash.com/photo-1513104890138-7c749659a591" },
    { name: "Desserts", image: "https://images.unsplash.com/photo-1551024601-bec78aea704b" },
    { name: "Sushi", image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c" },
    { name: "Drinks", image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd" },
  ];

  return (
    <section className="bg-[#FAFAF8] min-h-screen py-24 p-5 sm:p-8 md:p-10 text-[#1A1A1A] border-t border-black/[0.04] relative">
      
      {/* Decorative Brand Ambient Fades */}
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-[#FFC857]/15 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[350px] h-[350px] bg-[#FF6B35]/5 blur-[120px] rounded-full pointer-events-none" />

      {/* Heading with primary accent */}
      <div className="flex flex-col items-center mb-16 relative z-10">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-3 tracking-tight">
          Browse <span className="text-[#FF6B35]">Categories</span>
        </h2>
        <div className="h-1.5 w-14 bg-[#FF6B35] rounded-full shadow-[0_2px_10px_rgba(255,107,53,0.3)]" />
      </div>

      {/* Responsive Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-5 md:gap-6 max-w-7xl mx-auto relative z-10">
        {categories.map((cat, i) => (
          <CategoryCard
            key={i}
            name={cat.name}
            image={cat.image}
          />
        ))}
      </div>
    </section>
  );
}