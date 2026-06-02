import React from "react";
import { ShoppingCart, Star, Clock } from "lucide-react";

export default function FoodCard({ item }) {
  return (
    <div className="group relative bg-white border border-black/[0.03] rounded-[2.5rem] p-3 sm:p-4 w-full transition-all duration-500 hover:border-[#FF6B35]/30 hover:shadow-[0_20px_50px_rgba(255,107,53,0.08)] hover:-translate-y-2 shadow-[0_10px_35px_rgba(0,0,0,0.015)]">
      
      {/* IMAGE CONTAINER */}
      <div className="relative overflow-hidden rounded-[2rem] h-32 sm:h-40 md:h-48">
        <img
          src={item.image}
          alt={item.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        
        {/* TOP BADGES (Premium Light Glassmorphism) */}
        <div className="absolute top-3 right-3 flex gap-2">
          <div className="bg-white/80 backdrop-blur-md border border-white/60 px-2.5 py-1 rounded-xl flex items-center gap-1 shadow-sm">
            <Star size={12} className="text-[#FF6B35] fill-[#FF6B35]" />
            <span className="text-[#1A1A1A] text-[10px] font-bold">4.5</span>
          </div>
        </div>

        {/* TIME OVERLAY */}
        <div className="absolute bottom-3 left-3 bg-white/80 backdrop-blur-md border border-white/60 px-2.5 py-1 rounded-xl flex items-center gap-1.5 shadow-sm">
          <Clock size={12} className="text-gray-500" />
          <span className="text-[#1A1A1A] text-[10px] font-semibold">25 min</span>
        </div>
      </div>

      {/* CONTENT */}
      <div className="mt-4 px-1">
        <div className="flex justify-between items-start">
          <h3 className="text-[#1A1A1A] text-base sm:text-lg font-bold line-clamp-1 group-hover:text-[#FF6B35] transition-colors tracking-tight">
            {item.name}
          </h3>
        </div>
        
        <p className="text-[#6B7280] text-xs mt-1.5 line-clamp-2 leading-relaxed font-normal">
          Deliciously crafted with premium ingredients and authentic spices.
        </p>

        <div className="mt-4 flex items-center justify-between gap-4">
          <div className="shrink-0">
            <span className="text-[#FF6B35] text-xl font-extrabold tracking-tight">
              ₹{item.price}
            </span>
            <span className="text-gray-400 text-[10px] block line-through font-medium mt-0.5">
              ₹{Math.round(item.price * 1.2)}
            </span>
          </div>

          {/* ADD TO CART ACTION LAYER */}
          <div className="w-full">
            <button className="w-full bg-[#FF6B35] text-white py-2 sm:py-2.5 px-4 rounded-full text-xs sm:text-sm font-bold hover:bg-[#e65b28] transition-all duration-300 shadow-[0_8px_25px_rgba(255,107,53,0.15)] hover:shadow-[0_12px_30px_rgba(255,107,53,0.25)]">
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}