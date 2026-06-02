import React from "react";
import { Quote, Star } from "lucide-react";
import { motion } from "framer-motion";

const reviews = [
  {
    name: "Alex Thompson",
    role: "Food Blogger",
    comment: "The truffle burger is a game changer. The delivery was so fast the fries were still crispy—rare find!",
    rating: 5,
    image: "https://i.pravatar.cc/150?u=alex"
  },
  {
    name: "Priya Sharma",
    role: "Regular Customer",
    comment: "I love the premium feel of the app and the food quality matches it perfectly. The sushi is always fresh.",
    rating: 5,
    image: "https://i.pravatar.cc/150?u=priya"
  },
  {
    name: "Marcus Chen",
    role: "Chef",
    comment: "As someone in the industry, I'm picky. This place uses top-tier ingredients. Highly recommended.",
    rating: 4,
    image: "https://i.pravatar.cc/150?u=marcus"
  }
];

export default function Testimonials() {
  return (
    <section className="relative bg-[#FAFAF8] py-24 px-5 sm:px-8 md:px-10 overflow-hidden border-t border-black/[0.04]">
      
      {/* Warm background glow matching previous sections */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#FF6B35]/5 blur-[120px] rounded-full pointer-events-none" />

      {/* Heading */}
      <div className="relative z-10 text-center mb-16">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#1A1A1A] mb-4 tracking-tight">
          What Our <span className="text-[#FF6B35]">Customers</span> Say
        </h2>
        <p className="text-[#6B7280] max-w-xl mx-auto text-sm sm:text-base font-normal leading-relaxed">
          Don't just take our word for it—hear from the foodies who make us their top choice every day.
        </p>
      </div>

      {/* Grid */}
      <div className="relative z-10 max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {reviews.map((rev, i) => (
          <motion.div
            key={i}
            whileHover={{ y: -10 }}
            className="group bg-white border border-black/[0.03] p-8 rounded-[2.5rem] relative transition-all duration-300 hover:border-[#FF6B35]/30 hover:shadow-[0_20px_50px_rgba(255,107,53,0.06)] shadow-[0_10px_35px_rgba(0,0,0,0.02)]"
          >
            {/* Quote Icon - Light Brand Layered Badge */}
            <div className="absolute -top-5 left-8 bg-[#FF6B35] p-3.5 rounded-2xl shadow-[0_8px_20px_rgba(255,107,53,0.25)]">
              <Quote size={18} className="text-white fill-white" />
            </div>

            {/* Rating */}
            <div className="flex gap-1 mb-6 mt-3">
              {[...Array(5)].map((_, index) => (
                <Star 
                  key={index} 
                  size={15} 
                  className={`${index < rev.rating ? "text-[#FF6B35] fill-[#FF6B35]" : "text-gray-200"}`} 
                />
              ))}
            </div>

            {/* Comment */}
            <p className="text-[#6B7280] text-lg italic leading-relaxed mb-8">
              "{rev.comment}"
            </p>

            {/* User Info */}
            <div className="flex items-center gap-4 border-t border-black/[0.04] pt-6">
              <div className="h-12 w-12 rounded-full overflow-hidden border-2 border-[#FF6B35]/10 shadow-sm">
                <img src={rev.image} alt={rev.name} className="h-full w-full object-cover" />
              </div>
              <div>
                <h4 className="text-[#1A1A1A] font-bold text-base tracking-tight">{rev.name}</h4>
                <p className="text-[#FF6B35] text-xs uppercase tracking-wider font-semibold mt-0.5">{rev.role}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}