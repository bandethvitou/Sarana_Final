import { useState, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import NotificationBell from '../components/layout/NotificationBell';
import ProfileDropdown from '../components/layout/ProfileDropdown';

export default function StudentLayout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [logoImage, setLogoImage] = useState(null);
  const [schoolName] = useState('NIS School ERP');
  const { user } = useAuth();
  const location = useLocation();
  const fileInputRef = useRef(null);

  // ✅ REMOVED Notifications page from sidebar
  const navItems = [
    { label: 'Home', icon: '🏠', path: '/student' },
    { label: 'Dashboard', icon: '📊', path: '/student/dashboard' },
    { label: 'My Scores', icon: '📊', path: '/student/scores' },
    { label: 'My Attendance', icon: '✅', path: '/student/attendance' },
    { label: 'Homework', icon: '📚', path: '/student/homework' },
    { label: 'Calendar', icon: '📅', path: '/student/calendar' },
    { label: 'Gallery', icon: '📸', path: '/student/gallery' },
    { label: 'Reports', icon: '📄', path: '/student/reports' },
    { label: 'Settings', icon: '⚙️', path: '/student/settings' },
  ];

  const isActive = (path) => location.pathname === path;

  const notifications = [
    { id: 1, type: 'info', message: 'New homework assigned: Math Fractions', time: '5 min ago' },
    { id: 2, type: 'success', message: 'Homework submitted successfully', time: '1 hour ago' },
    { id: 3, type: 'warning', message: 'Upcoming exam: Math Final on June 28', time: '2 hours ago' },
  ];

  return (
    <div className="flex h-screen bg-gray-100 font-sans text-gray-800 overflow-hidden">
      
      {/* Sidebar */}
      <aside className={`fixed inset-y-0 left-0 z-50 w-64 bg-blue-900 text-white transition-transform duration-300 ease-in-out ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0 lg:static lg:inset-auto lg:flex-shrink-0`}>
        <div className="flex items-center gap-3 px-6 py-5 border-b border-white/20">
          <span className="text-2xl">🏫</span>
          <span className="text-lg font-bold tracking-wide">{schoolName}</span>
        </div>
        <nav className="mt-6 space-y-1 overflow-y-auto" style={{ maxHeight: 'calc(100vh - 180px)' }}>
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center px-6 py-3 text-sm font-medium transition-colors border-l-4 ${
                isActive(item.path)
                  ? 'bg-white/10 border-orange-500 text-white'
                  : 'border-transparent text-blue-100 hover:bg-white/10 hover:text-white'
              }`}
              onClick={() => setSidebarOpen(false)}
            >
              <span className="mr-3 text-lg">{item.icon}</span>
              <span>{item.label}</span>
            </Link>
          ))}
        </nav>
        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-white/20 bg-blue-900">
          <div className="text-sm text-blue-200 mb-2">🧑‍🎓 {user?.name || 'Student'}</div>
        </div>
      </aside>

      {sidebarOpen && (
        <div className="fixed inset-0 bg-black/50 z-40 lg:hidden" onClick={() => setSidebarOpen(false)}></div>
      )}

      {/* Main content */}
      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden">
        
        <header className="bg-white shadow-sm sticky top-0 z-30 flex-shrink-0">
          <div className="flex items-center justify-between px-6 py-3">
            <div className="flex items-center gap-4">
              <button className="lg:hidden text-2xl text-blue-900" onClick={() => setSidebarOpen(!sidebarOpen)}>☰</button>

              <div className="relative cursor-pointer group" onClick={() => fileInputRef.current.click()}>
                <div className="w-10 h-10 rounded-full bg-blue-900 flex items-center justify-center text-white text-xl font-bold overflow-hidden border-2 border-orange-500 transition-transform group-hover:scale-105">
                  {logoImage ? <img src={logoImage} alt="Logo" className="w-full h-full object-cover" /> : <span>🏫</span>}
                </div>
                <input ref={fileInputRef} type="file" accept="image/*" className="hidden" onChange={(e) => {
                  const file = e.target.files[0];
                  if (file) {
                    const reader = new FileReader();
                    reader.onload = (event) => setLogoImage(event.target.result);
                    reader.readAsDataURL(file);
                  }
                }} />
              </div>

              <span className="text-xl font-semibold text-blue-900">{schoolName}</span>
            </div>

            <div className="flex items-center gap-6">
              <NotificationBell count={notifications.length} notifications={notifications} />
              <ProfileDropdown user={user} role="student" />
            </div>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-6 bg-gray-100">
          <div className="max-w-7xl mx-auto">
            {children}
          </div>
        </main>

      </div>
    </div>
  );
}