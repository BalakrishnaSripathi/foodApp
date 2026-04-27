import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { getUserFromToken } from "./utils/token";
import AppRoutes from "./routes/AppRoutes";

export default function App() {
  const navigate = useNavigate();

  useEffect(() => {
    const user = getUserFromToken();

    if (user?.role === "ADMIN") {
      navigate("/admin/dashboard");
    }
  }, []);

  return <AppRoutes />;
}