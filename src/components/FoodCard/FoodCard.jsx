import React from "react";

export default function FoodCard({ item }) {
  return (
    <div className="bg-white rounded-2xl shadow hover:shadow-lg transition p-3 sm:p-4 w-full">
      
      {/* Image */}
      <img
        src={item.image}
        alt={item.name}
        className="w-full h-32 sm:h-40 md:h-44 lg:h-48 object-cover rounded-xl"
      />

      {/* Content */}
      <div className="mt-2 sm:mt-3">
        <h3 className="text-base sm:text-lg md:text-xl font-semibold">
          {item.name}
        </h3>
        <p className="text-gray-600 text-sm sm:text-base">
          ₹{item.price}
        </p>
      </div>

      {/* Button */}
      <button className="mt-2 sm:mt-3 w-full bg-orange-500 text-white py-1.5 sm:py-2 rounded-lg text-sm sm:text-base hover:bg-orange-600">
        Add to Cart
      </button>
    </div>
  );
}