import React, { useState } from "react";
import { Link } from "react-router-dom";
import favicon from "../assets/logo.png";
import { Github, Mail, Lock, User, Globe2 } from "lucide-react";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [language, setLanguage] = useState("en");

  const handleSubmit = (e) => {
    e.preventDefault();
    // Add login logic here
    console.log({ email, password });
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-gradient-to-br from-[#f3f0ff] via-[#e9e6f7] to-[#e0e7ff] dark:from-[#181824] dark:via-[#1E1E2F] dark:to-[#23233a] transition-colors duration-500">
      {/* Left Section - Login Form */}
      <div className="flex-1 flex items-center justify-center p-4 sm:p-8">
        <div className="w-full max-w-md bg-white/90 dark:bg-[#23233a]/90 backdrop-blur-xl rounded-3xl shadow-2xl border border-gray-200 dark:border-[#80609f]/30 p-6 sm:p-10 space-y-8 transition-all duration-300">
          <div className="flex justify-between items-center">
            <h2 className="text-3xl ml-10 sm:text-4xl font-extrabold text-center bg-gradient-to-r from-purple-500 to-blue-500 bg-clip-text text-transparent drop-shadow-md">
              Welcome Back
            </h2>
          </div>
          <p className="text-center text-base text-gray-500 dark:text-gray-400">
            Sign in to continue using <span className="font-semibold">UI ChatBot</span>
          </p>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Email */}
            <div className="relative">
              <Mail className="absolute left-3 top-3 text-gray-400 w-5 h-5 pointer-events-none" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email address"
                required
                className="w-full pl-11 pr-3 py-3 rounded-xl bg-gray-50 dark:bg-[#23233a] border border-gray-200 dark:border-[#80609f]/30 focus:ring-2 focus:ring-purple-400 focus:border-purple-400 dark:focus:ring-purple-600 outline-none transition text-base shadow-sm"
              />
            </div>

            {/* Password */}
            <div className="relative">
              <Lock className="absolute left-3 top-3 text-gray-400 w-5 h-5 pointer-events-none" />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Password"
                required
                className="w-full pl-11 pr-3 py-3 rounded-xl bg-gray-50 dark:bg-[#23233a] border border-gray-200 dark:border-[#80609f]/30 focus:ring-2 focus:ring-purple-400 focus:border-purple-400 dark:focus:ring-purple-600 outline-none transition text-base shadow-sm"
              />
            </div>

            {/* Options */}
            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 cursor-pointer select-none">
                <input type="checkbox" className="accent-purple-500" />
                Remember me
              </label>
              <Link to="/forgot-password" className="text-purple-500 hover:text-purple-700 transition font-medium">
                Forgot password?
              </Link>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 text-white font-semibold shadow-lg transition-all duration-200 transform hover:-translate-y-0.5 focus:ring-2 focus:ring-purple-400 focus:outline-none"
            >
              Sign In
            </button>
          </form>

          {/* Privacy & Security Note */}
          <div className="text-xs text-gray-400 dark:text-gray-500 text-center">
            <span className="inline-block align-middle mr-1">🔒</span>
            Your credentials are encrypted and securely stored. <Link to="/privacy" className="underline hover:text-purple-500">Learn more</Link>
          </div>

          {/* Divider */}
          <div className="flex items-center gap-2 text-gray-400 dark:text-gray-500 text-sm">
            <span className="flex-1 h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent dark:via-gray-700" />
            <span className="px-2">or continue with</span>
            <span className="flex-1 h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent dark:via-gray-700" />
          </div>

          {/* Social Logins */}
          <div className="flex gap-4">
            <button className="flex-1 flex items-center justify-center gap-2 px-3 py-2 rounded-xl bg-gray-100 dark:bg-[#23233a] hover:bg-gray-200 dark:hover:bg-[#2d2d44] transition text-base font-medium shadow-sm border border-gray-200 dark:border-[#80609f]/20 focus:ring-2 focus:ring-purple-400">
              <Github className="w-5 h-5" /> GitHub
            </button>
            <button className="flex-1 flex items-center justify-center gap-2 px-3 py-2 rounded-xl bg-gray-100 dark:bg-[#23233a] hover:bg-gray-200 dark:hover:bg-[#2d2d44] transition text-base font-medium shadow-sm border border-gray-200 dark:border-[#80609f]/20 focus:ring-2 focus:ring-blue-400">
              <User className="w-5 h-5 text-blue-500" /> Google
            </button>
          </div>

          {/* Register Link */}
          <p className="text-center text-sm text-gray-500 dark:text-gray-400">
            Don’t have an account?{" "}
            <Link to="/signup" className="text-purple-500 hover:text-purple-700 font-semibold transition">
              Sign up
            </Link>
          </p>

          {/* Need Help Section */}
          <div className="mt-4 text-xs text-center text-gray-400 dark:text-gray-500">
            Need help? Visit our <Link to="/faq" className="underline hover:text-purple-500">FAQ</Link> or <Link to="/support" className="underline hover:text-purple-500">Contact Support</Link>.
          </div>
        </div>
      </div>

      {/* Right Section - Branding (only visible on large devices) */}
<div className="hidden lg:flex flex-1 flex-col items-center justify-center p-6 sm:p-10 text-center lg:text-left bg-gradient-to-br from-purple-100/40 via-blue-100/40 to-transparent dark:from-purple-900/40 dark:via-blue-900/40 dark:to-transparent">
  <div className="flex flex-col items-center lg:items-start space-y-6 w-full max-w-lg mx-auto">
    <div className="flex items-center justify-center space-x-4 bg-gradient-to-r from-[#A456F7]/10 to-[#3D81F6]/10 p-3 rounded-xl shadow-sm mb-6 cursor-pointer transition hover:scale-105">
      <div className="border-4 flex items-center justify-center border-[#b16dfa] rounded-2xl p-3 bg-gradient-to-r from-[#A456F7] to-[#5b94f7] shadow-md">
        <img src={favicon} alt="QuickGPT Logo" className="w-12 h-12 rounded-lg" />
      </div>
      <div className="block flex-col">
        <h1 className="bg-gradient-to-r from-[#b16dfa] to-[#5b94f7] bg-clip-text text-transparent text-2xl font-extrabold tracking-tight">
          UI ChatBot
        </h1>
        <p className="text-purple-400 text-xs font-medium">
          Intelligent AI Assistant
        </p>
      </div>
    </div>
    <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold bg-gradient-to-r from-[#b16dfa] to-[#5b94f7] bg-clip-text text-transparent drop-shadow-lg">
      Welcome to UI ChatBot
    </h1>
    <p className="text-lg text-gray-600 dark:text-gray-400">
      Log in to unlock the full power of{" "}
      <span className="font-semibold text-purple-500">Ultra Intelligence</span>.
    </p>
    {/* Features List */}
    <ul className="mt-4 space-y-2 text-left text-base text-gray-700 dark:text-gray-300">
      <li className="flex items-center gap-2">
        <span className="text-purple-500">✔</span> Real-time AI-powered responses
      </li>
      <li className="flex items-center gap-2">
        <span className="text-purple-500">✔</span> Secure cloud-based chat history
      </li>
      <li className="flex items-center gap-2">
        <span className="text-purple-500">✔</span> Customizable conversation flows
      </li>
      <li className="flex items-center gap-2">
        <span className="text-purple-500">✔</span> 24/7 support and updates
      </li>
    </ul>
    {/* Testimonial */}
    <div className="mt-6 p-4 rounded-xl bg-white/70 dark:bg-[#23233a]/70 shadow text-sm text-gray-700 dark:text-gray-300 italic border-l-4 border-purple-400">
      “UI ChatBot has transformed the way our team collaborates and solves problems. Highly recommended!”<br />
      <span className="not-italic font-semibold text-purple-500">— Alex, Product Manager</span>
    </div>
  </div>
</div>

    </div>
  );
};

export default Login;