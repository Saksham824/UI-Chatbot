// Privacy.jsx
import React from "react";
import { Link } from "react-router-dom";
import favicon from "../assets/logo.png";

// Make sure you installed: npm install @heroicons/react
import {
  ShieldCheckIcon,
  UserIcon,
  LockClosedIcon,
  ArrowLeftIcon,
  QuestionMarkCircleIcon,
  EnvelopeIcon,
  GlobeAltIcon,
  ClockIcon,
  ExclamationTriangleIcon,
  DocumentMagnifyingGlassIcon,
  UsersIcon,
} from "@heroicons/react/24/outline";

const faqs = [
  {
    question: "Is my data shared with third parties?",
    answer:
      "No. We never sell or share your data with third parties. Your privacy is our top priority.",
  },
  {
    question: "How can I delete my account?",
    answer:
      "You can request account deletion anytime by contacting our support team or using the account settings page.",
  },
  {
    question: "What data do you collect?",
    answer:
      "We only collect data necessary for authentication and improving your experience. See above for details.",
  },
];

const Privacy = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-[#f3f0ff] via-[#e9e6f7] to-[#e0e7ff] dark:from-[#181824] dark:via-[#1E1E2F] dark:to-[#23233a] transition-colors duration-500 px-2 sm:px-4 py-6 sm:py-10">
      <div className="w-full max-w-4xl bg-white/95 dark:bg-[#23233a]/95 backdrop-blur-xl rounded-3xl shadow-2xl border border-gray-200 dark:border-[#80609f]/30 p-4 sm:p-8 md:p-12 space-y-8 transition-all duration-300">
        {/* Back to Home */}
        <div className="flex justify-start">
          <Link
            to="/login"
            className="inline-flex items-center gap-2 text-sm font-medium text-purple-600 hover:text-purple-800 dark:text-purple-400 dark:hover:text-purple-300 transition-colors"
            aria-label="Back to Home"
          >
            <ArrowLeftIcon className="w-5 h-5" />
            Login
          </Link>
        </div>

        {/* Header */}
        <div className="flex flex-col items-center text-center space-y-4">
          <div className="flex items-center space-x-3">
            <div className="border-4 hidden sm:block border-[#b16dfa] rounded-2xl p-3 bg-gradient-to-r from-[#A456F7] to-[#5b94f7] shadow-md">
              <img
                src={favicon}
                alt="UI ChatBot Logo"
                className="w-12 h-12 rounded-lg"
              />
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold bg-gradient-to-r from-purple-500 to-blue-500 bg-clip-text text-transparent drop-shadow">
              Privacy Policy
            </h1>
          </div>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl">
            At <span className="font-semibold text-purple-500">UI ChatBot</span>, your privacy and data security are our top priorities.
            <br />
            This page explains how we collect, use, and protect your information.
          </p>
          <span className="text-xs text-gray-400 dark:text-gray-500 mt-1">
            Last Updated: June 2024
          </span>
        </div>

        {/* Policy Sections */}
        <div className="space-y-8 text-gray-700 dark:text-gray-300 leading-relaxed">
          <section className="flex flex-col sm:flex-row gap-4 items-start">
            <UserIcon className="w-8 h-8 text-purple-400 flex-shrink-0" />
            <div>
              <h2 className="text-xl font-semibold bg-gradient-to-r from-purple-500 to-blue-500 bg-clip-text text-transparent">
                1. Information We Collect
              </h2>
              <p className="mt-2">
                We may collect personal information such as your name, email
                address, and usage data to improve our services and provide a
                better user experience.
              </p>
            </div>
          </section>

          <section className="flex flex-col sm:flex-row gap-4 items-start">
            <ShieldCheckIcon className="w-8 h-8 text-blue-400 flex-shrink-0" />
            <div>
              <h2 className="text-xl font-semibold bg-gradient-to-r from-purple-500 to-blue-500 bg-clip-text text-transparent">
                2. How We Use Your Information
              </h2>
              <p className="mt-2">
                Your information is used only for authentication, improving
                chatbot responses, and ensuring platform security. We never sell
                your data to third parties.
              </p>
            </div>
          </section>

          <section className="flex flex-col sm:flex-row gap-4 items-start">
            <LockClosedIcon className="w-8 h-8 text-indigo-400 flex-shrink-0" />
            <div>
              <h2 className="text-xl font-semibold bg-gradient-to-r from-purple-500 to-blue-500 bg-clip-text text-transparent">
                3. Data Protection
              </h2>
              <p className="mt-2">
                All sensitive data is encrypted and stored securely. We follow
                industry best practices to ensure your information remains safe.
              </p>
            </div>
          </section>

          <section className="flex flex-col sm:flex-row gap-4 items-start">
            <ShieldCheckIcon className="w-8 h-8 text-green-400 flex-shrink-0" />
            <div>
              <h2 className="text-xl font-semibold bg-gradient-to-r from-purple-500 to-blue-500 bg-clip-text text-transparent">
                4. Your Rights
              </h2>
              <p className="mt-2">
                You have the right to access, update, or delete your personal
                data at any time. You can also opt out of communications or
                request data removal.
              </p>
            </div>
          </section>

          {/* NEW: Cookies & Tracking */}
          <section className="flex flex-col sm:flex-row gap-4 items-start">
            <GlobeAltIcon className="w-8 h-8 text-yellow-400 flex-shrink-0" />
            <div>
              <h2 className="text-xl font-semibold bg-gradient-to-r from-yellow-500 to-blue-500 bg-clip-text text-transparent">
                5. Cookies & Tracking Technologies
              </h2>
              <p className="mt-2">
                We use cookies and similar tracking technologies to enhance your experience, analyze usage, and improve our services. You can control cookies through your browser settings.
              </p>
            </div>
          </section>

          {/* NEW: Data Retention */}
          <section className="flex flex-col sm:flex-row gap-4 items-start">
            <ClockIcon className="w-8 h-8 text-pink-400 flex-shrink-0" />
            <div>
              <h2 className="text-xl font-semibold bg-gradient-to-r from-pink-500 to-blue-500 bg-clip-text text-transparent">
                6. Data Retention
              </h2>
              <p className="mt-2">
                We retain your personal data only as long as necessary to fulfill the purposes outlined in this policy, unless a longer retention period is required or permitted by law.
              </p>
            </div>
          </section>

          {/* NEW: Children's Privacy */}
          <section className="flex flex-col sm:flex-row gap-4 items-start">
            <UsersIcon className="w-8 h-8 text-orange-400 flex-shrink-0" />
            <div>
              <h2 className="text-xl font-semibold bg-gradient-to-r from-orange-500 to-blue-500 bg-clip-text text-transparent">
                7. Children’s Privacy
              </h2>
              <p className="mt-2">
                Our services are not directed to children under 13. We do not knowingly collect personal information from children. If you believe a child has provided us with personal data, please contact us immediately.
              </p>
            </div>
          </section>

          {/* NEW: Links to Other Sites */}
          <section className="flex flex-col sm:flex-row gap-4 items-start">
            <DocumentMagnifyingGlassIcon className="w-8 h-8 text-teal-400 flex-shrink-0" />
            <div>
              <h2 className="text-xl font-semibold bg-gradient-to-r from-teal-500 to-blue-500 bg-clip-text text-transparent">
                8. Links to Other Sites
              </h2>
              <p className="mt-2">
                Our platform may contain links to external websites. We are not responsible for the privacy practices or content of those sites. Please review their privacy policies before providing any information.
              </p>
            </div>
          </section>

          {/* NEW: Changes to This Policy */}
          <section className="flex flex-col sm:flex-row gap-4 items-start">
            <ExclamationTriangleIcon className="w-8 h-8 text-red-400 flex-shrink-0" />
            <div>
              <h2 className="text-xl font-semibold bg-gradient-to-r from-red-500 to-blue-500 bg-clip-text text-transparent">
                9. Changes to This Policy
              </h2>
              <p className="mt-2">
                We may update this Privacy Policy from time to time. We will notify you of any significant changes by posting the new policy on this page and updating the “Last Updated” date above.
              </p>
            </div>
          </section>
        </div>

        {/* FAQ Section */}
        <div className="bg-gradient-to-r from-purple-50 to-blue-50 dark:from-[#1a1830] dark:to-[#23233a] rounded-2xl p-6 sm:p-8 shadow-inner space-y-6">
          <div className="flex items-center gap-2 mb-2">
            <QuestionMarkCircleIcon className="w-6 h-6 text-purple-400" />
            <h3 className="text-lg font-bold text-purple-700 dark:text-purple-300">
              Frequently Asked Questions
            </h3>
          </div>
          <ul className="space-y-4">
            {faqs.map((faq, idx) => (
              <li key={idx}>
                <details className="group">
                  <summary className="cursor-pointer font-semibold text-gray-800 dark:text-gray-200 group-open:text-purple-600 transition-colors">
                    {faq.question}
                  </summary>
                  <p className="mt-2 text-gray-600 dark:text-gray-400">
                    {faq.answer}
                  </p>
                </details>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact & Footer */}
        <div className="pt-6 border-t border-gray-200 dark:border-gray-700 text-center text-sm text-gray-500 dark:text-gray-400 space-y-2">
          <p>
            Have questions? Visit our{" "}
            <Link to="/faq" className="underline hover:text-purple-500">
              FAQ
            </Link>{" "}
            or{" "}
            <Link to="/support" className="underline hover:text-purple-500">
              Contact Support
            </Link>
            .
          </p>
          <div className="flex items-center justify-center gap-2">
            <EnvelopeIcon className="w-4 h-4 text-purple-400" />
            <span>
              Email us:{" "}
              <a
                href="mailto:support@uichatbot.com"
                className="underline hover:text-purple-500"
              >
                sakshams824@gmail.com
              </a>
            </span>
          </div>
          <p className="mt-2">
            © {new Date().getFullYear()} UI ChatBot. All rights reserved.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Privacy;