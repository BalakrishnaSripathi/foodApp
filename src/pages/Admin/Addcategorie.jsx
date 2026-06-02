import React, { useState } from "react";
import { useCloudinaryUpload } from "../../components/useCloudinaryUpload";
import { addcategory } from "../../services/categoryService";

const CreateCategory = () => {
  const { uploadFile } = useCloudinaryUpload();

  const [categoryName, setCategoryName] = useState("");
  const [imageFile, setImageFile] = useState(null);
  const [loading, setLoading] = useState(false);

  // handle image select
  const handleImageChange = (e) => {
    setImageFile(e.target.files[0]);
  };

  // submit category
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!categoryName || !imageFile) {
      alert("Please enter category name and image");
      return;
    }

    try {
      setLoading(true);

      // 1. Upload image to Cloudinary
      const imageUrl = await uploadFile(imageFile);

      // 2. Prepare payload
      const payload = {
        categoryName,
        categoryImageUrl: imageUrl,
      };

      const res = addcategory(payload);

      console.log(res);


      alert("Category created successfully!");

      // reset form
      setCategoryName("");
      setImageFile(null);
    } catch (error) {
      console.error(error);
      alert("Failed to create category");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-white shadow-lg rounded-2xl">
      <h2 className="text-2xl font-bold mb-4 text-center">
        🍽️ Create Category
      </h2>

      <form onSubmit={handleSubmit} className="space-y-4">

        {/* Category Name */}
        <input
          type="text"
          placeholder="Category Name (e.g. Starters)"
          value={categoryName}
          onChange={(e) => setCategoryName(e.target.value)}
          className="w-full border p-2 rounded-lg"
        />

        {/* Image Upload */}
        <input
          type="file"
          accept="image/*"
          onChange={handleImageChange}
          className="w-full"
        />

        {/* Preview */}
        {imageFile && (
          <p className="text-sm text-gray-600">
            Selected: {imageFile.name}
          </p>
        )}

        {/* Submit Button */}
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-orange-500 hover:bg-orange-600 text-white p-2 rounded-lg"
        >
          {loading ? "Creating..." : "Create Category"}
        </button>
      </form>
    </div>
  );
};

export default CreateCategory;