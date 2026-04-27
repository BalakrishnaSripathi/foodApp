import React, { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

import Logo2 from "../../assets/images/logo2.png";
import { useAuth } from "../../hooks/useAuth";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  // ✅ Logout with toast
  const handleLogout = () => {
    logout();
    toast.success("Logged out successfully 👋");
    navigate("/signin");
  };

  // ✅ Admin click toast
  const handleAdminClick = () => {
 
    navigate("/admin/dashboard");
  };

  const activeClass =
    "bg-gray-200 text-black px-4 py-1 rounded-full";
  const normalClass =
    "hover:text-gray-500";

  const links = [
    { path: "/", label: "Home" },
    { path: "/about", label: "About" },
    { path: "/menu", label: "Menu" },
    { path: "/pages", label: "Pages" },
    { path: "/contact", label: "Contact" },
  ];

  return (
    <header className="w-full shadow-sm sticky top-0 z-50 bg-white">

      {/* Top Bar */}
      <div className="px-5 sm:px-6 md:px-10 py-4 flex justify-between items-center">

        {/* Logo */}
        <div className="flex items-center gap-2">
          <img className="w-10 h-10 sm:w-12 sm:h-12" src={Logo2} alt="logo" />
          <h1 className="text-lg sm:text-xl md:text-2xl font-semibold italic">
            Restro
          </h1>
        </div>

        {/* Desktop Menu */}
        <nav className="hidden md:flex items-center gap-6">
          {links.map((link, i) => (
            <NavLink
              key={i}
              to={link.path}
              className={({ isActive }) =>
                isActive ? activeClass : normalClass
              }
            >
              {link.label}
            </NavLink>
          ))}

          {/* 🔥 STYLED ADMIN BUTTON */}
          {user?.role === "ADMIN" && (
            <button
              onClick={handleAdminClick}
              className="px-4 py-1 rounded-full bg-gradient-to-r from-purple-500 to-indigo-500 text-white shadow-md hover:scale-105 transition"
            >
              🚀 Admin
            </button>
          )}
        </nav>

        {/* Right Side */}
        <div className="hidden md:flex items-center gap-3">

          {!user ? (
            <button
              onClick={() => navigate("/signin")}
              className="border border-gray-400 px-5 py-2 rounded-full hover:bg-black hover:text-white transition"
            >
              Sign In
            </button>
          ) : (
            <>
              {/* Avatar */}
              <div className="w-8 h-8 bg-blue-500 text-white flex items-center justify-center rounded-full">
                {user?.sub?.charAt(0).toUpperCase()}
              </div>

              {/* Logout */}
              <button
                onClick={handleLogout}
                className="border px-4 py-1 rounded-full hover:bg-red-500 hover:text-white transition"
              >
                Logout
              </button>
            </>
          )}
        </div>

        {/* Mobile Button */}
        <button
          className="md:hidden text-2xl"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? "✕" : "☰"}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white px-6 pb-5 flex flex-col gap-4 shadow-md">

          {links.map((link, i) => (
            <NavLink
              key={i}
              to={link.path}
              onClick={() => setIsOpen(false)}
              className={({ isActive }) =>
                isActive ? "font-semibold text-black" : "hover:text-gray-500"
              }
            >
              {link.label}
            </NavLink>
          ))}

          {/* ADMIN MOBILE */}
          {user?.role === "ADMIN" && (
            <button
              onClick={() => {
                setIsOpen(false);
                handleAdminClick();
              }}
              className="border px-4 py-2 rounded-full bg-gradient-to-r from-purple-500 to-indigo-500 text-white"
            >
              🚀 Admin Dashboard
            </button>
          )}

          {!user ? (
            <button
              onClick={() => {
                setIsOpen(false);
                navigate("/signin");
              }}
              className="mt-2 border px-5 py-2 rounded-full hover:bg-black hover:text-white"
            >
              Sign In
            </button>
          ) : (
            <button
              onClick={() => {
                setIsOpen(false);
                handleLogout();
              }}
              className="mt-2 border px-5 py-2 rounded-full hover:bg-red-500 hover:text-white"
            >
              Logout
            </button>
          )}
        </div>
      )}
    </header>
  );
}