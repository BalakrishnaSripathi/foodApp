import React from "react";
import FoodCard from "../../../components/FoodCard/FoodCard";
import { foodItems } from "../../../constants/data";

export default function PopularFoods() {
  return (
    <section className="p-5 sm:p-8 md:p-10 bg-gray-50">
      
      {/* Heading */}
      <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-6 text-center">
        Popular Dishes
      </h2>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
        {foodItems.map((item) => (
          <FoodCard key={item.id} item={item} />
        ))}
      </div>

    </section>
  );
}