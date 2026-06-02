import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { registerAPI } from "../../api/auth.api";
import { useNavigate } from "react-router-dom";

import {
  Soup,
  User,
  Mail,
  Lock,
  Phone,
  MapPin,
  Eye,
  EyeOff,
  Home,
  Building2,
  Globe,
  ArrowRight
} from "lucide-react";

// (Schema remains exactly untouched as requested)
const registerSchema = z.object({
  name: z.string().min(3, "Name must be at least 3 characters"),
  email: z.string().email("Invalid email address"),
  password: z.string().min(8, "Password must be at least 8 characters"),
  role: z.string().min(1, "Role is required"),
  gender: z.string().min(1, "Gender is required"),
  mobileNumber: z.string().min(10, "Mobile must be 10 digits").max(10, "Mobile must be 10 digits"),
  alternativeMobileNumber: z.string().min(10, "Alternative mobile must be 10 digits").max(10, "Alternative mobile must be 10 digits"),
  address: z.object({
    street: z.string().min(2, "Street is required"),
    houseNo: z.string().min(1, "House No is required"),
    city: z.string().min(2, "City is required"),
    state: z.string().min(2, "State is required"),
    country: z.string().min(2, "Country is required"),
    pincode: z.string().min(6, "Pincode required"),
  }),
  terms: z.boolean().refine((val) => val === true, { message: "Accept Terms & Conditions" }),
});

