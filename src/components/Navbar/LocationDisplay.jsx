// components/LocationDisplay.jsx
import { MapPin } from "lucide-react";

export default function LocationDisplay() {
  // 🔥 Dummy data (you can later replace with API / state)
  const city = "Nalgonda";
  const area = "IT Tower";

  return (
    <div className="hidden md:flex flex-col text-sm cursor-pointer">

      {/* Top Line */}
      <div className="flex items-center gap-1 font-semibold text-white">
        <MapPin size={16} />
        {city} ▼
      </div>

      {/* Bottom Line */}
      <span className="text-gray-500 text-xs">
        {area}, {city}
      </span>
      
    </div>
  );
}