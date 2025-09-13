// FAQ.jsx
import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeftIcon,
  QuestionMarkCircleIcon,
  ShieldCheckIcon,
  UserIcon,
  LockClosedIcon,
  MagnifyingGlassIcon,
  ChatBubbleLeftRightIcon,
  ChevronDownIcon,
  ChevronUpIcon,
  StarIcon,
  EnvelopeIcon,
} from "@heroicons/react/24/outline";

const faqs = [
  {
    question: "Is my data shared with third parties?",
    answer:
      "No. We never sell or share your data with third parties. Your privacy is our top priority.",
    icon: <ShieldCheckIcon className="w-6 h-6 text-green-500" />,
    updated: "2024-06-01",
    popular: true,
  },
  {
    question: "How can I delete my account?",
    answer:
      "You can request account deletion anytime by contacting our support team or using the account settings page.",
    icon: <UserIcon className="w-6 h-6 text-purple-500" />,
    updated: "2024-05-28",
    popular: false,
  },
  {
    question: "What data do you collect?",
    answer:
      "We only collect data necessary for authentication and improving your experience. See our Privacy Policy for details.",
    icon: <LockClosedIcon className="w-6 h-6 text-indigo-500" />,
    updated: "2024-06-02",
    popular: true,
  },
  {
    question: "Can I export my data?",
    answer:
      "Yes. You can request a copy of your personal data at any time from the settings page.",
    icon: <ShieldCheckIcon className="w-6 h-6 text-blue-500" />,
    updated: "2024-05-30",
    popular: false,
  },
  {
    question: "How do I contact support?",
    answer:
      "You can reach out via email at support@uichatbot.com or visit our Contact Support page.",
    icon: <QuestionMarkCircleIcon className="w-6 h-6 text-pink-500" />,
    updated: "2024-06-03",
    popular: true,
  },
  {
    question: "How do I reset my password?",
    answer:
      "Go to the login page and click on 'Forgot Password'. Follow the instructions sent to your email.",
    icon: <LockClosedIcon className="w-6 h-6 text-yellow-500" />,
    updated: "2024-06-04",
    popular: false,
  },
  {
    question: "Can I use UI ChatBot on mobile?",
    answer:
      "Absolutely! Our platform is fully responsive and works seamlessly on all devices.",
    icon: <ChatBubbleLeftRightIcon className="w-6 h-6 text-cyan-500" />,
    updated: "2024-06-01",
    popular: false,
  },
];