export default function Register() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      role: "CUSTOMER",
      gender: "MALE",
      address: { street: "", houseNo: "", city: "", state: "", country: "", pincode: "" },
    },
  });

  const onSubmit = async (data) => {
    try {
      await registerAPI(data);
      alert("Registration successful ✅");
      navigate("/signin");
    } catch (err) {
      alert("Registration failed ❌");
    }
  };

  return (
    <div className="min-h-screen bg-[#FAFAF8] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 relative selection:bg-[#FF6B35]/20">
      
      {/* Decorative Brand Accents */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#FF6B35]/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-[#FF6B35]/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="w-full max-w-5xl bg-white border border-gray-200/60 rounded-[32px] shadow-[0_25px_70px_-10px_rgba(0,0,0,0.04)] overflow-hidden grid lg:grid-cols-12 relative z-10">
        
        {/* LEFT COLUMN: BRAND & HERO (Occupies 5 cols) */}
        <div className="lg:col-span-5 bg-[#FAFAF8] p-8 lg:p-12 flex flex-col justify-between border-r border-gray-100 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-[#FF6B35]/5 to-transparent opacity-60 pointer-events-none" />
          
          {/* Logo */}
          <div className="relative z-10 flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-[#FF6B35] flex items-center justify-center shadow-lg shadow-[#FF6B35]/20">
              <Soup className="text-white" size={22} />
            </div>
            <span className="text-2xl font-black text-[#1A1A1A] tracking-tight">Restro</span>
          </div>

          {/* Marketing Copy */}
          <div className="relative z-10 my-auto py-12 space-y-4">
            <span className="text-xs font-bold uppercase tracking-widest text-[#FF6B35] bg-[#FF6B35]/10 px-3 py-1 rounded-full w-max block">
              Join the Feast
            </span>
            <h2 className="text-4xl lg:text-5xl font-black tracking-tight text-[#1A1A1A] leading-none">
              Create <br />
              <span className="text-[#FF6B35]">Account</span>
            </h2>
            <p className="text-gray-500 text-sm sm:text-base leading-relaxed font-normal max-w-sm">
              Unlock faster checkout settings, real-time tracking, and personalized culinary rewards tailored just for you.
            </p>
          </div>

          {/* Visual Showcase (Pushed slightly out for layout dynamic aesthetic) */}
          <div className="relative z-10 hidden lg:flex justify-center translate-y-6">
            <img
              src="https://images.unsplash.com/photo-1513104890138-7c749659a591"
              alt="gourmet artisan pizza"
              className="w-72 h-72 rounded-full object-cover border-4 border-white shadow-[0_15px_40px_rgba(255,107,53,0.15)]"
            />
          </div>
        </div>

        {/* RIGHT COLUMN: MAIN DATA CAPTURE FORM (Occupies 7 cols) */}
        <div className="lg:col-span-7 bg-white p-8 lg:p-12">
          
          <div className="mb-8">
            <h3 className="text-2xl font-black text-[#1A1A1A] tracking-tight">Get Started</h3>
            <p className="text-gray-400 text-xs mt-1">Please provide accurate delivery details to secure dispatch endpoints.</p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            
            {/* Visual Zone 1: Identity & Credentials */}
            <div className="bg-[#FAFAF8]/60 p-5 rounded-2xl border border-gray-100 space-y-4">
              <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider block">01. Profile Credentials</span>
              
              <div>
                <label className="text-xs font-bold text-[#1A1A1A] mb-1.5 block">Full Name</label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                  <input
                    {...register("name")}
                    placeholder="John Doe"
                    className="w-full bg-white border border-gray-200 text-sm rounded-xl py-3 pl-11 pr-4 text-[#1A1A1A] focus:outline-none focus:border-[#FF6B35] transition-all font-medium"
                  />
                </div>
                {errors.name && <p className="text-red-500 text-xs mt-1 font-medium">{errors.name.message}</p>}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-[#1A1A1A] mb-1.5 block">Email</label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                    <input
                      {...register("email")}
                      placeholder="johndoe@email.com"
                      className="w-full bg-white border border-gray-200 text-sm rounded-xl py-3 pl-11 pr-4 text-[#1A1A1A] focus:outline-none focus:border-[#FF6B35] transition-all font-medium"
                    />
                  </div>
                  {errors.email && <p className="text-red-500 text-xs mt-1 font-medium">{errors.email.message}</p>}
                </div>

                <div>
                  <label className="text-xs font-bold text-[#1A1A1A] mb-1.5 block">Password</label>
                  <div className="relative">
                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                    <input
                      type={showPassword ? "text" : "password"}
                      {...register("password")}
                      placeholder="••••••••"
                      className="w-full bg-white border border-gray-200 text-sm rounded-xl py-3 pl-11 pr-10 text-[#1A1A1A] focus:outline-none focus:border-[#FF6B35] transition-all font-medium"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                    >
                      {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                  </div>
                  {errors.password && <p className="text-red-500 text-xs mt-1 font-medium">{errors.password.message}</p>}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-[#1A1A1A] mb-1.5 block">Gender</label>
                  <select
                    {...register("gender")}
                    className="w-full bg-white border border-gray-200 text-sm rounded-xl py-3 px-4 text-[#1A1A1A] focus:outline-none focus:border-[#FF6B35] transition-all font-medium appearance-none cursor-pointer"
                  >
                    <option value="MALE">Male</option>
                    <option value="FEMALE">Female</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-bold text-[#1A1A1A] mb-1.5 block">Mobile Number</label>
                  <div className="relative">
                    <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                    <input
                      {...register("mobileNumber")}
                      placeholder="Primary Number"
                      className="w-full bg-white border border-gray-200 text-sm rounded-xl py-3 pl-11 pr-4 text-[#1A1A1A] focus:outline-none focus:border-[#FF6B35] transition-all font-medium"
                    />
                  </div>
                  {errors.mobileNumber && <p className="text-red-500 text-xs mt-1 font-medium">{errors.mobileNumber.message}</p>}
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-[#1A1A1A] mb-1.5 block">Alternative Contact Number</label>
                <div className="relative">
                  <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                  <input
                    {...register("alternativeMobileNumber")}
                    placeholder="Backup Contact Info"
                    className="w-full bg-white border border-gray-200 text-sm rounded-xl py-3 pl-11 pr-4 text-[#1A1A1A] focus:outline-none focus:border-[#FF6B35] transition-all font-medium"
                  />
                </div>
                {errors.alternativeMobileNumber && <p className="text-red-500 text-xs mt-1 font-medium">{errors.alternativeMobileNumber.message}</p>}
              </div>
            </div>

            {/* Visual Zone 2: Physical Fulfillment Address Mapping */}
            <div className="bg-[#FAFAF8]/60 p-5 rounded-2xl border border-gray-100 space-y-4">
              <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider block">02. Primary Drop-Off Address</span>
              
              <div className="grid grid-cols-3 gap-4">
                <div className="col-span-1">
                  <label className="text-xs font-bold text-[#1A1A1A] mb-1.5 block">House No</label>
                  <div className="relative">
                    <Home className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" size={14} />
                    <input
                      {...register("address.houseNo")}
                      placeholder="A-401"
                      className="w-full bg-white border border-gray-200 text-sm rounded-xl py-3 pl-9 pr-3 text-[#1A1A1A] focus:outline-none focus:border-[#FF6B35] transition-all font-medium"
                    />
                  </div>
                  {errors.address?.houseNo && <p className="text-red-500 text-xs mt-1">{errors.address.houseNo.message}</p>}
                </div>

                <div className="col-span-2">
                  <label className="text-xs font-bold text-[#1A1A1A] mb-1.5 block">Street Address</label>
                  <div className="relative">
                    <MapPin className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" size={14} />
                    <input
                      {...register("address.street")}
                      placeholder="Baker Street Boulevard"
                      className="w-full bg-white border border-gray-200 text-sm rounded-xl py-3 pl-9 pr-3 text-[#1A1A1A] focus:outline-none focus:border-[#FF6B35] transition-all font-medium"
                    />
                  </div>
                  {errors.address?.street && <p className="text-red-500 text-xs mt-1">{errors.address.street.message}</p>}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-[#1A1A1A] mb-1.5 block">City</label>
                  <div className="relative">
                    <Building2 className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" size={14} />
                    <input
                      {...register("address.city")}
                      placeholder="Metropolis"
                      className="w-full bg-white border border-gray-200 text-sm rounded-xl py-3 pl-9 pr-3 text-[#1A1A1A] focus:outline-none focus:border-[#FF6B35] transition-all font-medium"
                    />
                  </div>
                  {errors.address?.city && <p className="text-red-500 text-xs mt-1">{errors.address.city.message}</p>}
                </div>

                <div>
                  <label className="text-xs font-bold text-[#1A1A1A] mb-1.5 block">State</label>
                  <input
                    {...register("address.state")}
                    placeholder="Region State"
                    className="w-full bg-white border border-gray-200 text-sm rounded-xl py-3 px-4 text-[#1A1A1A] focus:outline-none focus:border-[#FF6B35] transition-all font-medium"
                  />
                  {errors.address?.state && <p className="text-red-500 text-xs mt-1">{errors.address.state.message}</p>}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-[#1A1A1A] mb-1.5 block">Country</label>
                  <div className="relative">
                    <Globe className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" size={14} />
                    <input
                      {...register("address.country")}
                      placeholder="United States"
                      className="w-full bg-white border border-gray-200 text-sm rounded-xl py-3 pl-9 pr-3 text-[#1A1A1A] focus:outline-none focus:border-[#FF6B35] transition-all font-medium"
                    />
                  </div>
                  {errors.address?.country && <p className="text-red-500 text-xs mt-1">{errors.address.country.message}</p>}
                </div>

                <div>
                  <label className="text-xs font-bold text-[#1A1A1A] mb-1.5 block">Pincode / Zip</label>
                  <input
                    {...register("address.pincode")}
                    placeholder="10001"
                    className="w-full bg-white border border-gray-200 text-sm rounded-xl py-3 px-4 text-[#1A1A1A] focus:outline-none focus:border-[#FF6B35] transition-all font-medium"
                  />
                  {errors.address?.pincode && <p className="text-red-500 text-xs mt-1">{errors.address.pincode.message}</p>}
                </div>
              </div>
            </div>

            {/* Hidden Role Identifier Field */}
            <input type="hidden" {...register("role")} />

            {/* Terms and Submission */}
            <div className="space-y-4 pt-2">
              <div className="flex items-start gap-3">
                <input
                  type="checkbox"
                  {...register("terms")}
                  id="terms"
                  className="mt-1 accent-[#FF6B35] w-4 h-4 rounded border-gray-300 transition-all cursor-pointer focus:ring-0"
                />
                <label htmlFor="terms" className="text-xs text-gray-500 font-medium cursor-pointer select-none leading-relaxed">
                  I accept the security directives and corporate data registry statements detailed in the{" "}
                  <span className="text-[#FF6B35] font-bold hover:underline">Terms & Conditions</span>.
                </label>
              </div>
              {errors.terms && <p className="text-red-500 text-xs font-medium pl-7">{errors.terms.message}</p>}

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-[#FF6B35] hover:bg-[#e05621] text-white py-4 rounded-xl font-bold text-sm shadow-lg shadow-[#FF6B35]/10 hover:shadow-[#FF6B35]/20 transition-all duration-300 flex items-center justify-center gap-2 group disabled:opacity-50"
              >
                {isSubmitting ? "Creating Profile Account..." : "Complete Registration"}
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </form>

          {/* Core Footer Link Interface */}
          <div className="text-center mt-8 pt-6 border-t border-gray-100">
            <p className="text-xs text-gray-400 font-medium">
              Already possess an identity footprint?{" "}
              <button
                onClick={() => navigate("/signin")}
                className="text-[#FF6B35] font-bold hover:underline bg-transparent border-none p-0 cursor-pointer"
              >
                Log In Here
              </button>
            </p>
          </div>

        </div>
      </div>
    </div>
  );
}