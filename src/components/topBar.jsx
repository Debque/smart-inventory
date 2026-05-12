import React from "react";
import { Input } from "@/components/ui/input";
import { Bell, UserCircle, Search } from "lucide-react";
import { ChevronDown } from "lucide-react";

const TopBar = ({ userName }) => {
  return (
    <div className="flex justify-between items-center w-full px-10 py-8 bg-transparent">
      {/* 🔍 Search Bar - Increased Width & Subtle Shadow */}
      <div className="relative w-full max-w-md group">
        <Search
          className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-indigo-500 transition-colors"
          size={18}
        />
        <Input
          placeholder="Search products, IMEI, or categories..."
          className="pl-12 py-6 bg-white border border-gray-100 rounded-2xl shadow-sm focus-visible:ring-2 focus-visible:ring-indigo-100 transition-all"
        />
      </div>

      <div className="flex items-center gap-8">
        <button className="text-gray-400 hover:text-indigo-600 transition-colors">
          <Bell size={22} />
        </button>

        {/* 👤 Profile Area with Dropdown indicator */}
        <div className="flex items-center gap-4 cursor-pointer hover:bg-gray-50 p-2 rounded-xl transition-all group">
          <div className="text-right">
            <p className="text-sm font-bold text-slate-900">
              {userName || "User"}
            </p>
            <p className="text-[10px] text-gray-400 font-bold uppercase tracking-tighter">
              Admin
            </p>
          </div>
          <div className="relative">
            <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-indigo-300 to-purple-300 p-[2px]">
              <div className="w-full h-full bg-white rounded-full flex items-center justify-center overflow-hidden">
                <UserCircle className="text-indigo-600" size={22} />
              </div>
            </div>
            {/* Small status dot */}
            <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></div>
          </div>
          <ChevronDown
            size={14}
            className="text-gray-400 group-hover:text-indigo-600 transition-all"
          />
        </div>
      </div>
    </div>
  );
};

export default TopBar;
