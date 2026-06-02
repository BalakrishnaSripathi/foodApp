import React, { useEffect, useState } from "react";
import axios from "axios";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/free-mode";
import "swiper/css/grid";

import { Navigation, Grid, Mousewheel } from "swiper/modules";

const FoodSlider = () => {
  const [categories, setCategories] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      const { data } = await axios.get(
        "http://localhost:8081/api/categories"
      );
      setCategories(data);
    } catch (error) {
      console.error(error);
    }
  };

  const handleCategoryClick = (category) => {
    navigate(`/category/${category.categoryId}`, {
      state: {
        categoryName: category.categoryName,
      },
    });
  };

  return (
    // ✅ Added the target identifier id="menu-section" here
    <section id="menu-section" className="py-24 bg-[#FAFAF8] relative overflow-hidden border-t border-black/[0.04]">
      {/* Background Glow */}
      <div className="absolute top-0 left-0 w-[400px] h-[400px] bg-[#FFC857]/20 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[350px] h-[350px] bg-[#FF6B35]/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="flex justify-between items-center mb-14">
          <div>
            <p className="text-[#FF6B35] uppercase tracking-[4px] text-sm font-semibold">
              Categories
            </p>

            <h2 className="text-4xl md:text-5xl font-bold text-[#1A1A1A] mt-2 tracking-tight">
              Order Your Favourite Food
            </h2>
          </div>

          {/* Navigation */}
          <div className="hidden md:flex gap-3">
            <button
              className="
                food-prev
                w-12 h-12
                rounded-full
                bg-white
                border border-black/[0.08]
                text-[#1A1A1A]
                flex items-center justify-center
                hover:border-[#FF6B35] hover:text-[#FF6B35]
                disabled:opacity-30 disabled:hover:text-[#1A1A1A] disabled:hover:border-black/[0.08]
                transition-all duration-300
                shadow-sm
              "
            >
              <ChevronLeft size={20} />
            </button>

            <button
              className="
                food-next
                w-12 h-12
                rounded-full
                bg-white
                border border-black/[0.08]
                text-[#1A1A1A]
                flex items-center justify-center
                hover:border-[#FF6B35] hover:text-[#FF6B35]
                disabled:opacity-30 disabled:hover:text-[#1A1A1A] disabled:hover:border-black/[0.08]
                transition-all duration-300
                shadow-sm
              "
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        {/* Category Carousel */}
        <div className="category-swiper-wrapper">
          <Swiper
            modules={[Navigation, Grid, Mousewheel]}
            navigation={{
              prevEl: ".food-prev",
              nextEl: ".food-next",
            }}
            mousewheel={{
              forceToAxis: true,
            }}
            grid={{
              rows: 2,
              fill: "row",
            }}
            spaceBetween={30}
            slidesPerView={6}
            slidesPerGroup={6}
            breakpoints={{
              320: {
                slidesPerView: 2,
                slidesPerGroup: 2,
              },
              640: {
                slidesPerView: 3,
                slidesPerGroup: 3,
              },
              768: {
                slidesPerView: 4,
                slidesPerGroup: 4,
              },
              1024: {
                slidesPerView: 6,
                slidesPerGroup: 6,
              },
            }}
            className="!pb-4"
          >
            {categories.map((category) => (
              <SwiperSlide key={category.categoryId} className="!mt-4">
                <div
                  onClick={() => handleCategoryClick(category)}
                  className="group cursor-pointer flex flex-col items-center"
                >
                  <div className="w-28 h-28 rounded-full overflow-hidden relative border border-black/[0.06] shadow-[0_8px_25px_rgba(0,0,0,0.03)] group-hover:border-[#FF6B35]/40 transition-all duration-300 group-hover:shadow-[0_12px_30px_rgba(255,107,53,0.15)]">
                    <img
                      src={category.categoryImageUrl}
                      alt={category.categoryName}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                  </div>

                  <h3 className="mt-4 text-center text-gray-600 group-hover:text-[#FF6B35] font-semibold tracking-wide text-sm transition-colors duration-300">
                    {category.categoryName}
                  </h3>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
};

export default FoodSlider;