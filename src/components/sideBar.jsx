import React from "react";
import {
  Grid2X2,
  UserCircle2,
  Percent,
  FileText,
  User,
  Bell,
  LogOut,
} from "lucide-react";
import { auth } from "../firebase";
import { signOut } from "firebase/auth";
import { useNavigate } from "react-router-dom";

const Sidebar = () => {
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await signOut(auth);
      console.log("Logged out successfully");
      navigate("/");
    } catch (error) {
      console.error("Error signing out:", error);
    }
  };

  return (
    <div className="h-screen w-64 bg-[#1D294E] text-[#B0B7C3] flex flex-col p-6 fixed left-0 top-0">
      {/* Logo Section */}
      <div className="flex items-center gap-3 mb-10 px-2">
        <div className="bg-white p-1 rounded-lg">
          <div className="w-8 h-8 bg-indigo-600 rounded flex items-center justify-center text-white font-bold text-xs">
            S
          </div>
        </div>
        <span className="text-white font-bold text-xl tracking-wide uppercase">
          Smart Inventory
        </span>
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 space-y-2">
        {/* Active Item: Dashboard - White background, Purple text */}
        <div
          onClick={() => navigate("/dashboard")}
          className="bg-white text-[#6366F1] flex items-center gap-3 px-4 py-3 rounded-xl font-bold shadow-sm cursor-pointer transition-all"
        >
          <Grid2X2 size={20} />
          <span>Dashboard</span>
        </div>

        {/* Inactive Items: Muted Grey text, turns white on hover */}
        <div
          onClick={() => navigate("/inventory")}
          className="flex items-center gap-3 px-4 py-3 hover:bg-white/5 hover:text-white rounded-xl transition-all cursor-pointer group"
        >
          <UserCircle2 size={20} />
          <span>Inventory</span>
        </div>

        <div
          onClick={() => navigate("/add-stock")}
          className="flex items-center gap-3 px-4 py-3 hover:bg-white/5 hover:text-white rounded-xl transition-all cursor-pointer group"
        >
          <Percent size={20} />
          <span>Add Stock</span>
        </div>

        <div
          onClick={() => navigate("/reports")}
          className="flex items-center gap-3 px-4 py-3 hover:bg-white/5 hover:text-white rounded-xl transition-all cursor-pointer group"
        >
          <FileText size={20} />
          <span>Reports</span>
        </div>

        <div
          onClick={() => navigate("/profile")}
          className="flex items-center gap-3 px-4 py-3 hover:bg-white/5 hover:text-white rounded-xl transition-all cursor-pointer group"
        >
          <User size={20} />
          <span>Profile</span>
        </div>

        <div
          onClick={() => navigate("/notifications")}
          className="flex items-center gap-3 px-4 py-3 hover:bg-white/5 hover:text-white rounded-xl transition-all cursor-pointer group"
        >
          <Bell size={20} />
          <span>Notifications</span>
        </div>
      </nav>

      {/* Logout Section */}
      <div className="mt-auto pt-6 border-t border-white/10">
        <div
          onClick={handleLogout}
          className="flex items-center gap-3 px-4 py-3 text-[#B0B7C3]
          hover:text-white  transition-all cursor-pointer group"
        >
          <LogOut size={20} />
          <span className="font-medium">Logout</span>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;