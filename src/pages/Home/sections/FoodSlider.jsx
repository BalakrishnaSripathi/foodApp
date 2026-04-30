import React, { useEffect, useState, useRef } from 'react';
import { getAllItems } from "../../../services/itemService";
import * as food from "../../../assets/food-images"; 

const FoodSlider = () => {
  const [items, setItems] = useState([]);
  const scrollRef = useRef(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await getAllItems();
        setItems(data);
      } catch (error) {
        console.error("Error fetching food items:", error);
      }
    };
    fetchData();
  }, []);

  const scroll = (direction) => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      // Scrolling by clientWidth slides one full "page" of items
      const scrollTo = direction === 'left' 
        ? scrollLeft - clientWidth 
        : scrollLeft + clientWidth;
      
      scrollRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' });
    }
  };

  return (
    <section id="next-section" className="max-w-[1200px] mx-auto px-4 py-8">
      {/* Header Section */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-2xl font-extrabold text-[#02060c] tracking-tight">
          Order our best food options
        </h2>
        <div className="flex gap-3">
          <button 
            onClick={() => scroll('left')}
            className="flex items-center justify-center w-9 h-9 bg-gray-200 rounded-full hover:bg-gray-300 transition-colors"
          >
            <span className="text-lg">←</span>
          </button>
          <button 
            onClick={() => scroll('right')}
            className="flex items-center justify-center w-9 h-9 bg-gray-200 rounded-full hover:bg-gray-300 transition-colors"
          >
            <span className="text-lg">→</span>
          </button>
        </div>
      </div>

      {/* Slider Wrapper with 2 Rows */}
      <div 
        ref={scrollRef}
        className="grid grid-flow-col grid-rows-2 gap-x-8 gap-y-4 overflow-x-auto scroll-smooth no-scrollbar"
        style={{ msOverflowStyle: 'none', scrollbarWidth: 'none' }}
      >
        {items.map((item) => (
          <div 
            key={item.id}
            onClick={() => window.location.href = `/restaurant/${item.id}`}
            className="w-[144px] cursor-pointer transition-transform duration-200 hover:scale-105 active:scale-95 flex-shrink-0"
          >
            <div className="w-full aspect-square flex items-center justify-center">
              <img 
                src={food[item.name] || food['DefaultImage']} 
                alt={item.name}
                className="w-full h-full object-contain"
              />
            </div>
            <p className="mt-1 text-center text-[18px] font-medium text-[#02060ccc]">
              {item.name}
            </p>
          </div>
        ))}
      </div>
      
      <hr className="mt-12 border-gray-100" />
    </section>
  );
};

export default FoodSlider;