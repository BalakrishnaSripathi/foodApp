import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getAllItems, deleteItem,getItemById } from "../../services/itemService";

export default function ItemsList() {
  const [items, setItems] = useState([]);
  const [category, setCategory] = useState("ALL"); // ✅ category state
  const navigate = useNavigate();

  // ✅ Fetch items (ALL or by category)
  const fetchItems = async () => {
    try {
      let res;

      if (category === "ALL") {
        res = await getAllItems();
      } else {
        res = await getItemById(category);
      }

      setItems(res);
    } catch (err) {
      console.error("Error fetching items:", err);
    }
  };

  useEffect(() => {
    fetchItems();
  }, [category]); // ✅ refetch when category changes

  const handleDelete = async (id) => {
    await deleteItem(id);
    fetchItems();
  };

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold mb-4">Items List</h1>

      {/* ✅ Category Filter */}
      <div className="mb-4">
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="border p-2 rounded"
        >
          <option value="ALL">All</option>
          <option value="STARTER">Starter</option>
              <option value="MAIN_COURSE">Main Course</option>
              <option value="DESSERT">Dessert</option>
              <option value="BEVERAGE">Beverage</option>
              <option value="ICE_CREAM">Ice_Cream</option>
              <option value="SOUP">Soup</option>
              <option value="SALAD">Salad</option>
              <option value="BREAD">Bread</option>
              <option value="RICE">Rice</option>
              <option value="COMBO">Combo</option><option value="STARTER">Starter</option>
              <option value="MAIN_COURSE">Main Course</option>
              <option value="DESSERT">Dessert</option>
              <option value="BEVERAGE">Beverage</option>
              <option value="ICE_CREAM">Ice_Cream</option>
              <option value="SOUP">Soup</option>
              <option value="SALAD">Salad</option>
              <option value="BREAD">Bread</option>
              <option value="RICE">Rice</option>
              <option value="COMBO">Combo</option>
        </select>
      </div>

      {/* Items Grid */}
      <div className="grid md:grid-cols-3 gap-4">
        {items.map((item) => (
          <div key={item.id} className="card p-4">
            <h2 className="font-semibold">{item.name}</h2>
            <p className="text-sm">{item.description}</p>
            <p className="text-orange-500 font-bold">₹{item.price}</p>

            <div className="flex gap-2 mt-3">
              <button
                onClick={() => navigate(`/admin/edit/${item.id}`)}
                className="px-3 py-1 border rounded"
              >
                Edit
              </button>

              <button
                onClick={() => handleDelete(item.id)}
                className="px-3 py-1 border text-red-500 rounded"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}