// src/layouts/TopManagerLayout.jsx
import { useState, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import LogoUpload from '../components/layout/LogoUpload';
import NotificationBell from '../components/layout/NotificationBell';

export default function TopManagerLayout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [logoImage, setLogoImage] = useState(null);
  const [schoolName, setSchoolName] = useState('NIS School ERP');
  const [editingName, setEditingName] = useState(false);
  const [tempName, setTempName] = useState(schoolName);
  const nameInputRef = useRef(null);
  const { logout, user } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  // ✅ UPDATED 8-ITEM SIDEBAR
  const navItems = [
    { label: 'Dashboard', icon: '🏠', path: '/top-manager' },
    { label: 'Analytics', icon: '📈', path: '/top-manager/analytics' },
    { label: 'Test & Month', icon: '📝', path: '/top-manager/test-month' },
    { label: 'Managers', icon: '👥', path: '/top-manager/managers' },
    { label: 'Staff Requests', icon: '🔧', path: '/top-manager/staff-requests' },
    { label: 'Reviews & Reports', icon: '📨', path: '/top-manager/reviews' },
    { label: 'Meetings', icon: '📅', path: '/top-manager/meetings' },
    { label: 'Messages', icon: '💬', path: '/messages' },
  ];

  const notifications = [
    { id: 1, type: 'critical', message: 'Fee Defaulter: Sok (Gr.10) – 45 days overdue.', time: '5 min ago' },
    { id: 2, type: 'warning', message: 'Low Attendance: Grade 7B dropped to 78% today.', time: '1 hour ago' },
    { id: 3, type: 'info', message: 'New Hiring Request: Math Teacher position submitted.', time: '2 hours ago' },
  ];

  const canEditSchoolName = user?.role === 'director' || user?.role === 'top-manager';

  const handleLogoUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => setLogoImage(event.target.result);
      reader.readAsDataURL(file);
    }
  };

  const startEditName = () => {
    if (!canEditSchoolName) return;
    setTempName(schoolName);
    setEditingName(true);
    setTimeout(() => nameInputRef.current?.focus(), 0);
  };

  const saveName = () => {
    const trimmed = tempName.trim();
    if (trimmed) setSchoolName(trimmed);
    else setTempName(schoolName);
    setEditingName(false);
  };

  const handleNameKeyDown = (e) => {
    if (e.key === 'Enter') saveName();
    if (e.key === 'Escape') {
      setTempName(schoolName);
      setEditingName(false);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/login/top-manager', { replace: true });
  };

  return (
    <div className="flex h-screen bg-gray-100 font-sans text-gray-800 overflow-hidden">
      {/* Sidebar */}
      <aside className={`fixed inset-y-0 left-0 z-50 w-64 bg-blue-900 text-white transition-transform duration-300 ease-in-out ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0 lg:static lg:inset-auto lg:flex-shrink-0 flex flex-col`}>
        <div className="flex items-center gap-3 px-6 py-5 border-b border-white/20 flex-shrink-0">
          <span className="text-2xl">🏫</span>
          <span className="text-lg font-bold tracking-wide">{schoolName}</span>
        </div>
        
        <nav className="mt-6 space-y-1 overflow-y-auto flex-1">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center px-6 py-3 text-sm font-medium transition-colors border-l-4 ${
                location.pathname === item.path
                  ? 'bg-white/10 border-orange-500 text-white'
                  : 'border-transparent text-blue-100 hover:bg-white/10 hover:text-white'
              }`}
              onClick={() => setSidebarOpen(false)}
            >
              <span className="mr-3 text-lg">{item.icon}</span>
              {item.label}
            </Link>
          ))}
        </nav>
        
        <div className="p-4 border-t border-white/20 flex-shrink-0 bg-blue-900">
          <div className="text-sm text-blue-200 mb-2">👔 Top Manager • {user?.name || 'Manager'}</div>
          <button onClick={handleLogout} className="text-sm text-blue-200 hover:text-white transition-colors">🚪 Logout</button>
        </div>
      </aside>

      {/* Overlay for mobile */}
      {sidebarOpen && <div className="fixed inset-0 bg-black/50 z-40 lg:hidden" onClick={() => setSidebarOpen(false)}></div>}

      {/* Main content */}
      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden">
        <header className="bg-white shadow-sm sticky top-0 z-30 flex-shrink-0">
          <div className="flex items-center justify-between px-6 py-3">
            <div className="flex items-center gap-4">
              <button className="lg:hidden text-2xl text-blue-900" onClick={() => setSidebarOpen(!sidebarOpen)}>☰</button>

              <LogoUpload logo={logoImage} onUpload={handleLogoUpload} />

              <div className="flex items-center gap-2">
                {editingName ? (
                  <input
                    ref={nameInputRef}
                    type="text"
                    value={tempName}
                    onChange={(e) => setTempName(e.target.value)}
                    onBlur={saveName}
                    onKeyDown={handleNameKeyDown}
                    className="text-xl font-semibold text-blue-900 border border-blue-900 rounded px-2 py-1 outline-none w-56"
                    autoFocus
                  />
                ) : (
                  <span
                    className="text-xl font-semibold text-blue-900 cursor-pointer hover:bg-blue-50 px-1 rounded transition-colors"
                    onClick={startEditName}
                  >
                    {schoolName}
                  </span>
                )}
                {canEditSchoolName && (
                  <button className="text-gray-400 hover:text-blue-900 transition-colors" onClick={startEditName} title="Edit school name">
                    ✎
                  </button>
                )}
              </div>
            </div>

            <div className="flex items-center gap-6">
              <NotificationBell count={notifications.length} notifications={notifications} />

              {/* Profile Dropdown */}
              <div className="relative">
                <div 
                  className="flex items-center gap-2 cursor-pointer"
                  onClick={() => setProfileOpen(!profileOpen)}
                >
                  <div className="w-9 h-9 rounded-full bg-blue-900 border-2 border-orange-500 flex items-center justify-center text-white font-bold text-sm">
                    {user?.name?.charAt(0) || 'T'}
                  </div>
                  <span className="font-medium text-blue-900 hidden sm:inline">{user?.name || 'Top Manager'}</span>
                </div>

                {profileOpen && (
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg z-50 border border-gray-200">
                    <div className="px-4 py-2 border-b border-gray-100">
                      <p className="text-sm font-medium text-gray-800">{user?.name || 'Top Manager'}</p>
                      <p className="text-xs text-gray-500 capitalize">{user?.role || 'Top Manager'}</p>
                    </div>
                    
                    <Link 
                      to="/profile" 
                      className="block w-full text-left px-4 py-2 hover:bg-gray-100 text-sm text-gray-700 flex items-center gap-2"
                      onClick={() => setProfileOpen(false)}
                    >
                      <span>👤</span> My Profile
                    </Link>

                    <Link 
                      to="/top-manager/settings" 
                      className="block w-full text-left px-4 py-2 hover:bg-gray-100 text-sm text-gray-700 flex items-center gap-2"
                      onClick={() => setProfileOpen(false)}
                    >
                      <span>⚙️</span> Settings
                    </Link>
                    
                    <hr className="my-1" />
                    <button 
                      onClick={handleLogout}
                      className="w-full text-left px-4 py-2 hover:bg-gray-100 text-sm text-red-500 flex items-center gap-2"
                    >
                      <span>🚪</span> Logout
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </header>

        <main className="flex-1 p-6 overflow-y-auto">{children}</main>
      </div>
    </div>
  );
}