import { useEffect, useState } from "react";
import { getAllItems } from "../../../services/itemService";
import * as food from "../../../assets/food-images";

export default function FoodCarousel() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    fetchItems();
  }, []);

  const fetchItems = async () => {
    try {
      const res = await getAllItems();
      setItems(res);
    } catch (err) {
      console.error(err);
    }
  };

  // ✅ convert item name → key
  const getImage = (name) => {
    const key = name.toLowerCase().replace(/\s/g, "");
    return food[key] || "/food.png";
  };

  return (
    <div className="px-6 py-10">
      <h2 className="text-2xl font-semibold mb-6">
        Order our best food options
      </h2>

      <div className="flex gap-8 overflow-x-auto scrollbar-hide">
        {items.map((item) => (
          <div
            key={item.id}
            className="flex flex-col items-center min-w-[120px]"
          >
            <img
              src={getImage(item.name)} // ✅ FIXED
              alt={item.name}
              className="w-24 h-24 object-cover rounded-full shadow-md"
            />
            <p className="mt-2 text-sm font-medium">{item.name}</p>
          </div>
        ))}
      </div>
    </div>
  );
}