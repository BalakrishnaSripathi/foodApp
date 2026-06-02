import { useNavigate } from "react-router-dom";

export default function AdminDashboard() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen p-6 bg-gray-50">
      <h1 className="text-2xl font-bold mb-6">Admin Dashboard</h1>

      <div className="grid md:grid-cols-3 gap-6">

         <div
          onClick={() => navigate("/admin/add-Category")}
          className="card p-6 cursor-pointer hover:scale-105 transition"
        >
          <h2 className="text-lg font-semibold">➕ Add Category</h2>
          <p className="text-sm text-gray-500">Create new food item Category</p>
        </div>
        
        <div
          onClick={() => navigate("/admin/add-item")}
          className="card p-6 cursor-pointer hover:scale-105 transition"
        >
          <h2 className="text-lg font-semibold">➕ Add Item</h2>
          <p className="text-sm text-gray-500">Create new food item</p>
        </div>

        <div
          onClick={() => navigate("/admin/items")}
          className="card p-6 cursor-pointer hover:scale-105 transition"
        >
          <h2 className="text-lg font-semibold">📋 Items List</h2>
          <p className="text-sm text-gray-500">View & manage items</p>
        </div>

      </div>
    </div>
  );
}