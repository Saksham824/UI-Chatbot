import React, { useState } from "react";
import { useAppContext } from "../context/AppContext";
import { assets } from "../assets/assets";
import { DiamondPlus, Plus, Menu, X } from "lucide-react";
import moment from "moment";
import favicon from "../assets/logo.png";

const Sidebar = () => {
  const { chats, selectedChat, setSelectedChat, theme, setTheme, user, navigate } =
    useAppContext();
  const [search, setSearch] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Responsive sidebar classes
  const sidebarClasses = `
    fixed md:static top-0 left-0 z-40
    h-full w-72 max-w-full
    bg-gradient-to-b from-[#F9F8FF] to-[#ECEAFF] dark:from-[#1A0F2E] dark:to-[#0A0A1A]
    border-r border-[#80609f]/30 backdrop-blur-3xl
    transition-transform duration-300
    flex flex-col p-4
    shadow-xl
    ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
    md:translate-x-0
  `;

  return (
    <>
      {/* Hamburger */}
      {!sidebarOpen && (
        <button
          className="md:hidden fixed top-4 left-4 z-50 bg-white/90 dark:bg-[#1A0F2E]/90 p-2 rounded-full shadow-lg focus:outline-none border border-[#A456F7]/20"
          onClick={() => setSidebarOpen(true)}
          aria-label="Open sidebar"
        >
          <Menu className="w-6 h-6 text-[#A456F7]" />
        </button>
      )}

      {/* Overlay for mobile */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/30 backdrop-blur-sm md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <aside className={sidebarClasses} style={{ minWidth: 0 }}>

        {/* Logo and Title */}
        <div
          className="md:flex items-center justify-center space-x-4 md:bg-gradient-to-r from-[#A456F7]/10 to-[#3D81F6]/10 p-3 rounded-xl md:shadow-sm mb-6 cursor-pointer"
          onClick={() => {
            setSidebarOpen(false);
          }}
        >
          <div className="border-2 flex items-center justify-center border-[#b16dfa] rounded-xl bg-gradient-to-r from-[#A456F7] p-1 hover:scale-105 transition-transform duration-300">
            <img src={favicon} alt="QuickGPT Logo" className="w-12 h-12 rounded-lg" />
          </div>
          <div className=" hidden md:block  flex-col">
            <h1 className="bg-gradient-to-r from-[#b16dfa] to-[#5b94f7] bg-clip-text text-transparent text-2xl font-extrabold tracking-tight">
              UI ChatBot
            </h1>
            <p className="text-purple-400 text-xs font-medium">
              Intelligent AI Assistant
            </p>
          </div>
        </div>

        {/* New Chat Button */}
        <button
          className="flex gap-2 items-center justify-center w-full mt-2 text-white bg-gradient-to-r from-[#A456F7]/20 to-[#3D81F6]/20 hover:to-[#3D81F6]/10 transition-all duration-300 text-base rounded-xl py-3 mb-4 shadow focus:outline-none focus:ring-2 focus:ring-[#A456F7]"
          onClick={() => {}}
        >
          <Plus className="w-5" />
          <span className="mr-2 font-semibold">New Chat</span>
        </button>

        {/* Search */}
        <div className="flex gap-3 items-center border border-gray-200 dark:border-purple-300 rounded-xl p-3 mt-2 shadow-sm bg-white/80 dark:bg-[#1A0F2E]/60">
          <img className="w-4" src={assets.search_icon} alt="Search" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="placeholder:text-gray-400 bg-transparent outline-none text-sm flex-1"
            type="text"
            placeholder="Search your chat here"
          />
        </div>

        {/* Recent Chats */}
        {chats.length > 0 && (
          <p className="mt-5 mb-2 text-xs font-semibold text-gray-500 dark:text-gray-300 uppercase tracking-wider">
            Recent Chats
          </p>
        )}
        <div className="flex-1 overflow-y-auto mt-1 text-sm space-y-2 pr-1 custom-scrollbar">
          {chats
            .filter(
              (chat) =>
                chat.messages[0]?.content
                  .toLowerCase()
                  .includes(search.toLowerCase()) ||
                chat.name.toLowerCase().includes(search.toLowerCase())
            )
            .map((chat) => (
              <div
                onClick={() => {
                  navigate("/");
                  setSelectedChat(chat);
                  setSidebarOpen(false);
                }}
                key={chat._id}
                className={`p-3 px-4 rounded-lg cursor-pointer flex justify-between items-center group transition-all border border-transparent hover:border-[#A456F7] hover:bg-gradient-to-r hover:from-[#A456F7]/10 hover:to-[#3D81F6]/10 ${
                  selectedChat === chat._id
                    ? "bg-gradient-to-r from-[#A456F7]/20 to-[#3D81F6]/20 border-[#A456F7]"
                    : "dark:bg-[#57317C]/10"
                }`}
              >
                <div>
                  <p className="truncate w-44 font-medium">
                    {chat.messages.length > 0
                      ? chat.messages[0].content.slice(0, 32)
                      : chat.name}
                  </p>
                  <p className="text-xs text-gray-400 dark:text-[#B1A6C0]">
                    {moment(chat.updatedAt).fromNow()}
                  </p>
                </div>
                <img
                  src={assets.bin_icon}
                  className="hidden group-hover:block w-4 cursor-pointer"
                  alt="Delete"
                  title="Delete chat"
                  onClick={e => {
                    e.stopPropagation();
                    // Add delete chat logic here
                  }}
                />
              </div>
            ))}
        </div>

        {/* Community Images */}
        <div
          onClick={() => {
            navigate("/community");
            setSidebarOpen(false);
          }}
          className="flex items-center gap-3 p-3 mt-5 border border-gray-200 dark:border-white/15 rounded-xl cursor-pointer hover:bg-gradient-to-r hover:from-[#A456F7]/10 hover:to-[#3D81F6]/10 transition-all duration-300 shadow-sm"
        >
          <img src={assets.gallery_icon} className="w-5" alt="Community" />
          <div className="flex flex-col text-sm">
            <p className="font-semibold">Community Images</p>
          </div>
        </div>

        {/* Credits */}
        <div
          onClick={() => {
            navigate("/credits");
            setSidebarOpen(false);
          }}
          className="flex items-center gap-3 p-3 mt-3 border border-gray-200 dark:border-white/15 rounded-xl cursor-pointer hover:bg-gradient-to-r hover:from-[#A456F7]/10 hover:to-[#3D81F6]/10 transition-all duration-300"
        >
          <DiamondPlus className="w-5 text-[#A456F7]" />
          <div className="flex flex-col text-sm">
            <p className="font-semibold">Credits: {user?.credits}</p>
            <p className="text-xs text-gray-400">
              Purchase credits to use chatbot
            </p>
          </div>
        </div>

        {/* User Profile */}
        <div className="flex items-center gap-3 p-3 mt-3 border border-gray-200 dark:border-white/15 rounded-xl cursor-pointer group shadow-sm">
          <img
            src={assets.user_icon}
            className="w-8 h-8 rounded-full"
            alt="User"
          />
          <p className="flex-1 text-sm dark:text-primary truncate font-semibold">
            {user ? user.name : "Login your account"}
          </p>
          {user && (
            <img
              src={assets.logout_icon}
              className="h-5 cursor-pointer hidden group-hover:block"
              alt="Logout"
              title="Logout"
              onClick={() => {
                
              }}
            />
          )}
        </div>
      </aside>
    </>
  );
};

export default Sidebar;