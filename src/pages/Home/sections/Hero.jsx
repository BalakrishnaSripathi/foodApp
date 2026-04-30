import React from "react";
import Hero1 from "../../../assets/images/hero.png";
import { ChevronsDown } from "lucide-react";

export default function Hero() {

  const scrollToNext = () => {
  const el = document.getElementById("next-section");

  if (!el) return;

  const y = el.getBoundingClientRect().top + window.scrollY - 80;

  window.scrollTo({
    top: y,
    behavior: "smooth",
  });
};
  return (
    <section className="relative w-full h-[70vh] sm:h-[80vh] md:h-[90vh]">
      
      {/* Background Image */}
      <img
        src={Hero1}
        alt="food background"
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/30"></div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-4 sm:px-6">
        
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-serif text-black leading-tight">
          Best food for <br /> your taste
        </h1>

        <p className="mt-3 sm:mt-4 text-black-200 text-sm sm:text-base md:text-lg max-w-md sm:max-w-xl">
          Discover delectable cuisine and unforgettable moments
          in our welcoming, culinary haven.
        </p>

        <div className="mt-5 sm:mt-6 flex flex-col sm:flex-row gap-3 sm:gap-4">
          <button className="bg-red-500 text-white px-5 sm:px-6 py-2.5 sm:py-3 text-sm sm:text-base rounded-full hover:bg-red-600 transition">
            Explore Menu
          </button>

          {/* <button className="border border-white text-white px-5 sm:px-6 py-2.5 sm:py-3 text-sm sm:text-base rounded-full hover:bg-white hover:text-black transition">
            Book A Table 
          </button> */}
        </div>
      </div>

      {/* 🔥 Scroll Down Indicator */}
   <div className="absolute inset-0 bg-black/30 pointer-events-none"></div>

{/* Scroll Button */}
<div
  onClick={() => {
    console.log("clicked ✅");
    scrollToNext();
  }}
  className="absolute z-20 bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-2 cursor-pointer animate-bounce"
>
  <span className="text-white font-bold">Scroll down</span>
  <ChevronsDown size={18} className="text-white font-bold" />
</div>
    </section>
  );
}


