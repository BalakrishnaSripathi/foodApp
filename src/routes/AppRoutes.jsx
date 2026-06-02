import { Routes, Route } from "react-router-dom";
import Navbar from "../components/Navbar/Navbar";
import Home from "../pages/Home/Home";
import Menu from "../pages/Menu/Menu";
import Login from "../pages/Auth/Login";
import Register from "../pages/Auth/Register";
import AdminDashboard from "../pages/Admin/AdminDashboard";
import ItemsList from "../pages/Admin/ItemsList";
import AddItem from "../pages/Admin/AddItem";
import About from "../pages/About/About";

import AdminRoute from "./AdminRoute";

import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import ForgotPassword from "../pages/Auth/ForgotPassword";
import ResetPassword from "../pages/Auth/ResetPassword";
import CreateCategory from "../pages/Admin/Addcategorie";
import CategoryPage from "../pages/Menu/CategoryPage";

export default function AppRoutes() {
  return (
    <>
      <Navbar />

      <Routes>
        {/* Public */}
        <Route path="/" element={<Home />} />
        <Route path="/menu" element={<Menu />} />
        <Route path="*" element={<About/>} />

        {/* Auth */}
        <Route path="/signin" element={<Login />} />
        <Route path="/signup" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password" element={<ResetPassword />} />
        <Route path="/category/:categoryId" element={<CategoryPage/>}/>

        {/* Admin */}
        <Route
          path="/admin/dashboard"
          element={
            <AdminRoute>
              <AdminDashboard />
            </AdminRoute>
          }
        />

        <Route
          path="/admin/items"
          element={
            <AdminRoute>
              <ItemsList />
            </AdminRoute>
          }
        />

        <Route path="/admin/add-Category" element={<AdminRoute>
              <CreateCategory />
            </AdminRoute>} />

        <Route
          path="/admin/add-item"
          element={
            <AdminRoute>
              <AddItem />
            </AdminRoute>
          }
        />
      </Routes>
            <ToastContainer position="top-right" autoClose={2000} />

    </>
  );
}