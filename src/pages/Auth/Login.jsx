import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import {
  Soup,
  Mail,
  Lock,
  Eye,
  EyeOff,
} from "lucide-react";

import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "react-toastify";

import { loginAPI } from "../../services/authService";
import { getRoleFromToken } from "../../utils/token";
import { useAuth } from "../../hooks/useAuth";

// ✅ Schema
const loginSchema = z.object({
  identifier: z.string().min(3, "Enter email or mobile number"),
  password: z.string().min(6, "Password is required"),
});

export default function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();

  // State to manage secure text entry state toggle logic
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data) => {
    try {
      const payload = {
        email: data.identifier.trim(),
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
    <div className="min-h-screen bg-[#FAFAF8] flex items-center justify-center p-4 overflow-hidden relative">
      
      {/* Subtle Warm Amber Light Ambient Glow Accents */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-[#FF6B35]/5 blur-3xl rounded-full pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#FF6B35]/5 blur-3xl rounded-full pointer-events-none" />

      <div className="w-full max-w-6xl bg-white border border-gray-200/80 rounded-[32px] overflow-hidden shadow-xl grid lg:grid-cols-2 relative z-10">

        {/* LEFT SIDE ACCENT PRESENTATION WRAPPER */}
        <div className="relative hidden lg:flex flex-col justify-between p-12 bg-[#FAFAF8] overflow-hidden border-r border-gray-100">

          {/* BRAND ICON LOGO */}
          <div className="relative z-10">
            <div className="flex items-center gap-3">
              <div className="w-14 h-14 rounded-2xl bg-[#FF6B35]/10 border border-[#FF6B35]/20 flex items-center justify-center">
                <Soup className="text-[#FF6B35]" size={28} />
              </div>
              <h1 className="text-3xl font-black text-[#1A1A1A] tracking-tight">
                Restro
              </h1>
            </div>
          </div>

          {/* MAIN INTRO STATEMENT HEADER */}
          <div className="relative z-10 space-y-6 my-auto py-8">
            <h2 className="text-6xl font-black leading-tight text-[#1A1A1A] tracking-tight">
              Welcome
              <span className="block text-[#FF6B35]">
                Back
              </span>
            </h2>
            <p className="text-gray-600 text-lg max-w-md leading-8 font-normal">
              Experience premium food delivery with delicious meals,
              lightning-fast service, and unforgettable flavors.
            </p>
          </div>

          {/* PREMIUM HERO GRAPHIC CONTAINER */}
          <div className="relative z-10 flex justify-center">
            <img
              src="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38"
              alt="pizza"
              className="w-[380px] h-[380px] rounded-full object-cover shadow-[0_20px_50px_rgba(255,107,53,0.15)] border-4 border-white"
            />
          </div>
        </div>

        {/* RIGHT SIDE FORM ACTION MODULE */}
        <div className="bg-white p-8 lg:p-14 overflow-y-auto flex flex-col justify-center">
          <div className="max-w-md w-full mx-auto">

            {/* RESPONSIVE FALLBACK MOBILE HEADER LOGO DISPLAY */}
            <div className="flex lg:hidden items-center gap-3 mb-10">
              <div className="w-12 h-12 rounded-xl bg-[#FF6B35]/10 flex items-center justify-center">
                <Soup className="text-[#FF6B35]" />
              </div>
              <h1 className="text-2xl font-black text-[#1A1A1A] tracking-tight">
                Foodie
              </h1>
            </div>

            {/* CONTROL HEADING CAPTION */}
            <div className="mb-10">
              <h2 className="text-4xl font-black text-[#1A1A1A] mb-3 tracking-tight">
                Sign In
              </h2>
              <p className="text-gray-500 text-sm font-normal">
                Login to continue your delicious journey
              </p>
            </div>

            {/* MAIN DATA CAPTURE FORM ENTRY CONTAINER */}
            <form
              onSubmit={handleSubmit(onSubmit)}
              className="space-y-6"
            >
              {/* COMPONENT: ACCOUNT UNIQUE IDENTIFIER ELEMENT */}
              <div>
                <label className="text-sm font-bold text-[#1A1A1A] mb-2 block">
                  Email or Mobile Number
                </label>
                <div className="relative">
                  <Mail
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-[#FF6B35]"
                    size={18}
                  />
                  <input
                    {...register("identifier")}
                    placeholder="Enter email or mobile number"
                    className="w-full bg-[#FAFAF8] border border-gray-200 text-[#1A1A1A] placeholder:text-gray-400 rounded-xl py-4 pl-12 pr-4 focus:outline-none focus:border-[#FF6B35] focus:bg-white transition-all text-sm font-medium"
                  />
                </div>
                {errors.identifier && (
                  <p className="text-red-500 text-xs font-semibold mt-1.5 pl-1">
                    {errors.identifier.message}
                  </p>
                )}
              </div>

              {/* COMPONENT: SECURE ENCRYPTED PASSCODE ELEMENT */}
              <div>
                <label className="text-sm font-bold text-[#1A1A1A] mb-2 block">
                  Password
                </label>
                <div className="relative">
                  <Lock
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-[#FF6B35]"
                    size={18}
                  />
                  <input
                    type={showPassword ? "text" : "password"}
                    {...register("password")}
                    placeholder="Enter your password"
                    className="w-full bg-[#FAFAF8] border border-gray-200 text-[#1A1A1A] placeholder:text-gray-400 rounded-xl py-4 pl-12 pr-12 focus:outline-none focus:border-[#FF6B35] focus:bg-white transition-all text-sm font-medium"
                  />
                  
                  {/* Password Visibility Interactive Toggle */}
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors focus:outline-none"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
                {errors.password && (
                  <p className="text-red-500 text-xs font-semibold mt-1.5 pl-1">
                    {errors.password.message}
                  </p>
                )}
              </div>

              {/* ACTION: REMEMBER AND PASSWORD RESET ANCHORS */}
              <div className="flex justify-between items-center">
                <label className="flex items-center gap-2 text-sm text-gray-600 font-medium cursor-pointer select-none">
                  <input
                    type="checkbox"
                    className="accent-[#FF6B35] w-4 h-4 rounded border-gray-300 focus:ring-0"
                  />
                  Remember me
                </label>
                <Link
                  to="/forgot-password"
                  className="text-sm text-[#FF6B35] font-bold hover:text-[#e55a2b] transition-colors"
                >
                  Forgot password?
                </Link>
              </div>

              {/* CORE EVENT SUBMISSION ACCELERATOR BUTTON */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full mt-2 bg-[#FF6B35] hover:bg-[#e55a2b] text-white py-4 rounded-xl font-bold text-base shadow-lg shadow-[#FF6B35]/10 transition-all duration-300 transform active:scale-[0.99] disabled:opacity-50 disabled:pointer-events-none"
              >
                {isSubmitting ? "Signing in..." : "Sign In"}
              </button>
            </form>

            {/* VISUAL SEPARATOR STRIP */}
            <div className="flex items-center gap-4 my-8">
              <div className="flex-1 h-[1px] bg-gray-200" />
              <span className="text-xs font-bold tracking-widest text-gray-400">
                OR
              </span>
              <div className="flex-1 h-[1px] bg-gray-200" />
            </div>

            {/* FEDERATED THIRD-PARTY SOCIAL OAUTH DIRECTIVES */}
            <div className="grid grid-cols-3 gap-4">
              {["Google", "Apple", "Facebook"].map((provider) => (
                <button
                  key={provider}
                  type="button"
                  className="bg-white border border-gray-200 hover:border-gray-300 text-gray-700 font-bold text-sm rounded-xl py-3.5 transition-all text-center hover:bg-[#FAFAF8]"
                >
                  {provider}
                </button>
              ))}
            </div>

            {/* REDIRECT USER INTERACTION LINK OUT CONTAINER */}
            <p className="text-center text-gray-500 font-medium mt-10 text-sm">
              Don’t have an account?{" "}
              <Link
                to="/signup"
                className="text-[#FF6B35] font-black hover:text-[#e55a2b] transition-colors ml-1"
              >
                Create Account
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}