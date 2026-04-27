import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { registerAPI } from "../../api/auth.api";
import { useNavigate } from "react-router-dom";
import { Soup } from "lucide-react";

// ✅ Schema
const registerSchema = z.object({
  name: z.string().min(3, "Name must be at least 3 characters"),
  email: z.string().email("Invalid email address"),
  password: z.string().min(8, "Password must be at least 8 characters"),
  terms: z.boolean().refine((val) => val === true, {
    message: "Accept Terms & Conditions",
  }),
});

export default function Register() {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(registerSchema),
  });

  const onSubmit = async (data) => {
    try {
      const payload = {
        name: data.name,
        email: data.email,
        password: data.password,
      };
      console.log(payload);

      await registerAPI(payload);

      alert("Registration successful ✅");
      navigate("/signin");

    } catch (err) {
      alert("Registration failed ❌");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-orange-50 via-white to-amber-50 p-4">
      
      <div className="w-full max-w-md">
        
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">

          {/* 🔶 Header */}
          <div className="bg-gradient-to-r from-orange-500 to-amber-500 p-8 text-white text-center">
            
            <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <Soup size={28} />
            </div>

            <h1 className="text-3xl font-bold mb-2">
              Join Our Community
            </h1>
            <p className="text-orange-100">
              Create an account to get started
            </p>
          </div>

          {/* 🔳 Form */}
          <div className="p-8">
            
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">

              {/* Name */}
              <div>
                <label className="text-sm text-gray-700 mb-2 block">
                  Full Name
                </label>
                <input
                  {...register("name")}
                  className="w-full px-4 py-3 bg-gray-50 border rounded-lg focus:ring-2 focus:ring-orange-400"
                  placeholder="John Doe"
                />
                {errors.name && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.name.message}
                  </p>
                )}
              </div>

              {/* Email */}
              <div>
                <label className="text-sm text-gray-700 mb-2 block">
                  Email Address
                </label>
                <input
                  {...register("email")}
                  className="w-full px-4 py-3 bg-gray-50 border rounded-lg focus:ring-2 focus:ring-orange-400"
                  placeholder="your@email.com"
                />
                {errors.email && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.email.message}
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
                  className="w-full px-4 py-3 bg-gray-50 border rounded-lg focus:ring-2 focus:ring-orange-400"
                  placeholder="Create password"
                />
                {errors.password && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.password.message}
                  </p>
                )}
              </div>

  
             

              {/* Terms */}
              <div className="flex items-start">
                <input type="checkbox" {...register("terms")} className="mr-2 mt-1" />
                <label className="text-sm text-gray-600">
                  I agree to Terms & Privacy Policy
                </label>
              </div>
              {errors.terms && (
                <p className="text-red-500 text-sm">
                  {errors.terms.message}
                </p>
              )}

              {/* Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-gradient-to-r from-orange-500 to-amber-500 text-white py-3 rounded-lg hover:opacity-90 transition shadow-md"
              >
                {isSubmitting ? "Creating..." : "Create Account"}
              </button>

            </form>

            {/* Footer */}
            <p className="text-center text-sm mt-6">
              Already have an account?{" "}
              <span
                onClick={() => navigate("/signin")}
                className="text-orange-500 font-medium cursor-pointer"
              >
                Sign In
              </span>
            </p>

          </div>
        </div>
      </div>
    </div>
  );
}