const FAQ = () => {
  const [search, setSearch] = useState("");
  const [openIndexes, setOpenIndexes] = useState([]);
  const [feedback, setFeedback] = useState({}); // { idx: 'yes' | 'no' }

  const filteredFaqs = faqs.filter(
    (faq) =>
      faq.question.toLowerCase().includes(search.toLowerCase()) ||
      faq.answer.toLowerCase().includes(search.toLowerCase())
  );

  const toggleAll = (expand) => {
    if (expand) {
      setOpenIndexes(filteredFaqs.map((_, idx) => idx));
    } else {
      setOpenIndexes([]);
    }
  };

  const handleToggle = (idx) => {
    setOpenIndexes((prev) =>
      prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx]
    );
  };

  const handleFeedback = (idx, value) => {
    setFeedback((prev) => ({ ...prev, [idx]: value }));
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-[#f3f0ff] via-[#e9e6f7] to-[#e0e7ff] dark:from-[#181824] dark:via-[#1E1E2F] dark:to-[#23233a] transition-colors duration-500 px-2 sm:px-4 py-6 sm:py-10">
      <div className="w-full max-w-4xl bg-white/95 dark:bg-[#23233a]/95 backdrop-blur-xl rounded-3xl shadow-2xl border border-gray-200 dark:border-[#80609f]/30 p-6 sm:p-10 space-y-10 transition-all duration-300">
        {/* Back to Home */}
        <div className="flex justify-between items-center">
          <Link
            to="/login"
            className="inline-flex items-center gap-2 text-sm font-medium text-purple-600 hover:text-purple-800 dark:text-purple-400 dark:hover:text-purple-300 transition-colors"
          >
            <ArrowLeftIcon className="w-5 h-5" />
            Login
          </Link>
          <div className="flex gap-2">
            <button
              className="text-xs px-3 py-1 rounded-lg bg-purple-100 dark:bg-purple-900 text-purple-700 dark:text-purple-200 hover:bg-purple-200 dark:hover:bg-purple-800 transition"
              onClick={() => toggleAll(true)}
            >
              Expand All
            </button>
            <button
              className="text-xs px-3 py-1 rounded-lg bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-200 hover:bg-blue-200 dark:hover:bg-blue-800 transition"
              onClick={() => toggleAll(false)}
            >
              Collapse All
            </button>
          </div>
        </div>

        {/* Header */}
        <div className="flex flex-col items-center text-center space-y-3">
          <QuestionMarkCircleIcon className="w-12 h-12 text-purple-500 animate-bounce" />
          <h1 className="text-3xl sm:text-4xl font-extrabold bg-gradient-to-r from-purple-500 to-blue-500 bg-clip-text text-transparent">
            Frequently Asked Questions
          </h1>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl">
            Here are some common questions and answers to help you get the most out of{" "}
            <span className="font-semibold text-purple-500">UI ChatBot</span>.
          </p>
        </div>

        {/* Search Bar */}
        <div className="flex items-center justify-center">
          <div className="relative w-full max-w-md">
            <MagnifyingGlassIcon className="w-5 h-5 absolute left-3 top-2.5 text-gray-400" />
            <input
              type="text"
              placeholder="Search FAQs..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-[#181824] text-gray-800 dark:text-gray-200 focus:ring-2 focus:ring-purple-400 outline-none transition"
              aria-label="Search FAQs"
            />
          </div>
        </div>

        {/* Popular Questions */}
        <div>
          <h2 className="text-lg font-bold text-purple-600 mb-2 flex items-center gap-2">
            <StarIcon className="w-5 h-5 text-yellow-400" />
            Popular Questions
          </h2>
          <div className="flex flex-wrap gap-2">
            {faqs
              .filter((faq) => faq.popular)
              .map((faq, idx) => (
                <span
                  key={faq.question}
                  className="inline-flex items-center px-3 py-1 rounded-full bg-gradient-to-r from-purple-100 to-blue-100 dark:from-purple-900 dark:to-blue-900 text-purple-700 dark:text-purple-200 text-xs font-medium"
                >
                  {faq.question}
                </span>
              ))}
          </div>
        </div>

        {/* FAQ List */}
        <div className="space-y-6">
          {filteredFaqs.length === 0 && (
            <div className="text-center text-gray-500 dark:text-gray-400">
              No FAQs found for your search.
            </div>
          )}
          {filteredFaqs.map((faq, idx) => (
            <div
              key={faq.question}
              className="group bg-gradient-to-r from-purple-50 to-blue-50 dark:from-[#1a1830] dark:to-[#23233a] rounded-xl p-4 sm:p-6 shadow-md transition-all duration-200"
            >
              <button
                className="flex items-center w-full gap-3 cursor-pointer font-semibold text-gray-800 dark:text-gray-200 group-open:text-purple-600 transition-colors focus:outline-none focus:ring-2 focus:ring-purple-400 rounded-lg"
                aria-expanded={openIndexes.includes(idx)}
                aria-controls={`faq-content-${idx}`}
                onClick={() => handleToggle(idx)}
              >
                {faq.icon}
                <span className="flex-1 text-left">{faq.question}</span>
                {openIndexes.includes(idx) ? (
                  <ChevronUpIcon className="w-5 h-5 text-purple-500" />
                ) : (
                  <ChevronDownIcon className="w-5 h-5 text-purple-500" />
                )}
              </button>
              <div
                id={`faq-content-${idx}`}
                className={`overflow-hidden transition-all duration-300 ${
                  openIndexes.includes(idx) ? "max-h-40 mt-3" : "max-h-0"
                }`}
                aria-hidden={!openIndexes.includes(idx)}
              >
                <p className="text-gray-600 dark:text-gray-400">{faq.answer}</p>
                <div className="flex items-center justify-between mt-4">
                  <span className="text-xs text-gray-400">
                    Last updated: {faq.updated}
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-gray-500">Was this helpful?</span>
                    <button
                      className={`px-2 py-1 rounded-full text-xs ${
                        feedback[idx] === "yes"
                          ? "bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-200"
                          : "hover:bg-green-50 dark:hover:bg-green-800"
                      }`}
                      onClick={() => handleFeedback(idx, "yes")}
                      aria-label="Mark as helpful"
                    >
                      Yes
                    </button>
                    <button
                      className={`px-2 py-1 rounded-full text-xs ${
                        feedback[idx] === "no"
                          ? "bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-200"
                          : "hover:bg-red-50 dark:hover:bg-red-800"
                      }`}
                      onClick={() => handleFeedback(idx, "no")}
                      aria-label="Mark as not helpful"
                    >
                      No
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Contact Us Card */}
        <div className="bg-gradient-to-r from-purple-100 to-blue-100 dark:from-purple-900 dark:to-blue-900 rounded-2xl p-6 flex flex-col items-center gap-3 shadow-lg">
          <EnvelopeIcon className="w-8 h-8 text-purple-500" />
          <h3 className="text-lg font-bold text-purple-700 dark:text-purple-200">
            Still have questions?
          </h3>
          <p className="text-gray-600 dark:text-gray-400 text-center">
            Our support team is here to help you 24/7. Reach out and we'll get back to you as soon as possible.
          </p>
          <Link
            to="/support"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-purple-500 to-blue-500 text-white font-semibold shadow hover:from-purple-600 hover:to-blue-600 transition"
          >
            <ChatBubbleLeftRightIcon className="w-5 h-5" />
            Contact Support
          </Link>
        </div>

        {/* Footer */}
        <div className="pt-6 border-t border-gray-200 dark:border-gray-700 text-center text-sm text-gray-500 dark:text-gray-400">
          <p>
            Didn’t find your question?{" "}
            <Link to="/support" className="underline hover:text-purple-500">
              Contact Support
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default FAQ;