import { useNavigate, Link } from "react-router-dom";
import { Soup } from "lucide-react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "react-toastify";

import { loginAPI } from "../../services/authService";
import { getRoleFromToken } from "../../utils/token";
import { useAuth } from "../../hooks/useAuth";

// Schema allows email OR mobile
const loginSchema = z.object({
  identifier: z.string().min(3, "Enter email or mobile number"),
  password: z.string().min(6, "Password is required"),
});

export default function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data) => {
    try {
      const input = data.identifier.trim();

      // 🔥 ALWAYS send as email field
      const payload = {
        email: input, // <-- even mobile goes here
        password: data.password,
      };

      const res = await loginAPI(payload);

      login(res.token);

      toast.success("Login successful 🎉");

      const role = getRoleFromToken();

      if (role === "ADMIN") {
        toast.info("Welcome Admin 🚀");
        navigate("/admin/dashboard");
      } else {
        navigate("/");
      }

    } catch (err) {
      toast.error("Invalid credentials ❌");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-orange-50 via-white to-amber-50 p-4">

      <div className="w-full max-w-md">

        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">

          {/* Header */}
          <div className="bg-gradient-to-r from-orange-500 to-amber-500 text-white text-center p-8">

            <div className="w-16 h-16 mx-auto bg-white/20 rounded-full flex items-center justify-center mb-4">
              <Soup size={28} />
            </div>

            <h2 className="text-3xl font-bold">Welcome Back</h2>
            <p className="text-orange-100 mt-1">
              Sign in with email or mobile
            </p>
          </div>

          {/* Form */}
          <div className="p-8">

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">

              {/* Email or Mobile */}
              <div>
                <label className="text-sm text-gray-700 mb-2 block">
                  Email or Mobile Number
                </label>

                <input
                  {...register("identifier")}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-orange-400"
                  placeholder="Enter email or mobile number"
                />

                {errors.identifier && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.identifier.message}
                  </p>
                )}
              </div>

              {/* Password */}
              <div>
                <label className="text-sm text-gray-700 mb-2 block">
                  Password
                </label>

                <input
                  type="password"
                  {...register("password")}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-orange-400"
                  placeholder="Enter your password"
                />

                {errors.password && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.password.message}
                  </p>
                )}
              </div>

              {/* Options */}
              <div className="flex justify-between items-center text-sm">
                <label className="flex items-center gap-2">
                  <input type="checkbox" />
                  Remember me
                </label>

                <Link to="/forgot-password" className="text-orange-500 cursor-pointer">
  Forgot password?
</Link>
              </div>

              {/* Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-gradient-to-r from-orange-500 to-amber-500 text-white py-3 rounded-lg font-medium hover:opacity-90 transition shadow-md"
              >
                {isSubmitting ? "Signing in..." : "Sign In"}
              </button>

            </form>

            {/* Footer */}
            <p className="text-center text-sm mt-6">
              Don’t have an account?{" "}
              <Link to="/signup" className="text-orange-500 font-medium">
                Create Account
              </Link>
            </p>

          </div>
        </div>
      </div>
    </div>
  );
}