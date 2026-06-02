import React from "react";
import FoodCard from "../../../components/FoodCard/FoodCard";
import { foodItems } from "../../../constants/data";
import { Flame, Star } from "lucide-react";

export default function PopularFoods() {
  return (
    <section className="relative bg-[#FAFAF8] py-24 overflow-hidden border-t border-black/[0.04]">
      
      {/* BRAND GLOW AMBIENTS */}
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-[#FFC857]/20 blur-[130px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[350px] h-[350px] bg-[#FF6B35]/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">

        {/* TOP */}
        <div className="flex flex-col items-center text-center mb-16">

          {/* SMALL TAG */}
          <div className="inline-flex items-center gap-2 bg-[#FF6B35]/5 border border-[#FF6B35]/10 text-[#FF6B35] px-5 py-2.5 rounded-full mb-6 font-semibold">
            <Flame size={15} />
            <span className="text-xs tracking-[3px] uppercase">
              Trending Foods
            </span>
          </div>

          {/* TITLE */}
          <h2 className="text-4xl md:text-6xl font-bold text-[#1A1A1A] leading-tight tracking-tight">
            Popular
            <span className="text-[#FF6B35]"> Dishes</span>
          </h2>

          {/* DESCRIPTION */}
          <p className="mt-6 text-[#6B7280] text-lg max-w-2xl leading-relaxed font-normal">
            Explore our most loved dishes crafted with premium ingredients, rich flavors, and unforgettable taste.
          </p>
        </div>

        {/* STATS TILES */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">

          {/* CARD 1 */}
          <div className="bg-white border border-black/[0.03] rounded-[28px] p-6 text-center shadow-[0_10px_35px_rgba(0,0,0,0.02)] hover:border-[#FF6B35]/20 transition-all duration-300">
            <h3 className="text-3xl font-bold text-[#FF6B35] tracking-tight">
              120+
            </h3>
            <p className="text-[#6B7280] text-xs mt-2 font-medium tracking-wide uppercase text-[11px]">
              Premium Dishes
            </p>
          </div>

          {/* CARD 2 */}
          <div className="bg-white border border-black/[0.03] rounded-[28px] p-6 text-center shadow-[0_10px_35px_rgba(0,0,0,0.02)] hover:border-[#FF6B35]/20 transition-all duration-300">
            <h3 className="text-3xl font-bold text-[#FF6B35] tracking-tight">
              20k+
            </h3>
            <p className="text-[#6B7280] text-xs mt-2 font-medium tracking-wide uppercase text-[11px]">
              Happy Customers
            </p>
          </div>

          {/* CARD 3 */}
          <div className="bg-white border border-black/[0.03] rounded-[28px] p-6 text-center shadow-[0_10px_35px_rgba(0,0,0,0.02)] hover:border-[#FF6B35]/20 transition-all duration-300">
            <div className="flex items-center justify-center gap-1.5">
              <Star
                size={20}
                className="text-[#FF6B35] fill-[#FF6B35]"
              />
              <h3 className="text-3xl font-bold text-[#FF6B35] tracking-tight">
                4.9
              </h3>
            </div>
            <p className="text-[#6B7280] text-xs mt-2 font-medium tracking-wide uppercase text-[11px]">
              Average Rating
            </p>
          </div>

          {/* CARD 4 */}
          <div className="bg-white border border-black/[0.03] rounded-[28px] p-6 text-center shadow-[0_10px_35px_rgba(0,0,0,0.02)] hover:border-[#FF6B35]/20 transition-all duration-300">
            <h3 className="text-3xl font-bold text-[#FF6B35] tracking-tight">
              30min
            </h3>
            <p className="text-[#6B7280] text-xs mt-2 font-medium tracking-wide uppercase text-[11px]">
              Fast Delivery
            </p>
          </div>
        </div>

        {/* FOOD GRID MAP */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-7">
          {foodItems.map((item) => (
            <div
              key={item.id}
              className="transition-all duration-300 hover:-translate-y-2"
            >
              <FoodCard item={item} />
            </div>
          ))}
        </div>

        {/* BOTTOM BUTTON */}
        <div className="flex justify-center mt-16">
          <button className="bg-[#FF6B35] hover:bg-[#e65b28] text-white px-10 py-4 rounded-full text-lg font-bold transition-all duration-300 shadow-[0_15px_45px_rgba(255,107,53,0.25)] hover:-translate-y-1">
            Explore Full Menu
          </button>
        </div>
      </div>
    </section>
  );
}