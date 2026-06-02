import React, { useEffect, useState } from "react";
import axios from "axios";
import { useLocation } from "react-router-dom";
import {
  Filter,
  Clock3,
  IndianRupee,
  ChevronDown,
  X,
  Check
} from "lucide-react";
import { filterByCategory } from "../../api/auth.api";

const CategoryPage = () => {
  const location = useLocation();
  const categoryName = location.state?.categoryName || "";

  const [items, setItems] = useState([]);
  const [page, setPage] = useState(0);

  // Filter Pop Card Panel Visibility Toggle
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Active filter states
  const [foodTypeFilter, setFoodTypeFilter] = useState("ALL"); // ALL, VEG, NON_VEG
  const [speedFilter, setSpeedFilter] = useState(false); // true/false for 10-20 mins express
  const [sortBy, setSortBy] = useState("DEFAULT"); // DEFAULT, LOW_TO_HIGH, HIGH_TO_LOW
  
  // Advanced Filter Card Cost States
  const [priceRange, setPriceRange] = useState("ALL"); // ALL, LESS_300, 300_600, GREATER_600

  useEffect(() => {
    loadMenuItems(0);
  }, [categoryName]);

  const loadMenuItems = async (pageNo) => {
    try {
      const response = await filterByCategory(
        categoryName,
        pageNo,
        10
      );

      const data = response.data;

      if (pageNo === 0) {
        setItems(data.content || []);
      } else {
        setItems((prev) => [
          ...prev,
          ...(data.content || []),
        ]);
      }

      setPage(pageNo);
    } catch (error) {
      console.error("Error fetching menu items:", error);
    }
  };

  // Process filters locally instantly 
  const processedItems = React.useMemo(() => {
    let result = [...items];

    // 1. Veg / Non-Veg Filtering
    if (foodTypeFilter !== "ALL") {
      result = result.filter((item) => item.foodType === foodTypeFilter);
    }

    // 2. 10/20 Mins Express Delivery Filtering
    if (speedFilter) {
      result = result.filter((item) => item.preparationTime <= 20);
    }

    // 3. Price Range Filtering (From Modal Options)
    if (priceRange === "LESS_300") {
      result = result.filter((item) => item.price < 300);
    } else if (priceRange === "300_600") {
      result = result.filter((item) => item.price >= 300 && item.price <= 600);
    } else if (priceRange === "GREATER_600") {
      result = result.filter((item) => item.price > 600);
    }

    // 4. Sort Mechanics
    if (sortBy === "LOW_TO_HIGH") {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === "HIGH_TO_LOW") {
      result.sort((a, b) => b.price - a.price);
    }

    return result;
  }, [items, foodTypeFilter, speedFilter, priceRange, sortBy]);

  return (
    <div className="min-h-screen bg-[#F9FAFB] text-gray-900 relative overflow-hidden">
      
      {/* Background Glow Designs */}
      <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-emerald-500/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-1/3 right-1/4 w-[500px] h-[500px] bg-amber-500/5 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-12 relative z-10">
        
        {/* Header Block */}
        <div className="mb-12">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight text-gray-900 capitalize">
            {categoryName || "Our Menu"}
          </h1>
          <p className="text-gray-500 mt-3 text-sm sm:text-base max-w-xl font-normal leading-relaxed">
            Explore delicious food options crafted beautifully with premium, fresh ingredients.
          </p>
        </div>

        {/* Filters Top Bar Navigation */}
        <div className="flex gap-3 overflow-x-auto pb-4 mb-14 no-scrollbar items-center">
          
          {/* Main Filter Action Toggle Button (Launches Center Modal) */}
          <button 
            onClick={() => setIsModalOpen(true)}
            className="shrink-0 px-5 py-2.5 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm flex items-center gap-2 shadow-sm transition-all duration-300"
          >
            <Filter size={15} />
            Filter {priceRange !== "ALL" && "• 1"}
          </button>

          {/* 10/20 Mins Delivery Switch */}
          <button 
            onClick={() => setSpeedFilter(!speedFilter)}
            className={`shrink-0 px-5 py-2.5 rounded-full border text-sm font-medium transition-all duration-300 ${
              speedFilter 
                ? "bg-emerald-50 border-emerald-500 text-emerald-700 font-semibold" 
                : "bg-white border-gray-200 text-gray-600 hover:border-gray-300"
            }`}
          >
            10 Mins Delivery
          </button>

          {/* Veg Toggle options */}
          <button 
            onClick={() => setFoodTypeFilter(foodTypeFilter === "VEG" ? "ALL" : "VEG")}
            className={`shrink-0 px-5 py-2.5 rounded-full border text-sm font-medium transition-all duration-300 ${
              foodTypeFilter === "VEG"
                ? "bg-emerald-50 border-emerald-500 text-emerald-700 font-semibold"
                : "bg-white border-gray-200 text-gray-600 hover:border-gray-300"
            }`}
          >
            Veg
          </button>

          <button 
            onClick={() => setFoodTypeFilter(foodTypeFilter === "NON_VEG" ? "ALL" : "NON_VEG")}
            className={`shrink-0 px-5 py-2.5 rounded-full border text-sm font-medium transition-all duration-300 ${
              foodTypeFilter === "NON_VEG"
                ? "bg-red-50 border-red-500 text-red-700 font-semibold"
                : "bg-white border-gray-200 text-gray-600 hover:border-gray-300"
            }`}
          >
            Non-Veg
          </button>

          {/* Cost for Two Sorting Dropdown */}
          <div className="relative shrink-0">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="appearance-none pl-5 pr-10 py-2.5 rounded-full bg-white border border-gray-200 text-gray-600 font-medium text-sm hover:border-gray-300 focus:outline-none cursor-pointer transition-all duration-300"
            >
              <option value="DEFAULT">Cost For Two</option>
              <option value="LOW_TO_HIGH">Price: Low to High</option>
              <option value="HIGH_TO_LOW">Price: High to Low</option>
            </select>
            <ChevronDown size={14} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
          </div>
        </div>

        {/* Dynamic Card Display Grid */}
        <div className="flex items-center gap-4 mb-8">
          <h2 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight">
            Items To Explore
          </h2>
          <div className="h-0.5 flex-1 bg-gray-200 rounded-full" />
        </div>

        {processedItems.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-[2.5rem] border border-gray-100 shadow-sm">
            <p className="text-gray-400 font-medium">No items match your configurations.</p>
            <button 
              onClick={() => { setFoodTypeFilter("ALL"); setSpeedFilter(false); setPriceRange("ALL"); setSortBy("DEFAULT"); }}
              className="mt-4 text-sm font-bold text-emerald-600 underline"
            >
              Clear All Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-8">
            {processedItems.map((item) => (
              <div
                key={item.menuId}
                className="group bg-white rounded-[2.5rem] overflow-hidden border border-gray-100 p-3.5 flex flex-col justify-between transition-all duration-500 hover:shadow-[0_30px_50px_rgba(0,0,0,0.05)] hover:-translate-y-1.5"
              >
                <div>
                  <div className="w-full h-48 sm:h-52 rounded-[2rem] overflow-hidden relative bg-gray-50">
                    <img
                      src={item.imageUrl}
                      alt={item.itemName}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    
                  </div>

                  <div className="pt-5 px-1.5">
                    <h3 className="text-lg font-bold text-gray-900 tracking-tight line-clamp-1 group-hover:text-emerald-600 transition-colors duration-300">
                      {item.itemName}
                    </h3>
                    <p className="text-gray-500 text-xs mt-1.5 line-clamp-2 leading-relaxed font-normal">
                      {item.description}
                    </p>
                  </div>
                </div>

                <div className="px-1.5 pt-5">
                  <div className="flex justify-between items-center bg-gray-50 rounded-2xl p-3 border border-gray-100">
                    <div className="flex items-center font-extrabold text-emerald-600 text-lg tracking-tight">
                      <IndianRupee size={15} className="stroke-[2.5]" />
                      {item.price}
                    </div>
                    <div className="flex items-center gap-1.5 text-gray-500 font-semibold text-xs">
                      <Clock3 size={13} className="text-gray-400" />
                      {item.preparationTime} min
                    </div>
                  </div>
                  <button className="w-full mt-4 bg-amber-500 hover:bg-amber-600 text-white py-3 rounded-full font-bold text-sm transition-all duration-300">
                    Add To Cart
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Server Side Infinite Load Trigger Button */}
        {items.length > 0 && (
          <div className="flex justify-center mt-16 relative">
            <button
              onClick={() => loadMenuItems(page + 1)}
              className="bg-white hover:bg-gray-50 text-gray-700 border border-gray-200 px-10 py-4 rounded-full font-bold text-sm tracking-wide transition-all duration-300"
            >
              Load More Items
            </button>
          </div>
        )}
      </div>

      {/* CENTERED POP-UP FILTER CARD MODAL */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          
          {/* Dimmed Backdrop Tint */}
          <div 
            className="absolute inset-0 bg-black/40 backdrop-blur-xs transition-opacity animate-fade-in"
            onClick={() => setIsModalOpen(false)}
          />

          {/* Centered Target Filter Card */}
          <div className="relative w-full max-w-md bg-white rounded-[2.5rem] border border-gray-100 shadow-2xl flex flex-col overflow-hidden p-6 z-10 scale-in-center animate-out fade-out zoom-out-95 duration-200">
            
            {/* Modal Header layout */}
            <div className="flex justify-between items-center pb-4 border-b border-gray-100">
              <h3 className="text-xl font-black text-gray-900 tracking-tight">Filters</h3>
              <button 
                onClick={() => setIsModalOpen(false)}
                className="p-2 hover:bg-gray-100 rounded-full text-gray-500 transition-colors"
              >
                <X size={18} />
              </button>
            </div>

            {/* Price Selection Radio List Body */}
            <div className="my-6">
              <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-4">
                FILTER BY COST
              </h4>
              
              <div className="space-y-2.5">
                {[
                  { label: "All Prices", value: "ALL" },
                  { label: "Less than Rs. 300", value: "LESS_300" },
                  { label: "Rs.300 - Rs.600", value: "300_600" },
                  { label: "Greater than Rs. 600", value: "GREATER_600" },
                ].map((option) => (
                  <button
                    key={option.value}
                    onClick={() => setPriceRange(option.value)}
                    className={`w-full text-left px-5 py-3.5 rounded-2xl border text-sm font-semibold flex justify-between items-center transition-all duration-200 ${
                      priceRange === option.value
                        ? "bg-emerald-50 border-emerald-500 text-emerald-700"
                        : "bg-gray-50 border-gray-50/50 border-transparent text-gray-600 hover:bg-gray-100/70"
                    }`}
                  >
                    {option.label}
                    {priceRange === option.value && <Check size={16} className="text-emerald-600" />}
                  </button>
                ))}
              </div>
            </div>

            {/* Sticky Actions Control Footer bar */}
            <div className="pt-4 border-t border-gray-100 flex gap-3">
              <button
                onClick={() => { setPriceRange("ALL"); setIsModalOpen(false); }}
                className="flex-1 py-3.5 rounded-full border border-gray-200 text-gray-500 text-sm font-bold hover:bg-gray-50 transition-all"
              >
                Clear All
              </button>
              <button
                onClick={() => setIsModalOpen(false)}
                className="flex-1 py-3.5 rounded-full bg-emerald-600 text-white text-sm font-bold hover:bg-emerald-700 transition-all shadow-md shadow-emerald-600/10"
              >
                Apply Filters
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CategoryPage;