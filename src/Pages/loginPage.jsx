import React, { useState } from "react";
import { auth } from "../firebase";
import { signInWithEmailAndPassword } from "firebase/auth";
import { useNavigate, Link } from "react-router-dom";
// 1. Add these icons
import { Eye, EyeOff } from "lucide-react"; 

const LoginPage = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  // 2. Add the toggle state
  const [showPassword, setShowPassword] = useState(false); 
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    try {
      // Added .trim() to ensure no accidental spaces break the login
      await signInWithEmailAndPassword(auth, email.trim(), password);
      navigate("/dashboard");
    // eslint-disable-next-line no-unused-vars
    } catch (err) {
      setError("Invalid email or password. Please try again.");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#F8F9FC] p-6">
      <div className="bg-white p-12 rounded-3xl shadow-xl w-full max-w-lg text-center border border-gray-100">
        
        {/* Logo Section */}
        <div className="flex items-center justify-center gap-1.5 mb-8">
          <div className="bg-white p-1 rounded-lg border border-gray-100 shadow-sm">
            <div className="w-8 h-8 bg-indigo-600 rounded flex items-center justify-center text-white font-black text-xs">
              S
            </div>
          </div>
          <h1 className="text-indigo-600 font-black text-2xl tracking-tighter uppercase">
            Smart Investors
          </h1>
        </div>

        <h2 className="text-2xl font-black text-slate-900">Welcome Back</h2>
        <p className="text-gray-400 text-sm mb-8">Manage your stock with ease</p>

        {error && <p className="text-red-500 text-xs mb-4">{error}</p>}

        <form onSubmit={handleLogin} className="text-left space-y-6">
          <div>
            <label className="block text-slate-800 text-xs font-bold mb-2">Email Address</label>
            <input
              type="email"
              className="w-full p-4 border border-gray-100 bg-gray-50 rounded-xl outline-none focus:border-indigo-400 text-sm"
              placeholder="admin@gmail.com"
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          {/* 3. Password field with Toggle */}
          <div>
            <label className="block text-slate-800 text-xs font-bold mb-2">Password</label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                className="w-full p-4 border border-gray-100 bg-gray-50 rounded-xl outline-none focus:border-indigo-400 text-sm shadow-inner"
                placeholder="••••••••"
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-indigo-600 transition-colors"
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-[#4052EE] text-white py-4 rounded-xl font-bold hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-100"
          >
            Sign In
          </button>
        </form>

        <p className="mt-8 text-gray-500 text-xs font-medium">
          Don't have an account?{" "}
          <Link to="/register" className="text-blue-500 font-bold hover:underline">
            Sign Up
          </Link>
        </p>
      </div>
    </div>
  );
};

export default LoginPage;