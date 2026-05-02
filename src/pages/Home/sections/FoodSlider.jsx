import React, { useEffect, useState, useRef } from "react";
import axios from "axios";
import { getAllItems } from "../../../services/itemService";
import * as food from "../../../assets/food-images";

const FoodSlider = () => {
  const [items, setItems] = useState([]);
  const [restaurants, setRestaurants] = useState([]);
  const [selectedMenu, setSelectedMenu] = useState(null);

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

  // ✅ fetch restaurants by menu id
  const handleItemClick = async (menuId) => {
    try {
      setSelectedMenu(menuId);

      const res = await axios.get(
        `http://localhost:8081/api/restaurants/by-menu/${menuId}`
      );

      setRestaurants(res.data);
    } catch (error) {
      console.error("Error fetching restaurants:", error);
    }
  };

  const scroll = (direction) => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;

      const scrollTo =
        direction === "left"
          ? scrollLeft - clientWidth
          : scrollLeft + clientWidth;

      scrollRef.current.scrollTo({ left: scrollTo, behavior: "smooth" });
    }
  };

  return (
    <section className="max-w-[1200px] mx-auto px-4 py-8">

      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-2xl font-extrabold text-[#02060c]">
          Order our best food options
        </h2>

        <div className="flex gap-3">
          <button
            onClick={() => scroll("left")}
            className="w-9 h-9 bg-gray-200 rounded-full"
          >
            ←
          </button>
          <button
            onClick={() => scroll("right")}
            className="w-9 h-9 bg-gray-200 rounded-full"
          >
            →
          </button>
        </div>
      </div>

      {/* Food Slider */}
      <div
        ref={scrollRef}
        className="grid grid-flow-col grid-rows-2 gap-x-8 gap-y-4 overflow-x-auto scroll-smooth no-scrollbar"
      >
        {items.map((item) => (
          <div
            key={item.id}
            onClick={() => handleItemClick(item.id)}
            className={`w-[144px] cursor-pointer transition-transform hover:scale-105 ${
              selectedMenu === item.id ? "opacity-100" : "opacity-80"
            }`}
          >
            <div className="w-full aspect-square flex items-center justify-center">
              <img
                src={food[item.name] || food["DefaultImage"]}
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

      {/* ✅ RESTAURANT LIST */}
      {restaurants.length > 0 && (
        <div className="mt-10">
          <h3 className="text-xl font-bold mb-4">
            Restaurants Available
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {restaurants.map((r) => (
              <div
                key={r.id}
                className="p-4 border rounded-lg shadow-sm hover:shadow-md transition"
              >
                <h4 className="font-semibold text-lg">{r.name}</h4>
                <p className="text-sm text-gray-500">{r.address}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      <hr className="mt-12 border-gray-100" />
    </section>
  );
};

export default FoodSlider;