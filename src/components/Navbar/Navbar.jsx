import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { MapPin, Phone, Search, ShoppingCart } from "lucide-react";

import Logo2 from "../../assets/images/logo2.png";
import { useAuth } from "../../hooks/useAuth";
import LocationDisplay from "./LocationDisplay";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [showDrawer, setShowDrawer] = useState(false);
  const handleLogout = () => {
  logout();                 // clear auth (context / token)
  setShowDrawer(false);     // close drawer
  navigate("/signin");      // redirect
};

  return (
    <header className="w-full bg-white shadow-sm sticky top-0 z-50">

      {/* NAVBAR */}
      <div className="flex justify-between items-center px-6 md:px-12 py-3">

        {/* LEFT */}
        <div className="flex items-center gap-6">

          {/* Logo */}
          <div
            className="flex items-center gap-2 cursor-pointer"
            onClick={() => navigate("/")}
          >
            <img src={Logo2} className="w-15 h-15" alt="logo" />
            <span className="text-3xl font-bold text-red-700">
              Restro
            </span>
          </div>

          {/* Location */}
         <LocationDisplay />
        </div>

        {/* RIGHT */}
        <div className="hidden md:flex items-center gap-6">

          {/* Call */}
          <div className="flex items-center gap-2 text-sm">
            <Phone size={18} />
            <span>
              Call us at <br />
              <b>0399579856
              </b>
            </span>
          </div>

          {/* Search */}
          <div
            className="flex flex-col items-center cursor-pointer"
            onClick={() => navigate("/search")}
          >
            <Search size={20} />
            <span className="text-xs">Search</span>
          </div>

          {/* Cart */}
          <div
            className="relative flex flex-col items-center cursor-pointer"
            onClick={() => navigate("/cart")}
          >
            <ShoppingCart size={20} />
            <span className="text-xs">Cart</span>
            <span className="absolute -top-1 -right-2 bg-green-500 text-white text-xs px-1 rounded-full">
              1
            </span>
          </div>

          {/* SIGN IN (if NOT logged in) */}
          {!user && (
            <button
              onClick={() => navigate("/signin")}
              className="flex items-center gap-2"
            >
              <div className="w-8 h-8 bg-gray-300 rounded-full" />
              <span className="text-sm font-medium">Sign In</span>
            </button>
          )}

          {/* AVATAR (if logged in) */}
          {user && (
            <div
              onClick={() => setShowDrawer(true)}
              className="w-9 h-9 bg-purple-500 text-white flex items-center justify-center rounded-full text-lg font-semibold cursor-pointer"
            >
              {user?.sub?.charAt(0).toUpperCase()}
            </div>
          )}

          {/* ☰ MENU */}
          <div
            onClick={() => setShowDrawer(true)}
            className="cursor-pointer text-2xl"
          >
            ☰
          </div>

        </div>

        {/* MOBILE MENU */}
        <button
          className="md:hidden text-2xl"
          onClick={() => setShowDrawer(true)}
        >
          ☰
        </button>
      </div>

      {/* DRAWER */}
      {showDrawer && (
        <div className="fixed inset-0 z-50 flex">

          {/* Overlay */}
          <div
            className="flex-1 bg-black/40"
            onClick={() => setShowDrawer(false)}
          />

          {/* Drawer Panel */}
          <div className="w-[320px] bg-white h-full p-6 flex flex-col gap-5 animate-slideIn">

            {/* Close */}
            <div className="flex justify-end">
              <button onClick={() => setShowDrawer(false)}>✕</button>
            </div>

            {/* USER INFO */}
            {user && (
              <div className="flex items-center gap-3">
                {/* <div className="w-10 h-10 bg-purple-500 text-white flex items-center justify-center rounded-full">
                  {user?.sub?.charAt(0).toUpperCase()}
                </div> */}
                <span className="font-semibold">{user.sub}</span>
              </div>
            )}

            {/* NAV LINKS */}
            <div className="flex flex-col gap-4 text-lg">

              <button onClick={() => navigate("/")}>Home</button>
              <button onClick={() => navigate("/about")}>About</button>
              <button onClick={() => navigate("/menu")}>Menu</button>
              <button onClick={() => navigate("/pages")}>Pages</button>
              <button onClick={() => navigate("/contact")}>Contact</button>
               {!user ? (
              <button
                onClick={() => {
                  navigate("/signin");
                  setShowDrawer(false);
                }}
                className="border py-2 rounded"
              >
                Sign In
              </button>
            ) : (
              <button
                onClick={() => {
                  logout();
                  setShowDrawer(false);
                  navigate("/signin");
                }}
                className=" border py-2 rounded text-red-500"
              >
                Logout
              </button>
            )}
              
              {/* <hr />

              <button>Help & Support</button>
              <button>FAQs</button>
              <button>About EatSure</button>
              <button>Terms & Conditions</button>
              <button>Privacy Policy</button>
              <button>Party Orders</button> */}

              {/* <button className="flex items-center gap-2">
                Oven Story Franchise Enquiry
                <span className="text-xs bg-blue-600 text-white px-2 rounded">
                  NEW
                </span>
              </button> */}
            </div>

            {/* CALL */}
            <div className="mt-auto border-t pt-4">
              <p className="text-sm text-gray-600">
                We are here to help you.
              </p>
              <p className="font-bold text-lg">
                📞 Call us at 0939568564
              </p>
            </div>

          </div>
        </div>
      )}
    </header>
  );
}