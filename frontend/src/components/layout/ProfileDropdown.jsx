import { useState, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export default function ProfileDropdown({ user, role = 'parent' }) {
  const [isOpen, setIsOpen] = useState(false);
  const { logout } = useAuth();
  const navigate = useNavigate();
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const initials = user?.name?.split(' ').map(n => n[0]).join('').toUpperCase() || 'U';
  const displayName = user?.name || 'User';

  const handleLogout = () => {
    logout(); // Clears context state and localStorage
    navigate('/login'); // ✅ Routes cleanly back to login
  };

  return (
    <div className="relative" ref={dropdownRef}>
      <div 
        className="flex items-center gap-2 cursor-pointer p-1"
        onClick={() => setIsOpen(!isOpen)}
      >
        <div className="w-9 h-9 rounded-full bg-blue-900 border-2 border-orange-500 flex items-center justify-center text-white font-bold text-sm">
          {initials}
        </div>
        <span className="font-medium text-blue-900 hidden sm:inline">{displayName}</span>
      </div>

      {isOpen && (
        <div className="absolute right-0 mt-3 w-48 bg-white rounded-lg shadow-2xl z-[100] border border-gray-200">
          <div className="px-4 py-2 border-b border-gray-100 bg-gray-50 rounded-t-lg">
            <p className="text-sm font-medium text-gray-800">{displayName}</p>
            <p className="text-xs text-gray-500 capitalize">{role}</p>
          </div>
          
          <Link to="/profile" className="block px-4 py-2 hover:bg-gray-100 text-sm text-gray-700" onClick={() => setIsOpen(false)}>👤 My Profile</Link>
          <Link to="/settings" className="block px-4 py-2 hover:bg-gray-100 text-sm text-gray-700" onClick={() => setIsOpen(false)}>⚙️ Settings</Link>
          
          <hr className="my-1" />
          
          <button 
            onClick={handleLogout}
            className="w-full text-left px-4 py-2 hover:bg-gray-100 text-sm text-red-500 font-medium"
          >
            🚪 Logout
          </button>
        </div>
      )}
    </div>
  );
}