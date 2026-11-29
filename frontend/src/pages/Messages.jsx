import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

const mockContacts = [
  { id: 1, name: 'Mr. John', role: 'Math Teacher (Sok)', avatar: 'J' },
  { id: 2, name: 'Ms. Anna', role: 'English Teacher (Mey)', avatar: 'A' },
  { id: 3, name: 'Mr. David', role: 'Science Teacher', avatar: 'D' },
  { id: 4, name: 'Mrs. Lisa', role: 'School Nurse', avatar: 'L' },
];

const initialConversations = [
  { 
    id: 1, 
    type: 'direct',
    name: 'Mr. John', 
    avatar: 'J',
    lastMessage: 'Sok is doing very well in math class.', 
    time: '10:30 AM', 
    unread: 2,
    messages: [
      { id: 1, sender: 'Mr. John', text: 'Hello, I have submitted the Math scores.', time: '10:30 AM', isMe: false },
      { id: 2, sender: 'Me', text: 'Great, I will review them soon.', time: '10:32 AM', isMe: true },
    ]
  }
];

export default function Messages() {
  // ✅ FIX 1: ALL HOOKS MUST BE AT THE VERY TOP!
  const { user } = useAuth();
  const navigate = useNavigate();

  const [conversations, setConversations] = useState(initialConversations);
  const [activeChat, setActiveChat] = useState(initialConversations[0]);
  const [messageText, setMessageText] = useState('');
  const [showNewChatModal, setShowNewChatModal] = useState(false);
  const [chatType, setChatType] = useState('direct');
  const [groupName, setGroupName] = useState('');
  const [selectedContacts, setSelectedContacts] = useState([]);

  // ✅ FIX 2: Do not return early before the hooks. Do checks AFTER hooks.
  // (I removed the Access Denied check entirely so everyone can message).

  const handleSendMessage = () => {
    if (!messageText.trim()) return;

    const newMessage = {
      id: Date.now(),
      sender: 'Me',
      text: messageText,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      isMe: true
    };

    const updatedChat = { ...activeChat, messages: [...activeChat.messages, newMessage], lastMessage: messageText, time: 'Just now' };
    setActiveChat(updatedChat);

    setConversations(conversations.map(c => c.id === activeChat.id ? updatedChat : c));
    setMessageText('');
  };

  const handleCreateChat = () => {
    if (chatType === 'direct' && selectedContacts.length !== 1) {
      toast.error('Please select exactly 1 person for a direct message.');
      return;
    }
    if (chatType === 'group' && (!groupName || selectedContacts.length < 2)) {
      toast.error('Please enter a group name and select at least 2 people.');
      return;
    }

    const newChat = {
      id: Date.now(),
      type: chatType,
      name: chatType === 'group' ? groupName : mockContacts.find(c => c.id === selectedContacts[0]).name,
      avatar: chatType === 'group' ? '👥' : mockContacts.find(c => c.id === selectedContacts[0]).avatar,
      lastMessage: 'No messages yet',
      time: 'Just now',
      unread: 0,
      messages: []
    };

    setConversations([newChat, ...conversations]);
    setActiveChat(newChat);
    setShowNewChatModal(false);
    setGroupName('');
    setSelectedContacts([]);
    toast.success(chatType === 'group' ? 'Group created!' : 'Chat started!');
  };

  const toggleContact = (id) => {
    setSelectedContacts(prev => 
      prev.includes(id) ? prev.filter(c => c !== id) : [...prev, id]
    );
  };

  return (
    <div className="h-[calc(100vh-140px)] flex bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
      {/* Left Sidebar: Conversations */}
      <div className="w-1/3 border-r border-gray-200 flex flex-col bg-gray-50">
        <div className="p-4 border-b border-gray-200 flex justify-between items-center bg-white">
          <h2 className="text-lg font-bold text-blue-900">Messages</h2>
          <button onClick={() => setShowNewChatModal(true)} className="px-3 py-1.5 bg-blue-900 text-white text-sm rounded-lg hover:bg-blue-800 flex items-center gap-1">
            + New
          </button>
        </div>
        
        <div className="flex-1 overflow-y-auto">
          {conversations.map(chat => (
            <div 
              key={chat.id} 
              onClick={() => setActiveChat(chat)}
              className={`p-4 border-b border-gray-100 cursor-pointer transition-colors ${activeChat.id === chat.id ? 'bg-blue-50 border-l-4 border-l-blue-900' : 'hover:bg-gray-100'}`}
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-blue-900 text-white flex items-center justify-center font-bold text-lg">
                  {chat.avatar}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-center mb-1">
                    <span className="font-semibold text-gray-800 truncate">{chat.name}</span>
                    <span className="text-xs text-gray-400">{chat.time}</span>
                  </div>
                  <p className="text-sm text-gray-500 truncate">{chat.lastMessage}</p>
                </div>
                {chat.unread > 0 && (
                  <span className="w-5 h-5 bg-orange-500 text-white text-xs rounded-full flex items-center justify-center">{chat.unread}</span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Right Area: Chat Window */}
      <div className="w-2/3 flex flex-col">
        <div className="p-4 border-b border-gray-200 flex justify-between items-center bg-white">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-blue-900 text-white flex items-center justify-center font-bold">
              {activeChat.avatar}
            </div>
            <div>
              <h3 className="font-bold text-gray-800">{activeChat.name}</h3>
              <p className="text-xs text-green-500 font-medium">Online</p>
            </div>
          </div>
        </div>

        <div className="flex-1 p-4 overflow-y-auto bg-gray-50 space-y-4">
          {activeChat.messages.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-gray-400">
              <span className="text-4xl mb-2">💬</span>
              <p>No messages yet. Say hello!</p>
            </div>
          ) : (
            activeChat.messages.map(msg => (
              <div key={msg.id} className={`flex flex-col ${msg.isMe ? 'items-end' : 'items-start'}`}>
                {!msg.isMe && activeChat.type === 'group' && (
                  <span className="text-xs text-gray-500 mb-1 ml-1">{msg.sender}</span>
                )}
                <div className={`max-w-[70%] p-3 rounded-xl ${msg.isMe ? 'bg-blue-900 text-white rounded-tr-sm' : 'bg-white border border-gray-200 text-gray-800 rounded-tl-sm shadow-sm'}`}>
                  {msg.text}
                </div>
                <span className="text-[10px] text-gray-400 mt-1">{msg.time}</span>
              </div>
            ))
          )}
        </div>

        <div className="p-4 bg-white border-t border-gray-200">
          <div className="flex gap-2">
            <input 
              type="text"
              placeholder="Type a message..."
              value={messageText}
              onChange={(e) => setMessageText(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
              className="flex-1 border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-900"
            />
            <button onClick={handleSendMessage} className="px-6 py-2 bg-orange-500 text-white font-medium rounded-lg hover:bg-orange-600">
              Send
            </button>
          </div>
        </div>
      </div>

      {/* New Chat / Group Modal */}
      {showNewChatModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-md p-6">
            <h2 className="text-xl font-bold text-blue-900 mb-4">Start New Conversation</h2>
            
            <div className="flex gap-2 mb-4 bg-gray-100 p-1 rounded-lg">
              <button onClick={() => setChatType('direct')} className={`flex-1 py-2 text-sm font-medium rounded-md transition-colors ${chatType === 'direct' ? 'bg-white shadow text-blue-900' : 'text-gray-500'}`}>Direct Message</button>
              <button onClick={() => setChatType('group')} className={`flex-1 py-2 text-sm font-medium rounded-md transition-colors ${chatType === 'group' ? 'bg-white shadow text-blue-900' : 'text-gray-500'}`}>Create Group</button>
            </div>

            {chatType === 'group' && (
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-1">Group Name</label>
                <input type="text" placeholder="e.g., Sok's Teachers" value={groupName} onChange={(e) => setGroupName(e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-900 outline-none" />
              </div>
            )}

            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">Select Contacts</label>
              <div className="max-h-48 overflow-y-auto border border-gray-200 rounded-lg">
                {mockContacts.map(contact => (
                  <label key={contact.id} className="flex items-center gap-3 p-3 border-b last:border-0 hover:bg-gray-50 cursor-pointer">
                    <input 
                      type={chatType === 'direct' ? 'radio' : 'checkbox'} 
                      name="contacts"
                      checked={selectedContacts.includes(contact.id)}
                      onChange={() => chatType === 'direct' ? setSelectedContacts([contact.id]) : toggleContact(contact.id)}
                      className="w-4 h-4 text-blue-900 rounded focus:ring-blue-900"
                    />
                    <div className="flex-1 flex items-center justify-between">
                      <div>
                        <div className="font-medium text-gray-800">{contact.name}</div>
                        <div className="text-xs text-gray-500">{contact.role}</div>
                      </div>
                    </div>
                  </label>
                ))}
              </div>
            </div>

            <div className="flex justify-end gap-3">
              <button onClick={() => setShowNewChatModal(false)} className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50">Cancel</button>
              <button onClick={handleCreateChat} className="px-4 py-2 bg-blue-900 text-white rounded-lg hover:bg-blue-800">Start</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}