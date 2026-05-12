import React, { useState } from "react";
import { auth } from "../firebase"; // Import your firebase config
import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
import { useNavigate, Link } from "react-router-dom"; // Link is for navigating to Login
import { Eye, EyeOff } from "lucide-react"; // For password visibility toggle (optional)

const RegisterPage = () => {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    setError(""); // Reset error message
    try {
      // 1. Create the user with Email & Password
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        email,
        password,
      );
      const user = userCredential.user;

      // 2. Add the Full Name to the user profile (optional but good practice)
      await updateProfile(user, { displayName: fullName });

      console.log("Success! Account created:", user);
      navigate("/dashboard"); // Kick them to the dashboard
    } catch (err) {
      console.error("Firebase Error:", err.code);

      // Handle specific Firebase error codes
      switch (err.code) {
        case "auth/email-already-in-use":
          setError(
            "Email already in use. Please sign in or use a different email.",
          );
          break;
        case "auth/weak-password":
          setError("Password is too weak. Use at least 6 characters.");
          break;
        case "auth/invalid-email":
          setError("Invalid email address. Please check and try again.");
          break;
        default:
          setError(err.message);
      }
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#F8F9FC] font-sans p-6">
      <div className="bg-white p-12 rounded-3xl shadow-xl w-full max-w-lg text-center border border-gray-100">
        {/* --- LOGO & TITLE ROW (Styled to match your design perfectly) --- */}
        <div className="flex items-center justify-center gap-1.5 mb-1 w-full">
          {/* The White box with 'S' */}
          <div className="bg-white py-1 pl-1 rounded-lg border border-gray-100 shadow-sm">
            <div className="w-8 h-8 bg-indigo-600 rounded flex items-center justify-center text-white font-black text-xs">
              S
            </div>
          </div>

          {/* The Title - font-black and text-2xl for maximum impact */}
          <h1 className="text-indigo-600 font-black text-2xl tracking-tighter uppercase leading-none">
            Smart Investors
          </h1>
        </div>

        {/* --- WELCOME TEXT SECTION --- */}
        <div className="text-center mb-8">
          <h2 className="text-2xl font-black text-slate-900 leading-tight">
            Welcome Back
          </h2>
          <p className="text-gray-400 text-sm font-medium mt-1">
            Manage your stock with ease
          </p>
        </div>

        {error && <p className="text-red-500 text-xs mb-4">{error}</p>}

        <form onSubmit={handleRegister} className="text-left space-y-6">
          {/* NEW: Full Name Field */}
          <div className="mb-6">
            <label className="block text-slate-800 text-xs font-bold mb-2">
              Full Name
            </label>
            <input
              type="text"
              className="w-full p-4 border border-gray-100 bg-gray-50 rounded-xl outline-none focus:border-indigo-400 transition-all text-sm shadow-inner"
              placeholder="e.g., John Doe"
              onChange={(e) => setFullName(e.target.value)}
              required
            />
          </div>

          <div className="mb-6">
            <label className="block text-slate-800 text-xs font-bold mb-2">
              Email Address
            </label>
            <input
              type="email"
              className="w-full p-4 border border-gray-100 bg-gray-50 rounded-xl outline-none focus:border-indigo-400 transition-all text-sm shadow-inner"
              placeholder="admin@gmail.com"
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="mb-6">
            <label className="block text-slate-800 text-xs font-bold mb-2">
              Password
            </label>
            <div className="relative">
              <input
                type="password"
                className="w-full p-4 border border-gray-100 bg-gray-50 rounded-xl outline-none focus:border-indigo-400 transition-all text-sm shadow-inner"
                placeholder="••••••••"
                onChange={(e) => setPassword(e.target.value)}
                required
              />

              {/* Optional: Password visibility toggle */}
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
            className="w-full bg-[#4052EE] text-white py-4 rounded-xl font-bold hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-100 text-base"
          >
            Sign Up
          </button>
        </form>

        <p className="mt-8 text-gray-500 text-xs font-medium">
          Already have an account?{" "}
          <Link
            to="/"
            className="text-blue-500 cursor-pointer font-bold hover:underline"
          >
            Sign In
          </Link>
        </p>
      </div>
    </div>
  );
};

export default RegisterPage;
