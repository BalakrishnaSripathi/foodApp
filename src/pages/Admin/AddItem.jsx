import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { addItem1 } from "../../services/itemService"; // ✅ fixed name
import { useNavigate } from "react-router-dom";

const schema = z.object({
  name: z.string().min(2, "Name is required"),
  description: z.string().min(5, "Description too short"),
  price: z.coerce.number().min(1, "Price must be > 0"),
  category: z.enum(["STARTER", "MAIN", "DESSERT"]),
  available: z.boolean(),
  rating: z.coerce.number().min(0).max(5),
});

export default function AddItem() {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(schema),
    defaultValues: { available: true, rating: 0 },
  });

  const onSubmit = async (data) => {
    await addItem1(data); // ✅ fixed
    alert("Item Added ✅");
    navigate("/admin/items");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      
      <div className="w-full max-w-xl bg-white shadow-xl rounded-2xl p-8">
        
        <h2 className="text-2xl font-bold text-center mb-6 text-gray-800">
          Add New Item 🍔
        </h2>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">

          {/* Name */}
          <div>
            <label className="block text-sm font-medium mb-1">Item Name</label>
            <input
              {...register("name")}
              placeholder="Enter item name"
              className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-400 outline-none"
            />
            {errors.name && (
              <p className="text-red-500 text-sm">{errors.name.message}</p>
            )}
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium mb-1">Description</label>
            <textarea
              {...register("description")}
              placeholder="Enter description"
              rows="3"
              className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-400 outline-none"
            />
            {errors.description && (
              <p className="text-red-500 text-sm">{errors.description.message}</p>
            )}
          </div>

          {/* Price */}
          <div>
            <label className="block text-sm font-medium mb-1">Price (₹)</label>
            <input
              type="number"
              {...register("price")}
              placeholder="Enter price"
              className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-400 outline-none"
            />
            {errors.price && (
              <p className="text-red-500 text-sm">{errors.price.message}</p>
            )}
          </div>

          {/* Category */}
          <div>
            <label className="block text-sm font-medium mb-1">Category</label>
            <select
              {...register("category")}
              className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-400 outline-none"
            >
              <option value="">Select Category</option>
              <option value="STARTER">Starter</option>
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
            {errors.category && (
              <p className="text-red-500 text-sm">Category is required</p>
            )}
          </div>

          {/* Available */}
          <div className="flex items-center gap-2">
            <input type="checkbox" {...register("available")} className="w-4 h-4" />
            <label className="text-sm">Available</label>
          </div>

          {/* Rating */}
          <div>
            <label className="block text-sm font-medium mb-1">Rating (0–5)</label>
            <input
              type="number"
              step="0.1"
              {...register("rating")}
              className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-400 outline-none"
            />
            {errors.rating && (
              <p className="text-red-500 text-sm">Rating must be 0–5</p>
            )}
          </div>

          {/* Button */}
          <button
            type="submit"
            className="w-full bg-blue-500 text-white py-2 rounded-lg font-semibold hover:bg-blue-600 active:scale-95 transition"
          >
            Add Item
          </button>

        </form>
      </div>
    </div>
  );
}