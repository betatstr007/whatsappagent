import React from 'react';
import { Search, MoreVertical, Phone, Video, Send, Paperclip, Smile } from 'lucide-react';

export default function InboxPage() {
  const chats = [
    { id: 1, name: 'Alice Johnson', lastMessage: 'Thanks for the update!', time: '10:30 AM', unread: 2 },
    { id: 2, name: 'Bob Smith', lastMessage: 'Are we still on for tomorrow?', time: '9:15 AM', unread: 0 },
    { id: 3, name: 'Support Team', lastMessage: 'Your ticket has been resolved.', time: 'Yesterday', unread: 0 },
    { id: 4, name: 'Marketing Group', lastMessage: 'Campaign performance report attached.', time: 'Yesterday', unread: 5 },
  ];

  return (
    <div className="flex h-[calc(100vh-4rem)] bg-gray-950 text-gray-100 overflow-hidden border-t border-gray-800">
      {/* Sidebar */}
      <div className="w-1/3 border-r border-gray-800 flex flex-col bg-gray-900/50">
        <div className="p-4 border-b border-gray-800">
          <h2 className="text-xl font-semibold mb-4">Messages</h2>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <input
              type="text"
              placeholder="Search or start new chat"
              className="w-full bg-gray-800 text-gray-100 pl-10 pr-4 py-2 rounded-lg focus:outline-none focus:ring-1 focus:ring-[#25D366] transition-all"
            />
          </div>
        </div>
        <div className="flex-1 overflow-y-auto">
          {chats.map((chat) => (
            <div
              key={chat.id}
              className={`flex items-center p-4 cursor-pointer hover:bg-gray-800 transition-colors border-b border-gray-800/50 ${
                chat.id === 1 ? 'bg-gray-800/80' : ''
              }`}
            >
              <div className="w-12 h-12 rounded-full bg-gray-700 flex-shrink-0 flex items-center justify-center text-lg font-medium text-gray-300">
                {chat.name.charAt(0)}
              </div>
              <div className="ml-4 flex-1 overflow-hidden">
                <div className="flex justify-between items-baseline">
                  <h3 className="font-medium truncate">{chat.name}</h3>
                  <span className="text-xs text-gray-400">{chat.time}</span>
                </div>
                <div className="flex justify-between items-center mt-1">
                  <p className="text-sm text-gray-400 truncate pr-2">{chat.lastMessage}</p>
                  {chat.unread > 0 && (
                    <span className="bg-[#25D366] text-white text-xs font-bold px-2 py-0.5 rounded-full">
                      {chat.unread}
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col bg-gray-950">
        {/* Chat Header */}
        <div className="p-4 border-b border-gray-800 flex justify-between items-center bg-gray-900/50">
          <div className="flex items-center">
            <div className="w-10 h-10 rounded-full bg-gray-700 flex items-center justify-center text-gray-300 font-medium">
              A
            </div>
            <div className="ml-3">
              <h2 className="font-semibold">Alice Johnson</h2>
              <p className="text-xs text-gray-400 flex items-center">
                <span className="w-2 h-2 bg-green-500 rounded-full mr-1"></span>
                Online
              </p>
            </div>
          </div>
          <div className="flex space-x-4 text-gray-400">
            <button className="hover:text-white transition-colors"><Video className="w-5 h-5" /></button>
            <button className="hover:text-white transition-colors"><Phone className="w-5 h-5" /></button>
            <button className="hover:text-white transition-colors"><MoreVertical className="w-5 h-5" /></button>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          <div className="flex justify-center">
            <span className="bg-gray-800 text-gray-400 text-xs px-3 py-1 rounded-full">Today</span>
          </div>
          
          <div className="flex justify-start">
            <div className="bg-gray-800 rounded-2xl rounded-tl-none px-4 py-2 max-w-[70%]">
              <p>Hi there! How is the integration going?</p>
              <span className="text-[10px] text-gray-400 mt-1 block text-right">10:15 AM</span>
            </div>
          </div>
          
          <div className="flex justify-end">
            <div className="bg-[#25D366] text-white rounded-2xl rounded-tr-none px-4 py-2 max-w-[70%]">
              <p>Hello Alice! The integration is smooth. We're testing the webhook events right now.</p>
              <span className="text-[10px] text-green-100 mt-1 block text-right flex justify-end items-center gap-1">
                10:28 AM
                <svg viewBox="0 0 16 11" fill="none" width="16" height="11" className="text-white opacity-80">
                  <path d="M11.0206 1.82845L14.4851 5.29292L11.0206 8.75738" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M1.5 5.29297H14.4853" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </span>
            </div>
          </div>
          
          <div className="flex justify-start">
            <div className="bg-gray-800 rounded-2xl rounded-tl-none px-4 py-2 max-w-[70%]">
              <p>Thanks for the update!</p>
              <span className="text-[10px] text-gray-400 mt-1 block text-right">10:30 AM</span>
            </div>
          </div>
        </div>

        {/* Input Area */}
        <div className="p-4 bg-gray-900/50 border-t border-gray-800">
          <div className="flex items-center gap-2 bg-gray-800 rounded-xl p-2">
            <button className="p-2 text-gray-400 hover:text-gray-200 transition-colors">
              <Smile className="w-5 h-5" />
            </button>
            <button className="p-2 text-gray-400 hover:text-gray-200 transition-colors">
              <Paperclip className="w-5 h-5" />
            </button>
            <input
              type="text"
              placeholder="Type a message"
              className="flex-1 bg-transparent text-gray-100 placeholder-gray-500 focus:outline-none px-2"
            />
            <button className="p-2 bg-[#25D366] text-white rounded-lg hover:bg-green-600 transition-colors flex items-center justify-center">
              <Send className="w-4 h-4 ml-1" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
