import React from "react";

export default function CategoryCard({ name, image, onClick }) {
  return (
    <div
      onClick={onClick}
      className="
        cursor-pointer 
        bg-white 
        rounded-2xl 
        shadow-sm 
        hover:shadow-xl 
        transition-all duration-300 
        p-3 sm:p-4 md:p-5 
        flex flex-col items-center text-center
        hover:scale-105 active:scale-95
      "
    >
      {/* Image */}
      <div className="w-14 h-14 sm:w-20 sm:h-20 md:w-24 md:h-24 mb-2 sm:mb-3 flex items-center justify-center">
  <img
    src={image || "https://via.placeholder.com/100"}
    alt={name}
    className="w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 object-cover rounded-2xl"
  />
</div>

      {/* Title */}
      <h3 className="text-sm sm:text-base md:text-lg font-semibold text-[#474747]">
        {name}
      </h3>
    </div>
  );
}