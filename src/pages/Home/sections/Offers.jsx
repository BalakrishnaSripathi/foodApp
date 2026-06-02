import React, { useEffect, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Clock3,
  Flame,
  ShoppingBag,
} from "lucide-react";

const offers = [
  {
    id: 1,
    title: "Get 20% Discount",
    subtitle: "On your first delicious order",
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38",
    button: "Order Now",
  },
  {
    id: 2,
    title: "Free Delivery",
    subtitle: "For all orders above ₹499",
    image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836",
    button: "Explore Menu",
  },
  {
    id: 3,
    title: "Premium Burger Combo",
    subtitle: "Flat 30% OFF this weekend",
    image: "https://images.unsplash.com/photo-1550547660-d9450f859349",
    button: "Grab Offer",
  },
];

export default function Offers() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev === offers.length - 1 ? 0 : prev + 1));
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  const nextSlide = () => {
    setCurrent((prev) => (prev === offers.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrent((prev) => (prev === 0 ? offers.length - 1 : prev - 1));
  };

  return (
    <section className="bg-[#FAFAF8] py-24 relative overflow-hidden border-t border-black/[0.04]">
      {/* BRAND GLOW BACKGROUND OVERLAYS */}
      <div className="absolute top-0 left-0 w-full h-full opacity-40 pointer-events-none">
        <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-[#FFC857]/20 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-[#FF6B35]/10 blur-[120px] rounded-full" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* TOP */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-[#FF6B35]/5 border border-[#FF6B35]/10 text-[#FF6B35] px-5 py-2.5 rounded-full mb-5 font-semibold">
            <Flame size={16} />
            <span className="text-sm tracking-[3px] uppercase">
              Special Offers
            </span>
          </div>

          <h2 className="text-4xl md:text-6xl font-bold text-[#1A1A1A] tracking-tight">
            Delicious
            <span className="text-[#FF6B35]"> Deals</span>
          </h2>

          <p className="mt-5 text-[#6B7280] text-lg max-w-2xl mx-auto leading-relaxed">
            Discover premium food offers crafted specially for your cravings and enjoy unforgettable meals.
          </p>
        </div>

        {/* SLIDER CONTROLLER */}
        <div className="relative overflow-hidden rounded-[48px] border border-black/[0.04] bg-white shadow-[0_24px_70px_rgba(0,0,0,0.03)]">
          
          {/* SLIDES ROW */}
          <div
            className="flex transition-transform duration-700 ease-in-out"
            style={{
              transform: `translateX(-${current * 100}%)`,
            }}
          >
            {offers.map((offer) => (
              <div
                key={offer.id}
                className="min-w-full relative h-[560px] md:h-[520px] flex flex-col md:flex-row"
              >
                {/* CONTENT LAYER */}
                <div className="flex-1 p-8 md:p-16 flex flex-col justify-center bg-white relative z-10">
                  <div className="inline-flex items-center gap-2 bg-[#FF6B35]/5 border border-[#FF6B35]/10 text-[#FF6B35] px-4 py-2 rounded-xl mb-6 w-fit text-sm font-medium">
                    <Clock3 size={15} />
                    <span className="tracking-wide">Limited Time Offer</span>
                  </div>

                  <h2 className="text-4xl md:text-5xl font-bold text-[#1A1A1A] leading-tight tracking-tight">
                    {offer.title}
                  </h2>

                  <p className="mt-4 text-[#6B7280] text-lg md:text-xl leading-relaxed">
                    {offer.subtitle}
                  </p>

                  {/* FEATURES TILES */}
                  <div className="flex flex-wrap gap-3 mt-6">
                    <div className="bg-[#FAFAF8] border border-black/[0.04] px-4 py-2 rounded-xl text-sm font-medium text-[#1A1A1A]">
                      Fresh Ingredients
                    </div>
                    <div className="bg-[#FAFAF8] border border-black/[0.04] px-4 py-2 rounded-xl text-sm font-medium text-[#1A1A1A]">
                      Fast Delivery
                    </div>
                    <div className="bg-[#FAFAF8] border border-black/[0.04] px-4 py-2 rounded-xl text-sm font-medium text-[#1A1A1A]">
                      Premium Taste
                    </div>
                  </div>

                  {/* BUTTON ACTION */}
                  <button className="mt-8 bg-[#FF6B35] hover:bg-[#e65b28] text-white px-8 py-4 rounded-full text-lg font-bold transition-all duration-300 shadow-[0_12px_40px_rgba(255,107,53,0.2)] flex items-center gap-3 w-fit hover:-translate-y-0.5">
                    <ShoppingBag size={18} />
                    {offer.button}
                  </button>
                </div>

                {/* VISUAL IMAGE LAYER */}
                <div className="flex-1 relative h-48 md:h-full">
                  <img
                    src={offer.image}
                    alt={offer.title}
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                  {/* Premium color blend gradients */}
                  <div className="absolute inset-0 bg-gradient-to-r from-white via-transparent to-transparent hidden md:block" />
                  <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent md:hidden" />
                </div>
              </div>
            ))}
          </div>

          {/* CONTROL NAVIGATION BUTTONS */}
          <button
            onClick={prevSlide}
            className="absolute top-1/2 left-5 -translate-y-1/2 w-12 h-12 rounded-full bg-white/90 backdrop-blur-md border border-black/[0.06] text-[#1A1A1A] hover:border-[#FF6B35] hover:text-[#FF6B35] flex items-center justify-center transition-all duration-300 shadow-md z-20"
          >
            <ChevronLeft size={20} />
          </button>

          <button
            onClick={nextSlide}
            className="absolute top-1/2 right-5 -translate-y-1/2 w-12 h-12 rounded-full bg-white/90 backdrop-blur-md border border-black/[0.06] text-[#1A1A1A] hover:border-[#FF6B35] hover:text-[#FF6B35] flex items-center justify-center transition-all duration-300 shadow-md z-20"
          >
            <ChevronRight size={20} />
          </button>

          {/* TRACK COMPONENT INDICATORS */}
          <div className="absolute bottom-6 left-8 md:left-16 flex gap-2 z-20">
            {offers.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrent(index)}
                className={`h-1.5 transition-all duration-300 rounded-full ${
                  current === index ? "w-10 bg-[#FF6B35]" : "w-3 bg-black/10"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}