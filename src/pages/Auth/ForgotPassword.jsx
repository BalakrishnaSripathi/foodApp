import { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { Soup, Mail, ArrowLeft, KeyRound } from "lucide-react";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();

  const handleSendOtp = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      await axios.post("http://localhost:8081/auth/forgot-password", {
        email,
      });

      toast.success("OTP sent to email 📩");
      navigate("/reset-password", { state: { email } });
    } catch (err) {
      toast.error("Failed to send OTP ❌");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FAFAF8] flex items-center justify-center p-4 relative overflow-hidden selection:bg-[#FF6B35]/20">
      
      {/* Structural Ambient Background Highlights */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-[#FF6B35]/5 blur-3xl rounded-full pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#FF6B35]/5 blur-3xl rounded-full pointer-events-none" />

      <div className="w-full max-w-md bg-white border border-gray-200/60 rounded-[32px] p-8 lg:p-10 shadow-[0_25px_70px_-10px_rgba(0,0,0,0.04)] relative z-10">
        
        {/* Core App Corporate Logo */}
        <div className="flex items-center gap-3 mb-8 justify-center sm:justify-start">
          <div className="w-11 h-11 rounded-xl bg-[#FF6B35] flex items-center justify-center shadow-lg shadow-[#FF6B35]/20">
            <Soup className="text-white" size={22} />
          </div>
          <span className="text-2xl font-black text-[#1A1A1A] tracking-tight">Restro</span>
        </div>

        {/* Display Meta Header */}
        <div className="mb-8 text-center sm:text-left">
          <div className="w-12 h-12 rounded-xl bg-[#FF6B35]/10 flex items-center justify-center mb-4 mx-auto sm:mx-0">
            <KeyRound className="text-[#FF6B35]" size={22} />
          </div>
          <h2 className="text-3xl font-black text-[#1A1A1A] tracking-tight mb-2">
            Forgot Password?
          </h2>
          <p className="text-gray-500 text-sm leading-relaxed font-normal">
            No worries! Enter your registered email address below and we'll transmit a one-time verification passcode (OTP).
          </p>
        </div>

        {/* Form Element */}
        <form onSubmit={handleSendOtp} className="space-y-5">
          <div>
            <label className="text-xs font-bold text-[#1A1A1A] mb-2 block">
              Email Address
            </label>
            <div className="relative">
              <Mail
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                size={16}
              />
              <input
                type="email"
                placeholder="name@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-[#FAFAF8] border border-gray-200 text-sm rounded-xl py-3.5 pl-11 pr-4 text-[#1A1A1A] placeholder:text-gray-400 focus:outline-none focus:border-[#FF6B35] focus:bg-white transition-all font-medium"
                required
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-[#FF6B35] hover:bg-[#e05621] text-white py-3.5 rounded-xl font-bold text-sm shadow-lg shadow-[#FF6B35]/10 hover:shadow-[#FF6B35]/20 transition-all duration-300 transform active:scale-[0.99] disabled:opacity-50"
          >
            {isSubmitting ? "Sending OTP..." : "Send Verification OTP"}
          </button>
        </form>

        {/* Contextual Back Navigation Link */}
        <div className="text-center mt-8 pt-6 border-t border-gray-100">
          <button
            onClick={() => navigate("/signin")}
            className="inline-flex items-center gap-2 text-xs font-bold text-gray-400 hover:text-[#FF6B35] transition-colors bg-transparent border-none p-0 cursor-pointer group"
          >
            <ArrowLeft size={14} className="group-hover:-translate-x-0.5 transition-transform" />
            Back to Sign In
          </button>
        </div>

      </div>
    </div>
  );
}