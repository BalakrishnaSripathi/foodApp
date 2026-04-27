import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getAllItems,deleteItem } from "../../services/itemService";

export default function ItemsList() {
  const [items, setItems] = useState([]);
  const navigate = useNavigate();

  const fetchItems = async () => {
    const res = await getAllItems();
    setItems(res);
  };

  useEffect(() => {
    fetchItems();
  }, []);

  const handleDelete = async (id) => {
    await deleteItem(id);
    fetchItems();
  };

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold mb-4">Items List</h1>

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