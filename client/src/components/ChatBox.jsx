import React, { useEffect, useState, useRef } from "react";
import { useAppContext } from "../context/AppContext";
import favicon from "../assets/logo.png";
import Message from "./Message";
import { assets } from "../assets/assets";

const ChatBox = () => {
  const { selectedChat } = useAppContext();
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [prompt, setPrompt] = useState('');
  const [mode, setMode] = useState('text');
  const [isPublished, setIsPublished] = useState(false);

  const messagesEndRef = useRef(null);

  const onSubmit = async (e) => {
    e.preventDefault();
    // Add your submit logic here
  };

  useEffect(() => {
    if (selectedChat) {
      setMessages(selectedChat.messages);
    }
  }, [selectedChat]);

  // Auto-scroll to bottom on new message
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  return (
    <div className="relative flex-1 flex flex-col justify-between  dark:from-[#181824] dark:to-[#1E1E2F] rounded-2xl mx-auto max-w-4xl min-h-[80vh] p-2 sm:p-6 md:p-10">
      {/* Chat Messages */}
      <div className="flex-1 overflow-y-auto px-1 sm:px-4 py-4 space-y-4">
        {messages.length === 0 && (
          <div className="h-full flex flex-col items-center justify-center text-center space-y-6 pt-10">
            {/* Logo */}
            <div className="border-4 border-[#b16dfa] rounded-2xl p-3 bg-gradient-to-r from-[#A456F7] to-[#5b94f7] shadow-lg">
              <img
                src={favicon}
                alt="QuickGPT Logo"
                className="w-24 h-24 rounded-xl"
              />
            </div>
            {/* Title + Subtitle */}
            <div className="space-y-2">
              <h1 className="bg-gradient-to-r from-[#b16dfa] to-[#5b94f7] bg-clip-text text-transparent text-4xl md:text-5xl font-extrabold tracking-tight drop-shadow">
                UI ChatBot
              </h1>
              <p className="text-purple-400 font-semibold mt-1 text-lg">
                Intelligent AI Assistant
              </p>
            </div>
            {/* Tagline */}
            <p className="text-2xl sm:text-4xl text-gray-600 dark:text-gray-400 font-light">
              Ask me anything
            </p>
          </div>
        )}

        {messages.map((message, index) => (
          <Message key={index} message={message} />
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Loader */}
      {loading && (
        <div className="flex items-center justify-center gap-2 py-2">
          <div className="w-2 h-2 rounded-full bg-purple-400 animate-bounce" />
          <div className="w-2 h-2 rounded-full bg-purple-500 animate-bounce delay-150" />
          <div className="w-2 h-2 rounded-full bg-purple-600 animate-bounce delay-300" />
        </div>
      )}

        {/* Checkbox (only for image mode) */}
  {mode === "image" && (
    <label
      className="px-4 py-2 rounded-full shadow-md
                 bg-white/90 dark:bg-[#1E1E2F]/90 
                 border border-gray-200 dark:border-[#80609f]/30
                 text-xs sm:text-sm font-medium cursor-pointer
                 flex items-center justify-center gap-2
                 hover:bg-gradient-to-r hover:from-purple-500 hover:to-blue-500 hover:text-white
                 transition-all backdrop-blur-md"
    >
      <input
        type="checkbox"
        checked={isPublished}
        onChange={(e) => setIsPublished(e.target.checked)}
        className="accent-purple-500 cursor-pointer"
      />
      <span>Publish Generated Image To Community</span>
    </label>
  )}

      {/* Prompt Input Box */}
      <form
        onSubmit={onSubmit}
        className="sticky bottom-0 left-0 w-full z-20
          bg-white/80 dark:bg-[#1E1E2F]/80
          border border-gray-200 dark:border-[#80609f]/30
          rounded-full shadow-lg
          px-2 py-2 sm:px-4 sm:py-3 flex gap-2 sm:gap-3 items-center
          backdrop-blur-md
          transition-all"
        style={{ marginTop: "1rem" }}
      >
        <select
          value={mode}
          onChange={(e) => setMode(e.target.value)}
          className="rounded-full px-3 py-2 text-sm font-medium bg-gradient-to-r from-purple-100 to-blue-100 dark:from-purple-900 dark:to-blue-900 border-none focus:ring-2 focus:ring-purple-400 transition"
        >
          <option className="dark:bg-purple-900" value="text">
            Text
          </option>
          <option className="dark:bg-purple-900" value="image">
            Image
          </option>
        </select>
        <input
          type="text"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="Type your prompt here..."
          className="flex-1 w-full text-sm outline-none bg-transparent px-2 py-2 rounded-full focus:bg-white dark:focus:bg-[#23233a] transition"
          required
        />
        <button
          disabled={loading}
          className={`transition-all duration-200 rounded-full p-2 ${loading ? "bg-gray-200 dark:bg-gray-700 cursor-not-allowed" : "bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600"} shadow-md`}
          aria-label={loading ? "Stop" : "Send"}
          type="submit"
        >
          <img
            className="w-7 h-7"
            src={loading ? assets.stop_icon : assets.send_icon}
            alt={loading ? "Stop" : "Send"}
          />
        </button>
      </form>
    </div>
  );
};

export default ChatBox;