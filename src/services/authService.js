import api from "./axios";

// ✅ REGISTER
export const registerUser = async (data) => {
  const response = await api.post("/auth/register", data);
  return response.data;
};

// ✅ LOGIN
export const loginAPI = async (data) => {
  const response = await api.post("/auth/login", data);

  // Save token if backend returns it
  if (response.data?.token) {
    localStorage.setItem("token", response.data.token);
  }

  return response.data;
};
// ✅ LOGOUT
export const logoutUser = () => {
  localStorage.removeItem("token");
};