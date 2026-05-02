import api from "./axios";

// ✅ GET ALL ITEMS
export const getAllItems = async () => {
  const response = await api.get("/api/menu");
  return response.data;
};

// ✅ GET ITEM BY CATEGORY
export const getItemById = async (id) => {
  const response = await api.get(`/api/menu/category?category=${id}`);
  return response.data;
};

// ✅ ADD ITEM (Admin)
export const addItem1 = async (data) => {
  const response = await api.post("/api/menu", data);
  return response.data;
};

// ✅ UPDATE ITEM
export const updateItem = async (id, data) => {
  const response = await api.put(`/api/items/${id}`, data);
  return response.data;
};

// ✅ DELETE ITEM
export const deleteItem = async (id) => {
  const response = await api.delete(`/api/menu/${id}`);
  return response.data;
};

//
// ⭐ NEW API: GET RESTAURANTS BY MENU ID
//
export const getRestaurantsByMenuId = async (menuId) => {
  const response = await api.get(
    `/api/restaurants/by-menu/${menuId}`
  );
  return response.data;
};