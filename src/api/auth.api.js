import api from "./axios";

// ✅ REGISTER
export const registerAPI = (data) => {
  return api.post("/auth/register", data);
};

// ✅ LOGIN
export const loginAPI = (data) => {
  return api.post("auth/login", data);
};