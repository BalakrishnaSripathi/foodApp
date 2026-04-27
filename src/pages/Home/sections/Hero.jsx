import React from "react";
import Hero1 from "../../../assets/images/hero.png";

export default function Hero() {
  return (
    <section className="relative w-full h-[70vh] sm:h-[80vh] md:h-[90vh]">
      
      {/* Background Image */}
      <img
        src={Hero1}
        alt="food background"
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Overlay (for better text visibility) */}
      <div className="absolute inset-0 bg-black/30"></div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-4 sm:px-6">
        
        {/* Heading */}
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-serif text-white leading-tight">
          Best food for <br /> your taste
        </h1>

        {/* Description */}
        <p className="mt-3 sm:mt-4 text-gray-200 text-sm sm:text-base md:text-lg max-w-md sm:max-w-xl">
          Discover delectable cuisine and unforgettable moments
          in our welcoming, culinary haven.
        </p>

        {/* Buttons */}
        <div className="mt-5 sm:mt-6 flex flex-col sm:flex-row gap-3 sm:gap-4">
          
          <button className="bg-red-500 text-white px-5 sm:px-6 py-2.5 sm:py-3 text-sm sm:text-base rounded-full hover:bg-red-600 transition">
            Book A Table
          </button>

          <button className="border border-white text-white px-5 sm:px-6 py-2.5 sm:py-3 text-sm sm:text-base rounded-full hover:bg-white hover:text-black transition">
            Explore Menu
          </button>

        </div>
      </div>
    </section>
  );
}