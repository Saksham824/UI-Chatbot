// Support.jsx
import React from "react";
import { Link } from "react-router-dom";
import {
  Mail,
  MessageCircle,
  Phone,
  ArrowLeft,
  Info,
  Clock,
  Users,
  BookOpen,
  Shield,
  Languages,
  ThumbsUp,
} from "lucide-react";
import favicon from "../assets/logo.png";

const quickHelps = [
  {
    icon: <Info className="w-5 h-5 text-blue-500" />,
    title: "Account Access Issues",
    desc: "Reset your password or unlock your account easily from the login page.",
  },
  {
    icon: <Info className="w-5 h-5 text-purple-500" />,
    title: "Bot Not Responding?",
    desc: "Try refreshing the page or clearing your browser cache.",
  },
  {
    icon: <Info className="w-5 h-5 text-green-500" />,
    title: "Feature Requests",
    desc: "We love feedback! Email us your ideas for new features.",
  },
];

const troubleshootingGuides = [
  {
    title: "How to Reset Your Password",
    link: "/reset-password",
  },
  {
    title: "Troubleshooting Chatbot Issues",
    link: "/chatbot-troubleshooting",
  },
  {
    title: "Managing Your Account Settings",
    link: "/account-settings",
  },
];

const languages = ["English", "Hindi", "Spanish", "French"];

