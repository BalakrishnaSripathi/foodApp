import { jwtDecode } from "jwt-decode";

// ✅ store token
export const setToken = (token) => {
  localStorage.setItem("token", token);
};

// ✅ get token
export const getToken = () => {
  return localStorage.getItem("token");
};

// ✅ remove token
export const clearToken = () => {
  localStorage.removeItem("token");
};

// ✅ decode token
export const getUserFromToken = () => {
  try {
    const token = getToken();
    if (!token) return null;

    const decoded = jwtDecode(token);

    return decoded; 
    // example:
    // { sub: "email", role: "ADMIN", exp: 123456 }
  } catch {
    return null;
  }
};

// ✅ get role directly
export const getRoleFromToken = () => {
  const user = getUserFromToken();
  return user?.role || null;
};