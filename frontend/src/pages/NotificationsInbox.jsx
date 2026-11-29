// src/pages/NotificationsInbox.jsx
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

// Mock data showing the two types you requested
const initialMessages = [
  { 
    id: 1, 
    type: 'internal', 
    category: 'Staff to Staff',
    title: 'New Hiring Request', 
    message: 'Top Manager submitted a request to hire a new Math Teacher. Please review the details.', 
    time: '5 min ago', 
    read: false,
    actionLink: '/director/users'
  },
  { 
    id: 2, 
    type: 'external', 
    category: 'Parent to Child',
    title: 'Fee Payment Confirmed', 
    message: 'The payment for Sok Heng (Grade 10A) has been confirmed by the Finance Office. Receipt is available.', 
    time: '1 hour ago', 
    read: false,
    actionLink: '/parent/fees'
  },
  { 
    id: 3, 
    type: 'external', 
    category: 'Child to Parent',
    title: 'Homework Submitted', 
    message: 'Mey Lin has successfully submitted her English essay. You can view it in the portal.', 
    time: '2 hours ago', 
    read: true,
    actionLink: '/parent/homework'
  },
  { 
    id: 4, 
    type: 'internal', 
    category: 'System Alert',
    title: 'Low Attendance Warning', 
    message: 'Grade 7B attendance dropped to 78% today. Please check the staff reports.', 
    time: '3 hours ago', 
    read: true,
    actionLink: '/director/reports'
  },
];

export default function NotificationsInbox() {
  const navigate = useNavigate();
  const [messages, setMessages] = useState(initialMessages);
  const [selectedMsg, setSelectedMsg] = useState(initialMessages[0]);

  const markAsRead = (id) => {
    setMessages(messages.map(m => m.id === id ? { ...m, read: true } : m));
  };

  const handleSelect = (msg) => {
    setSelectedMsg(msg);
    markAsRead(msg.id);
  };

  return (
    <div className="h-[calc(100vh-140px)] flex flex-col">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-blue-900">🔔 Notification Center</h1>
        <button onClick={() => navigate(-1)} className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
          ← Back
        </button>
      </div>

      <div className="flex-1 flex bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        
        {/* Left Side: Message List */}
        <div className="w-1/3 border-r border-gray-200 flex flex-col">
          <div className="p-4 bg-gray-50 border-b font-semibold text-gray-700">All Messages</div>
          <div className="flex-1 overflow-y-auto">
            {messages.map(msg => (
              <div 
                key={msg.id} 
                onClick={() => handleSelect(msg)}
                className={`p-4 border-b cursor-pointer transition-colors ${selectedMsg.id === msg.id ? 'bg-blue-50 border-l-4 border-l-blue-900' : 'hover:bg-gray-50'} ${!msg.read ? 'bg-blue-50/30' : ''}`}
              >
                <div className="flex justify-between items-start mb-1">
                  <span className={`text-sm font-semibold ${!msg.read ? 'text-blue-900' : 'text-gray-700'}`}>{msg.title}</span>
                  <span className="text-xs text-gray-400 whitespace-nowrap ml-2">{msg.time}</span>
                </div>
                <p className="text-xs text-gray-500 truncate">{msg.message}</p>
                <div className="mt-2">
                  <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full ${
                    msg.type === 'internal' ? 'bg-purple-100 text-purple-700' : 'bg-green-100 text-green-700'
                  }`}>
                    {msg.category}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Side: Detailed View */}
        <div className="w-2/3 flex flex-col">
          {selectedMsg ? (
            <div className="p-8 flex-1 flex flex-col">
              <div className="flex items-center gap-3 mb-4">
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                  selectedMsg.type === 'internal' ? 'bg-purple-100 text-purple-700' : 'bg-green-100 text-green-700'
                }`}>
                  {selectedMsg.category}
                </span>
                <span className="text-sm text-gray-400">{selectedMsg.time}</span>
              </div>
              
              <h2 className="text-2xl font-bold text-gray-800 mb-4">{selectedMsg.title}</h2>
              
              <div className="text-gray-600 leading-relaxed bg-gray-50 p-6 rounded-xl border border-gray-100 flex-1">
                {selectedMsg.message}
              </div>

              <div className="mt-6 pt-6 border-t border-gray-200 flex gap-3">
                <button 
                  onClick={() => navigate(selectedMsg.actionLink)}
                  className="px-6 py-2 bg-blue-900 text-white rounded-lg hover:bg-blue-800 font-medium"
                >
                  Go to Action Page →
                </button>
                <button 
                  onClick={() => {
                    setMessages(messages.filter(m => m.id !== selectedMsg.id));
                    setSelectedMsg(messages.find(m => m.id !== selectedMsg.id) || null);
                  }} 
                  className="px-4 py-2 border border-red-200 text-red-500 rounded-lg hover:bg-red-50"
                >
                  Delete Message
                </button>
              </div>
            </div>
          ) : (
            <div className="flex-1 flex items-center justify-center text-gray-400">
              Select a message to view details
            </div>
          )}
        </div>
      </div>
    </div>
  );
}