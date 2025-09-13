import React, { useEffect } from "react";
import { assets } from "../assets/assets";
import moment from "moment";
import Markdown from 'react-markdown';
import Prism from 'prismjs';

const Message = ({ message }) => {
  useEffect(() => {
    Prism.highlightAll();
  }, [message.content]);

  // User message bubble
  if (message.role === "user") {
    return (
      <div className="flex items-end justify-end gap-2 mb-3">
        <div className="flex flex-col items-end max-w-[80vw] sm:max-w-md">
          <div className="bg-gradient-to-br from-purple-500 to-indigo-600 text-white px-5 py-3 rounded-2xl rounded-br-md shadow-lg break-words">
            <p className="text-base font-medium">{message.content}</p>
          </div>
          <span className="text-xs text-gray-400 mt-1 pr-1">{moment(message.timestamp).fromNow()}</span>
        </div>
        <img className="w-9 h-9 rounded-full border-2 border-purple-400 shadow" src={assets.user_icon} alt="User" />
      </div>
    );
  }

  // Bot message bubble
  return (
    <div className="flex items-start gap-2 mb-3 group">
      <img className="w-9 h-9 rounded-full border-2 border-indigo-300 shadow" src={assets.bot_icon || assets.user_icon} alt="Bot" />
      <div className="flex flex-col max-w-[80vw] sm:max-w-lg">
        <div className="bg-white/80 dark:bg-[#23233a]/80 border border-[#80609F]/30 px-5 py-3 rounded-2xl rounded-bl-md shadow-lg transition group-hover:shadow-xl">
          {message.isImage ? (
            <img
              src={message.content}
              alt="Generated"
              className="w-full max-w-xs sm:max-w-md rounded-lg border border-purple-200 shadow-md mt-1"
              style={{ objectFit: "cover" }}
            />
          ) : (
            <div className="prose prose-sm dark:prose-invert max-w-none text-gray-800 dark:text-[#E6CCFF]">
              <Markdown
                components={{
                  code({node, inline, className, children, ...props}) {
                    return !inline ? (
                      <pre className="overflow-x-auto bg-gray-900 text-white rounded-lg p-3 my-2 text-xs">
                        <code className={className} {...props}>
                          {children}
                        </code>
                      </pre>
                    ) : (
                      <code className="bg-gray-200 dark:bg-gray-700 rounded px-1 py-0.5 text-xs" {...props}>
                        {children}
                      </code>
                    );
                  }
                }}
              >
                {message.content}
              </Markdown>
            </div>
          )}
        </div>
        <span className="text-xs text-gray-400 mt-1 pl-1">{moment(message.timestamp).fromNow()}</span>
      </div>
    </div>
  );
};

export default Message;