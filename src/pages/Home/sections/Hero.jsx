import React, { useRef } from "react";
import Hero1 from "../../../assets/images/hero.png";
import PromoVideo from "../../../assets/videos/restro-promo.mp4";

import { ChevronsDown, Play, X } from "lucide-react";

export default function Hero() {
  const videoRef = useRef(null);

  // Looks for the id matches defined on our target sections
  const scrollToMenu = () => {
    const el = document.getElementById("menu-section");
    if (!el) return;
    const y = el.getBoundingClientRect().top + window.scrollY - 80;
    window.scrollTo({
      top: y,
      behavior: "smooth",
    });
  };

  const openVideo = () => {
    videoRef.current?.showModal();
  };

  const closeVideo = () => {
    videoRef.current?.close();
  };

  return (
    <>
      <section className="relative w-full h-[85vh] md:h-screen overflow-hidden bg-[#FAFAF8]">
        {/* BACKGROUND IMAGE WITH LUXURY FEATHERED BLEND */}
        <div className="absolute inset-0 w-full h-full">
          <img
            src={Hero1}
            alt="food background"
            className="w-full h-full object-cover scale-105 opacity-90 transition-transform duration-1000"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#FAFAF8] via-[#FAFAF8]/85 to-transparent hidden md:block" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#FAFAF8] via-[#FAFAF8]/90 to-[#FAFAF8]/20 md:hidden" />
        </div>

        {/* WARM BRAND AMBIENT BACKGROUND GLOWS */}
        <div className="absolute top-[-10%] left-[-5%] w-[600px] h-[600px] bg-[#FFC857]/20 blur-[130px] rounded-full pointer-events-none" />
        <div className="absolute bottom-[-5%] right-[5%] w-[500px] h-[500px] bg-[#FF6B35]/10 blur-[120px] rounded-full pointer-events-none" />

        {/* CONTENT FIELD */}
        <div className="relative z-10 h-full flex items-center">
          <div className="max-w-7xl mx-auto w-full px-6 md:px-10">
            <div className="max-w-3xl">
              
              {/* TAG */}
              <div className="inline-flex items-center gap-2.5 bg-white/80 backdrop-blur-xl border border-white px-5 py-2.5 rounded-full mb-8 shadow-[0_8px_30px_rgba(0,0,0,0.03)]">
                <div className="w-2 h-2 rounded-full bg-[#22C55E] relative flex items-center justify-center">
                  <div className="absolute w-full h-full rounded-full bg-[#22C55E]/40 animate-ping" />
                </div>
                <span className="text-xs font-semibold tracking-wider text-[#1A1A1A] uppercase">
                  Premium Food Delivery
                </span>
              </div>

              {/* HEADING */}
              <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold leading-[1.1] text-[#1A1A1A] tracking-tight">
                Taste the{" "}
                <span className="block text-[#FF6B35] my-1">
                  Extraordinary
                </span>
                Food Experience
              </h1>

              {/* DESCRIPTION */}
              <p className="mt-6 text-[#6B7280] text-lg md:text-xl leading-relaxed max-w-2xl font-normal">
                Discover delicious meals crafted with premium ingredients,
                delivered fast to your doorstep with unforgettable flavors
                and exceptional dining experiences.
              </p>

              {/* ACTION LAYERS */}
              <div className="mt-10 flex flex-col sm:flex-row gap-5">
                {/* PRIMARY CTA */}
                <button
                  onClick={scrollToMenu}
                  className="
                    bg-[#FF6B35]
                    hover:bg-[#e65b28]
                    text-white
                    px-8 py-4
                    rounded-full
                    text-lg font-bold
                    transition-all duration-300
                    shadow-[0_15px_45px_rgba(255,107,53,0.25)]
                    hover:-translate-y-1
                  "
                >
                  Explore Menu
                </button>

                {/* SECONDARY PLAY CTA */}
                <button
                  onClick={openVideo}
                  className="
                    flex items-center justify-center gap-4
                    bg-white
                    border border-black/[0.06]
                    text-[#1A1A1A]
                    px-8 py-4
                    rounded-full
                    text-lg font-semibold
                    shadow-[0_10px_35px_rgba(0,0,0,0.03)]
                    hover:border-[#FF6B35]/30
                    hover:shadow-[0_15px_40px_rgba(255,107,53,0.06)]
                    hover:-translate-y-1
                    transition-all duration-300
                  "
                >
                  <div className="w-9 h-9 rounded-full bg-[#FF6B35]/10 text-[#FF6B35] flex items-center justify-center">
                    <Play size={14} fill="currentColor" className="ml-0.5" />
                  </div>
                  Watch Video
                </button>
              </div>

              {/* METRICS STATS BLOCKS */}
              <div className="mt-16 flex flex-wrap gap-6">
                <div className="bg-white border border-black/[0.02] rounded-[24px] px-8 py-5 shadow-[0_10px_35px_rgba(0,0,0,0.02)] hover:border-[#FF6B35]/20 transition-all duration-300">
                  <h3 className="text-3xl font-bold text-[#1A1A1A] tracking-tight">
                    500+
                  </h3>
                  <p className="text-[#6B7280] text-sm mt-1 font-medium tracking-wide uppercase text-[11px]">
                    Premium Dishes
                  </p>
                </div>

                <div className="bg-white border border-black/[0.02] rounded-[24px] px-8 py-5 shadow-[0_10px_35px_rgba(0,0,0,0.02)] hover:border-[#FF6B35]/20 transition-all duration-300">
                  <h3 className="text-3xl font-bold text-[#1A1A1A] tracking-tight">
                    20k+
                  </h3>
                  <p className="text-[#6B7280] text-sm mt-1 font-medium tracking-wide uppercase text-[11px]">
                    Happy Customers
                  </p>
                </div>

                <div className="bg-white border border-black/[0.02] rounded-[24px] px-8 py-5 shadow-[0_10px_35px_rgba(0,0,0,0.02)] hover:border-[#FF6B35]/20 transition-all duration-300">
                  <h3 className="text-3xl font-bold text-[#1A1A1A] tracking-tight flex items-center gap-1">
                    4.9<span className="text-[#FF6B35] text-xl">★</span>
                  </h3>
                  <p className="text-[#6B7280] text-sm mt-1 font-medium tracking-wide uppercase text-[11px]">
                    Customer Rating
                  </p>
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* MODAL WINDOW SYSTEM */}
      <dialog
        ref={videoRef}
        className="backdrop:bg-black/70 bg-transparent p-0 border-none rounded-[32px] overflow-hidden"
      >
        <div className="relative w-[90vw] max-w-4xl shadow-2xl">
          <button
            onClick={closeVideo}
            className="absolute top-5 right-5 z-20 bg-white/90 backdrop-blur-md hover:bg-[#FF6B35] text-[#1A1A1A] hover:text-white p-2.5 rounded-full shadow-lg transition-all duration-300 border border-black/[0.05]"
          >
            <X size={18} />
          </button>

          <video
            src={PromoVideo}
            controls
            className="w-full h-full rounded-[32px] block bg-black"
          />
        </div>
      </dialog>
    </>
  );
}