import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";
import { clearToken } from "../../utils/token";

export default function Logout() {
  const navigate = useNavigate();
  const { setUser } = useAuth(); // 👈 make sure AuthContext exposes this

  useEffect(() => {
    // ✅ clear JWT
    clearToken();

    // ✅ clear user state
    setUser(null);

    // ✅ redirect after short delay
    const timer = setTimeout(() => {
      navigate("/login");
    }, 800);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white shadow-lg rounded-xl px-8 py-6 text-center">
        <h1 className="text-xl font-semibold text-gray-800">
          Logging out...
        </h1>
        <p className="text-sm text-gray-500 mt-2">
          Please wait while we sign you out
        </p>

        {/* Loader */}
        <div className="mt-4 flex justify-center">
          <div className="w-6 h-6 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
        </div>
      </div>
    </div>
  );
}