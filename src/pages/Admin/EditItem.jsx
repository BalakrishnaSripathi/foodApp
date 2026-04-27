import { useForm } from "react-hook-form";
import { useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getItemByIdAPI, updateItemAPI } from "../../services/itemService";

export default function EditItem() {
  const { id } = useParams();
  const navigate = useNavigate();

  const { register, handleSubmit, reset } = useForm();

  useEffect(() => {
    const fetchItem = async () => {
      const data = await getItemByIdAPI(id);
      reset(data);
    };
    fetchItem();
  }, [id, reset]);

  const onSubmit = async (data) => {
    await updateItemAPI(id, data);
    alert("Updated ✅");
    navigate("/admin/items");
  };

  return (
    <div className="auth-container">
      <div className="card p-6 w-full max-w-xl">
        <h2 className="text-xl font-bold mb-4">Edit Item</h2>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">

          <input {...register("name")} className="input" />
          <textarea {...register("description")} className="input" />
          <input type="number" {...register("price")} className="input" />

          <select {...register("category")} className="input">
            <option value="STARTER">Starter</option>
            <option value="MAIN">Main</option>
            <option value="DESSERT">Dessert</option>
          </select>

          <button className="btn-primary">Update Item</button>

        </form>
      </div>
    </div>
  );
}