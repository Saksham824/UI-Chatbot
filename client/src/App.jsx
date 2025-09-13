import { useState } from "react";
import "./App.css";
import Sidebar from "./components/Sidebar";
import { Routes, Route, useLocation, Navigate } from "react-router-dom";
import ChatBox from "./components/ChatBox";
import Credits from "./pages/Credits";
import Community from "./pages/Community";
import "./assets/prism.css";
import Loading from "./pages/Loading";
import Login from "./pages/Login";
import Signup from "./pages/SignUp";
import { useAppContext } from "./context/AppContext";
import Privacy from "./pages/Privacy";
import Support from "./pages/Support";
import FAQ from "./pages/FAQ";

function App() {
  const { user } = useAppContext();
  const { pathname } = useLocation();

  if (pathname === "/loading") return <Loading />;

  return (
    <div className="bg-gradient-to-b from-[#F9F8FF] to-[#ECEAFF] dark:from-[#1A0F2E] dark:to-[#0A0A1A] text-gray-900 dark:text-white">
      <Routes>
        {/* ---------- Public Routes ---------- */}
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/faq" element={<FAQ />} />
        <Route path="/support" element={<Support />} />
        <Route path="/privacy" element={<Privacy />} />

        {/* ---------- Protected Routes ---------- */}
        {user ? (
          <Route
            path="*"
            element={
              <div className="flex h-screen w-screen">
                <Sidebar />
                <div className="flex-1 overflow-y-auto">
                  <Routes>
                    <Route path="/" element={<ChatBox />} />
                    <Route path="/credits" element={<Credits />} />
                    <Route path="/community" element={<Community />} />
                  </Routes>
                </div>
              </div>
            }
          />
        ) : (
          <Route path="*" element={<Navigate to="/login" replace />} />
        )}
      </Routes>
    </div>
  );
}

export default App;
