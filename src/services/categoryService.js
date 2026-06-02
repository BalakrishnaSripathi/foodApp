import api from "./axios";

export const addcategory = async (data) => {
  const response = await api.post("/api/categories", data);
  return response.data;
}