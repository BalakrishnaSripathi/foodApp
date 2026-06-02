import api from "./axios";

// ✅ REGISTER
export const registerAPI = (data) => {
  return api.post("/auth/register", data);
};

// ✅ LOGIN
export const loginAPI = (data) => {
  return api.post("auth/login", data);
};


export const filterByCategory = (
  category,
  page = 0,
  size = 10
) => {
  return api.get("/api/menu/filterByCategory", {
    params: {
      category,
      page,
      size,
    },
  });
};