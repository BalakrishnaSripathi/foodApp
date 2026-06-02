import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Phone,
  Search,
  ShoppingCart,
  X,
  Menu,
} from "lucide-react";

import Logo2 from "../../assets/images/logo.png";
import { useAuth } from "../../hooks/useAuth";
import LocationDisplay from "./LocationDisplay";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [showDrawer, setShowDrawer] = useState(false);

  const handleLogout = () => {
    logout();
    setShowDrawer(false);
    navigate("/signin");
  };

  return (
    <>
      {/* NAVBAR */}
      <header
        className="
          sticky top-0 z-50
          bg-[#18181B]/95
          backdrop-blur-xl
          border-b border-white/5
          shadow-[0_10px_40px_rgba(0,0,0,0.3)]
        "
      >
        <div className="mx-auto px-5 lg:px-8 py-3 flex items-center justify-between">
          {/* LEFT */}
          <div className="flex items-center gap-8">
            {/* LOGO */}
            <div
              onClick={() => navigate("/")}
              className="flex items-center gap-3 cursor-pointer"
            >
              <div className="relative">
                <div className="absolute inset-0 bg-[#FF6B35]/20 blur-xl rounded-full" />

                <img
                  src={Logo2}
                  alt="logo"
                  className="relative w-14 h-14 object-contain"
                />
              </div>

              <div>
                <h1
                  className="text-2xl font-bold text-white tracking-tight"
                  style={{
                    fontFamily: "Playfair Display",
                  }}
                >
                  Restro
                </h1>

                <p className="text-[10px] tracking-[3px] uppercase font-semibold text-[#FF6B35] mt-0.5">
                  Premium Food
                </p>
              </div>
            </div>

            {/* LOCATION */}
            <div
              className="
                hidden lg:block
                bg-white/5
                border border-white/10
                rounded-2xl
                px-4 py-2
                backdrop-blur-md
              "
            >
              <LocationDisplay />
            </div>
          </div>

          {/* RIGHT */}
          <div className="hidden md:flex items-center gap-4">
            {/* SEARCH */}
            <button
              onClick={() => navigate("/search")}
              className="
                w-11 h-11
                rounded-2xl
                bg-white/5
                border border-white/10
                backdrop-blur-md
                flex items-center justify-center
                text-gray-300
                hover:text-[#FF6B35]
                hover:border-[#FF6B35]/40
                hover:bg-white/10
                transition-all duration-300
              "
            >
              <Search size={18} />
            </button>

            {/* CART */}
            <button
              onClick={() => navigate("/cart")}
              className="
                relative
                w-11 h-11
                rounded-2xl
                bg-white/5
                border border-white/10
                backdrop-blur-md
                flex items-center justify-center
                text-gray-300
                hover:text-[#FF6B35]
                hover:border-[#FF6B35]/40
                hover:bg-white/10
                transition-all duration-300
              "
            >
              <ShoppingCart size={18} />

              <span
                className="
                  absolute -top-1 -right-1
                  bg-[#FF6B35]
                  text-white
                  text-[10px]
                  w-5 h-5
                  rounded-full
                  flex items-center justify-center
                  font-bold
                  shadow-[0_0_10px_rgba(255,107,53,0.5)]
                "
              >
                1
              </span>
            </button>

            {/* CALL */}
            <div
              className="
                hidden xl:flex
                items-center gap-3
                bg-white/5
                border border-white/10
                backdrop-blur-md
                px-4 py-2
                rounded-2xl
              "
            >
              <div className="w-9 h-9 rounded-full bg-[#FF6B35]/15 flex items-center justify-center">
                <Phone
                  size={16}
                  className="text-[#FF6B35]"
                />
              </div>

              <div>
                <p className="text-[10px] font-medium text-gray-400 uppercase tracking-wider">
                  Call Us
                </p>

                <p className="text-sm font-semibold text-white">
                  0399579856
                </p>
              </div>
            </div>

            {/* SIGN IN */}
            {!user && (
              <button
                onClick={() => navigate("/signin")}
                className="
                  bg-[#FF6B35]
                  hover:bg-[#e65b28]
                  text-white
                  px-6 py-3
                  rounded-2xl
                  font-bold
                  text-sm
                  shadow-[0_8px_25px_rgba(255,107,53,0.3)]
                  transition-all
                  hover:-translate-y-0.5
                "
              >
                Sign In
              </button>
            )}

            {/* USER PROFILE IN NAVBAR */}
            {user && (
              <div
                onClick={() => setShowDrawer(true)}
                className="
                  w-11 h-11
                  rounded-full
                  bg-[#FF6B35]
                  text-white
                  flex items-center justify-center
                  font-bold
                  cursor-pointer
                  shadow-[0_8px_25px_rgba(255,107,53,0.3)]
                "
              >
                {user?.sub?.charAt(0).toUpperCase()}
              </div>
            )}

            {/* MENU TRIGGER */}
            <button
              onClick={() => setShowDrawer(true)}
              className="
                w-11 h-11
                rounded-2xl
                bg-white/5
                border border-white/10
                backdrop-blur-md
                flex items-center justify-center
                text-gray-300
                hover:text-[#FF6B35]
                hover:border-[#FF6B35]/40
                hover:bg-white/10
                transition-all duration-300
              "
            >
              <Menu size={20} />
            </button>
          </div>

          {/* MOBILE TOGGLE BUTTON */}
          <button
            onClick={() => setShowDrawer(true)}
            className="
              md:hidden
              w-11 h-11
              rounded-2xl
              bg-white/5
              border border-white/10
              text-gray-300
              flex items-center justify-center
            "
          >
            <Menu size={20} />
          </button>
        </div>
      </header>

      {/* SIDEBAR DRAWER PANEL */}
      {showDrawer && (
        <div className="fixed inset-0 z-[100] flex">
          {/* OVERLAY SHEET */}
          <div
            onClick={() => setShowDrawer(false)}
            className="flex-1 bg-black/60 backdrop-blur-sm transition-opacity duration-300"
          />

          {/* INTERNAL CONTENT PANEL */}
          <div
            className="
              w-[340px]
              h-full
              bg-[#121212]
              border-l border-white/5
              p-6
              flex flex-col
              overflow-y-auto
              shadow-2xl
            "
          >
            {/* HEADER BLOCK */}
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2
                  className="text-2xl font-bold text-white"
                  style={{
                    fontFamily: "Playfair Display",
                  }}
                >
                  Menu
                </h2>

                <p className="text-xs font-medium text-gray-500 mt-0.5">
                  Explore delicious food
                </p>
              </div>

              <button
                onClick={() => setShowDrawer(false)}
                className="
                  w-10 h-10
                  rounded-xl
                  bg-[#1E1E1E]
                  border border-white/5
                  shadow-sm
                  flex items-center justify-center
                  text-gray-300
                  hover:text-[#FF6B35]
                  transition-colors
                "
              >
                <X size={18} />
              </button>
            </div>

            {/* DRAWER ACTIVE USER BADGE */}
            {user && (
              <div className="bg-[#1E1E1E] border border-white/5 shadow-inner rounded-[2rem] p-4 mb-8 flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-[#FF6B35] text-white flex items-center justify-center font-bold text-lg shadow-md">
                  {user?.sub?.charAt(0).toUpperCase()}
                </div>

                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-gray-500">
                    Welcome Back
                  </p>

                  <h3 className="font-bold text-white mt-0.5">
                    {user.sub}
                  </h3>
                </div>
              </div>
            )}

            {/* ROUTING PATH LIST */}
            <div className="flex flex-col gap-3">
              {[
                { name: "Home", path: "/" },
                { name: "About", path: "/about" },
                { name: "Menu", path: "/menu" },
                { name: "Pages", path: "/pages" },
                { name: "Contact", path: "/contact" },
              ].map((item, index) => (
                <button
                  key={index}
                  onClick={() => {
                    navigate(item.path);
                    setShowDrawer(false);
                  }}
                  className="
                    bg-[#1E1E1E]
                    border border-white/5
                    shadow-sm
                    rounded-2xl
                    px-5 py-4
                    text-left
                    text-gray-400
                    font-semibold
                    text-sm
                    hover:text-white
                    hover:border-[#FF6B35]/40
                    hover:bg-[#FF6B35]/5
                    transition-all duration-200
                  "
                >
                  {item.name}
                </button>
              ))}
            </div>

            {/* DRAWER FOOTER SUBMIT ACTIONS */}
            <div className="mt-6">
              {!user ? (
                <button
                  onClick={() => {
                    navigate("/signin");
                    setShowDrawer(false);
                  }}
                  className="
                    w-full
                    bg-[#FF6B35]
                    hover:bg-[#e65b28]
                    text-white
                    py-4
                    rounded-2xl
                    font-bold
                    text-sm
                    shadow-[0_8px_25px_rgba(255,107,53,0.3)]
                    transition-all
                  "
                >
                  Sign In
                </button>
              ) : (
                <button
                  onClick={handleLogout}
                  className="
                    w-full
                    py-4
                    rounded-2xl
                    font-bold
                    text-sm
                    border
                    border-red-900/30
                    bg-red-950/20
                    text-red-400
                    hover:bg-red-950/40
                    transition-colors
                  "
                >
                  Logout
                </button>
              )}
            </div>

            {/* HELP CARD ACCENT */}
            <div className="mt-auto pt-8">
              <div className="bg-[#1E1E1E] border border-white/5 rounded-[2rem] p-5 shadow-2xl relative overflow-hidden">
                <div className="absolute -right-6 -bottom-6 w-24 h-24 bg-[#FF6B35]/10 blur-xl rounded-full" />
                
                <p className="text-[11px] font-bold uppercase tracking-wider text-gray-500 mb-1">
                  Need Help?
                </p>

                <h3 className="text-xl font-bold text-white mb-1.5 tracking-tight">
                  Contact Us
                </h3>

                <p className="text-xs text-gray-400 leading-relaxed font-normal">
                  Fast support for your orders anytime.
                </p>

                <div className="mt-4 flex items-center gap-2 text-[#FF6B35]">
                  <Phone size={15} className="fill-[#FF6B35]/10" />
                  <span className="font-bold text-sm tracking-tight text-white">
                    0939568564
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}