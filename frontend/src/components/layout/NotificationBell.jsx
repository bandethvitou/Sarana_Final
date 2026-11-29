import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export default function NotificationBell({ count = 0, notifications = [] }) {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();
  const dropdownRef = useRef(null);

  // ✅ CLICK OUTSIDE TO CLOSE
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleViewAll = () => {
    setIsOpen(false);
    navigate('/notifications');
  };

  return (
    <div className="relative" ref={dropdownRef}>
      <div 
        className="relative cursor-pointer p-1" 
        onClick={() => setIsOpen(!isOpen)}
      >
        <span className="text-2xl text-blue-900">🔔</span>
        {count > 0 && (
          <span className="absolute top-0 right-0 bg-orange-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center border-2 border-white">
            {count > 99 ? '99+' : count}
          </span>
        )}
      </div>

      {isOpen && (
        <div className="absolute right-0 mt-3 w-80 bg-white rounded-xl shadow-2xl border-t-4 border-orange-500 z-[100]">
          <div className="p-4 font-semibold text-blue-900 border-b flex justify-between items-center bg-white rounded-t-xl">
            <span>Notifications</span>
            <button onClick={() => setIsOpen(false)} className="text-gray-400 hover:text-gray-600">✕</button>
          </div>
          
          <div className="max-h-80 overflow-y-auto">
            {notifications.length === 0 ? (
              <div className="p-8 text-center text-gray-400 text-sm">No notifications</div>
            ) : (
              notifications.map((notif) => (
                <div 
                  key={notif.id} 
                  onClick={handleViewAll}
                  className="px-4 py-3 text-sm hover:bg-gray-50 cursor-pointer border-b last:border-0 transition-colors"
                >
                  <span className={`inline-block w-2 h-2 rounded-full mr-2 ${
                    notif.type === 'critical' ? 'bg-red-500' :
                    notif.type === 'warning' ? 'bg-orange-500' : 'bg-blue-500'
                  }`}></span>
                  <span className="text-gray-800 font-medium">{notif.message}</span>
                  <div className="text-xs text-gray-400 mt-1 ml-4">{notif.time}</div>
                </div>
              ))
            )}
          </div>

          <div className="p-3 border-t bg-gray-50 rounded-b-xl text-center">
            <button 
              onClick={handleViewAll}
              className="text-sm text-blue-900 font-semibold hover:underline w-full"
            >
              View All Notifications
            </button>
          </div>
        </div>
      )}
    </div>
  );
}