import { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const navigate = useNavigate();

  const handleSendOtp = async (e) => {
    e.preventDefault();

    try {
      await axios.post("http://localhost:8081/auth/forgot-password", {
        email,
      });

      toast.success("OTP sent to email 📩");

      navigate("/reset-password", { state: { email } });
    } catch (err) {
      toast.error("Failed to send OTP ❌");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center">
      <form
        onSubmit={handleSendOtp}
        className="bg-white p-6 rounded-xl shadow-md w-96 space-y-4"
      >
        <h2 className="text-xl font-bold">Forgot Password</h2>

        <input
          type="email"
          placeholder="Enter email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full border p-2 rounded"
          required
        />

        <button className="w-full bg-orange-500 text-white py-2 rounded">
          Send OTP
        </button>
      </form>
    </div>
  );
}