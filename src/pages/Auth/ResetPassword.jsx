import { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { useLocation, useNavigate } from "react-router-dom";

export default function ResetPassword() {
  const { state } = useLocation();
  const navigate = useNavigate();

  const [otp, setOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");

  const email = state?.email;

  const handleReset = async (e) => {
    e.preventDefault();

    try {
      await axios.post("http://localhost:8081/auth/reset-password", {
        email,
        otp,
        newPassword,
      });

      toast.success("Password reset successful 🔐");
      navigate("/signin");
    } catch (err) {
      toast.error("Invalid OTP or request failed ❌");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center">
      <form
        onSubmit={handleReset}
        className="bg-white p-6 rounded-xl shadow-md w-96 space-y-4"
      >
        <h2 className="text-xl font-bold">Reset Password</h2>

        <input
          type="text"
          placeholder="Enter OTP"
          value={otp}
          onChange={(e) => setOtp(e.target.value)}
          className="w-full border p-2 rounded"
          required
        />

        <input
          type="password"
          placeholder="New Password"
          value={newPassword}
          onChange={(e) => setNewPassword(e.target.value)}
          className="w-full border p-2 rounded"
          required
        />

        <button className="w-full bg-green-500 text-white py-2 rounded">
          Reset Password
        </button>
      </form>
    </div>
  );
}