const Support = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-[#f3f0ff] via-[#e9e6f7] to-[#e0e7ff] dark:from-[#181824] dark:via-[#1E1E2F] dark:to-[#23233a] transition-colors duration-500 px-2 sm:px-4 py-6 sm:py-10">
      <div className="w-full max-w-4xl bg-white/95 dark:bg-[#23233a]/95 backdrop-blur-xl rounded-3xl shadow-2xl border border-gray-200 dark:border-[#80609f]/30 p-4 sm:p-8 md:p-12 space-y-10 transition-all duration-300">
        
        {/* Back to Home */}
        <div className="flex justify-start">
          <Link
            to="/login"
            className="inline-flex items-center gap-2 text-sm font-medium text-purple-600 hover:text-purple-800 dark:text-purple-400 dark:hover:text-purple-300 transition-colors"
            aria-label="Back to Home"
          >
            <ArrowLeft className="w-5 h-5" />
            Login
          </Link>
        </div>

        {/* Header */}
        <div className="flex flex-col items-center text-center space-y-4">
          <div className="flex items-center space-x-3">
            <div className="border-4 hidden sm:block border-[#b16dfa] rounded-2xl p-3 bg-gradient-to-r from-[#A456F7] to-[#5b94f7] shadow-md">
              <img src={favicon} alt="UI ChatBot Logo" className="w-12 h-12 rounded-lg" />
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold bg-gradient-to-r from-purple-500 to-blue-500 bg-clip-text text-transparent drop-shadow">
              Support Center
            </h1>
          </div>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl">
            Need help with <span className="font-semibold text-purple-500">UI ChatBot</span>?<br />
            We’re here to assist you with account issues, technical problems, or general inquiries.
          </p>
          <span className="text-xs text-gray-400 dark:text-gray-500 mt-1">Last Updated: June 2024</span>
        </div>

        {/* How We Help Section */}
        <div className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-[#1a1830] dark:to-[#23233a] rounded-2xl p-4 sm:p-6 shadow-inner space-y-2">
          <div className="flex items-center gap-2 mb-2">
            <ThumbsUp className="w-5 h-5 text-green-500" />
            <h3 className="text-lg font-bold text-blue-700 dark:text-blue-300">How We Help</h3>
          </div>
          <ul className="list-disc list-inside text-gray-600 dark:text-gray-400 text-sm pl-2">
            <li>Personalized support for your account and technical issues</li>
            <li>Step-by-step troubleshooting and guidance</li>
            <li>Fast response times and friendly staff</li>
            <li>Continuous improvement based on your feedback</li>
          </ul>
        </div>

        {/* Quick Help Section */}
        <div className="bg-gradient-to-r from-purple-50 to-blue-50 dark:from-[#1a1830] dark:to-[#23233a] rounded-2xl p-4 sm:p-6 shadow-inner space-y-4">
          <div className="flex items-center gap-2 mb-2">
            <Info className="w-5 h-5 text-purple-400" />
            <h3 className="text-lg font-bold text-purple-700 dark:text-purple-300">Quick Help</h3>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            {quickHelps.map((item, idx) => (
              <div key={idx} className="flex flex-col items-center text-center space-y-1">
                <span>{item.icon}</span>
                <span className="font-semibold">{item.title}</span>
                <span className="text-xs text-gray-500 dark:text-gray-400">{item.desc}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Contact Options */}
        <div className="grid gap-6 sm:grid-cols-2">
          <div className="flex flex-col items-center p-6 bg-gradient-to-br from-purple-50 to-blue-50 dark:from-[#1E1E2F] dark:to-[#23233a] rounded-2xl shadow-md hover:shadow-xl transition-all duration-200 group">
            <Mail className="w-10 h-10 text-purple-500 mb-3 group-hover:scale-110 transition-transform" />
            <h2 className="font-semibold text-lg">Email Support</h2>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1 text-center">
              Reach us directly by email for detailed inquiries.
            </p>
            <a
              href="mailto:support@uichatbot.com"
              className="mt-3 text-purple-600 hover:underline focus:outline-none focus:ring-2 focus:ring-purple-400 rounded"
            >
              sakshams824@gmail.com
            </a>
          </div>

          <div className="flex flex-col items-center p-6 bg-gradient-to-br from-purple-50 to-blue-50 dark:from-[#1E1E2F] dark:to-[#23233a] rounded-2xl shadow-md hover:shadow-xl transition-all duration-200 group">
            <MessageCircle className="w-10 h-10 text-blue-500 mb-3 group-hover:scale-110 transition-transform" />
            <h2 className="font-semibold text-lg">Live Chat</h2>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1 text-center">
              Chat with our team in real time for quick solutions.
            </p>
            <Link
              to="/chat"
              className="mt-3 text-blue-600 hover:underline focus:outline-none focus:ring-2 focus:ring-blue-400 rounded"
            >
              Start Chat
            </Link>
          </div>

          <div className="flex flex-col items-center p-6 bg-gradient-to-br from-purple-50 to-blue-50 dark:from-[#1E1E2F] dark:to-[#23233a] rounded-2xl shadow-md hover:shadow-xl transition-all duration-200 group sm:col-span-2">
            <Phone className="w-10 h-10 text-green-500 mb-3 group-hover:scale-110 transition-transform" />
            <h2 className="font-semibold text-lg">Phone Support</h2>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1 text-center">
              Call us for urgent issues and immediate help.
            </p>
            <a
              href="tel:+916005310237"
              className="mt-3 text-green-600 hover:underline focus:outline-none focus:ring-2 focus:ring-green-400 rounded"
            >
              +91 (600) 531-0237
            </a>
            <div className="flex items-center gap-2 mt-2 text-xs text-gray-500 dark:text-gray-400">
              <Clock className="w-4 h-4" />
              Mon-Fri: 9am – 6pm IST
            </div>
          </div>
        </div>

        {/* Community Forum & Feedback */}
        <div className="grid gap-6 sm:grid-cols-2">
          <div className="flex flex-col items-center p-6 bg-gradient-to-br from-blue-50 to-purple-50 dark:from-[#23233a] dark:to-[#1a1830] rounded-2xl shadow-md">
            <Users className="w-8 h-8 text-blue-500 mb-2" />
            <h2 className="font-semibold text-lg">Community Forum</h2>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1 text-center">
              Connect with other users, share tips, and get peer support.
            </p>
            <a
              href="https://community.uichatbot.com"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 text-blue-600 hover:underline"
            >
              Visit Forum
            </a>
          </div>
          <div className="flex flex-col items-center p-6 bg-gradient-to-br from-blue-50 to-purple-50 dark:from-[#23233a] dark:to-[#1a1830] rounded-2xl shadow-md">
            <ThumbsUp className="w-8 h-8 text-green-500 mb-2" />
            <h2 className="font-semibold text-lg">Feedback</h2>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1 text-center">
              Help us improve! Share your thoughts or report bugs.
            </p>
            <a
              href="mailto:feedback@uichatbot.com"
              className="mt-3 text-green-600 hover:underline"
            >
              Send Feedback
            </a>
          </div>
        </div>

        {/* Response Times & Security Notice */}
        <div className="grid gap-6 sm:grid-cols-2">
          <div className="flex flex-col items-center p-6 bg-gradient-to-br from-purple-50 to-blue-50 dark:from-[#1a1830] dark:to-[#23233a] rounded-2xl shadow-md">
            <Clock className="w-8 h-8 text-purple-500 mb-2" />
            <h2 className="font-semibold text-lg">Response Times</h2>
            <ul className="text-sm text-gray-600 dark:text-gray-400 mt-1 text-center space-y-1">
              <li><span className="font-semibold">Email:</span> 24 hours</li>
              <li><span className="font-semibold">Live Chat:</span> Under 5 minutes (Mon-Fri, 9am–6pm IST)</li>
              <li><span className="font-semibold">Phone:</span> Immediate during working hours</li>
            </ul>
          </div>
          <div className="flex flex-col items-center p-6 bg-gradient-to-br from-purple-50 to-blue-50 dark:from-[#1a1830] dark:to-[#23233a] rounded-2xl shadow-md">
            <Shield className="w-8 h-8 text-indigo-500 mb-2" />
            <h2 className="font-semibold text-lg">Security Notice</h2>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1 text-center">
              We will never ask for your password or sensitive information via email or chat. Please report any suspicious activity.
            </p>
          </div>
        </div>

        {/* Languages Supported */}
        <div className="flex flex-col items-center p-4 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-[#23233a] dark:to-[#1a1830] rounded-2xl shadow-inner">
          <div className="flex items-center gap-2 mb-2">
            <Languages className="w-5 h-5 text-blue-500" />
            <h3 className="text-lg font-bold text-blue-700 dark:text-blue-300">Languages Supported</h3>
          </div>
          <div className="flex flex-wrap gap-2 justify-center">
            {languages.map((lang, idx) => (
              <span key={idx} className="px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-200 rounded-full text-xs font-semibold">
                {lang}
              </span>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="pt-6 border-t border-gray-200 dark:border-gray-700 text-center text-sm text-gray-500 dark:text-gray-400 space-y-2">
          <p>
            Looking for more info? Visit our{" "}
            <Link to="/faq" className="underline hover:text-purple-500">
              FAQ
            </Link>{" "}
            or check our{" "}
            <Link to="/privacy" className="underline hover:text-purple-500">
              Privacy Policy
            </Link>
            .
          </p>
          <p className="mt-2">© {new Date().getFullYear()} UI ChatBot. All rights reserved.</p>
        </div>
      </div>
    </div>
  );
};

export default Support;