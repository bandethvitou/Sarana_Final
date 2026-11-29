import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';

export default function Settings() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [tab, setTab] = useState('general');
  
  // --- STATE FOR SETTINGS ---
  const [schoolName, setSchoolName] = useState('NIS School ERP');
  const [academicYear, setAcademicYear] = useState('2025-2026');
  const [semester, setSemester] = useState('Semester 1');
  const [currency, setCurrency] = useState('USD');
  const [timezone, setTimezone] = useState('Asia/Phnom_Penh');
  
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [eventNotifications, setEventNotifications] = useState(true);

  // Load saved settings on mount
  useEffect(() => {
    const saved = localStorage.getItem('school_settings');
    if (saved) {
      const parsed = JSON.parse(saved);
      if (parsed.schoolName) setSchoolName(parsed.schoolName);
      if (parsed.academicYear) setAcademicYear(parsed.academicYear);
      if (parsed.semester) setSemester(parsed.semester);
      if (parsed.currency) setCurrency(parsed.currency);
      if (parsed.timezone) setTimezone(parsed.timezone);
      if (parsed.emailNotifications !== undefined) setEmailNotifications(parsed.emailNotifications);
      if (parsed.eventNotifications !== undefined) setEventNotifications(parsed.eventNotifications);
    }
  }, []);

  // Save function
  const handleSave = () => {
    const settings = {
      schoolName, academicYear, semester, currency, timezone, emailNotifications, eventNotifications
    };
    localStorage.setItem('school_settings', JSON.stringify(settings));
    toast.success('✅ Settings saved successfully!');
  };

  const handleExportData = () => {
    toast.success('📦 Exporting system backup...');
  };

  return (
    <div>
      {/* ✅ NEW: Header with Back Button */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-blue-900">⚙️ Settings</h1>
        <button 
          onClick={() => navigate(-1)} 
          className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 text-gray-700 font-medium transition-colors"
        >
          ← Back
        </button>
      </div>
      
      {/* Tabs */}
      <div className="flex border-b mb-6 overflow-x-auto">
        {['general', 'notifications', 'security', 'roles', 'audit', 'data'].map(t => (
          <button 
            key={t} 
            className={`px-4 py-2 font-medium capitalize whitespace-nowrap transition-colors ${tab === t ? 'text-blue-900 border-b-2 border-orange-500' : 'text-gray-500 hover:text-blue-900'}`} 
            onClick={() => setTab(t)}
          >
            {t === 'audit' ? 'Audit Log' : t}
          </button>
        ))}
      </div>

      <div className="bg-white rounded-xl shadow-sm p-6 max-w-3xl">
        
        {/* --- GENERAL TAB --- */}
        {tab === 'general' && (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">School Name</label>
              <input className="border rounded-lg px-4 py-2 w-full mt-1 focus:ring-2 focus:ring-blue-900 outline-none" value={schoolName} onChange={e => setSchoolName(e.target.value)} />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Logo</label>
              <input type="file" className="block text-sm mt-1 text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Academic Year</label>
                <input className="border rounded-lg px-4 py-2 w-full mt-1 focus:ring-2 focus:ring-blue-900 outline-none" value={academicYear} onChange={e => setAcademicYear(e.target.value)} />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Current Semester</label>
                <select className="border rounded-lg px-4 py-2 w-full mt-1 focus:ring-2 focus:ring-blue-900 outline-none" value={semester} onChange={e => setSemester(e.target.value)}>
                  <option>Semester 1</option>
                  <option>Semester 2</option>
                </select>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Currency</label>
                <select className="border rounded-lg px-4 py-2 w-full mt-1 focus:ring-2 focus:ring-blue-900 outline-none" value={currency} onChange={e => setCurrency(e.target.value)}>
                  <option value="USD">USD ($)</option>
                  <option value="KHR">KHR (៛)</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Timezone</label>
                <select className="border rounded-lg px-4 py-2 w-full mt-1 focus:ring-2 focus:ring-blue-900 outline-none" value={timezone} onChange={e => setTimezone(e.target.value)}>
                  <option value="Asia/Phnom_Penh">Asia/Phnom_Penh</option>
                  <option value="Asia/Bangkok">Asia/Bangkok</option>
                  <option value="UTC">UTC</option>
                </select>
              </div>
            </div>
            <button onClick={handleSave} className="px-6 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 font-medium mt-4">
              💾 Save Changes
            </button>
          </div>
        )}

        {/* --- NOTIFICATIONS TAB --- */}
        {tab === 'notifications' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <span className="font-medium text-gray-800">Email Notifications</span>
                <p className="text-sm text-gray-500">Receive daily summaries and alerts via email.</p>
              </div>
              <button onClick={() => setEmailNotifications(!emailNotifications)} className={`w-12 h-6 rounded-full p-1 transition-colors ${emailNotifications ? 'bg-blue-900' : 'bg-gray-300'}`}>
                <div className={`w-4 h-4 bg-white rounded-full transform transition-transform ${emailNotifications ? 'translate-x-6' : ''}`}></div>
              </button>
            </div>
            <div className="flex items-center justify-between">
              <div>
                <span className="font-medium text-gray-800">Event Reminders</span>
                <p className="text-sm text-gray-500">Get notified 24 hours before scheduled events.</p>
              </div>
              <button onClick={() => setEventNotifications(!eventNotifications)} className={`w-12 h-6 rounded-full p-1 transition-colors ${eventNotifications ? 'bg-blue-900' : 'bg-gray-300'}`}>
                <div className={`w-4 h-4 bg-white rounded-full transform transition-transform ${eventNotifications ? 'translate-x-6' : ''}`}></div>
              </button>
            </div>
            <button onClick={handleSave} className="px-6 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 font-medium mt-4">
              💾 Save Preferences
            </button>
          </div>
        )}

        {/* --- SECURITY TAB --- */}
        {tab === 'security' && (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">Current Password</label>
              <input type="password" placeholder="••••••••" className="border rounded-lg px-4 py-2 w-full mt-1 outline-none focus:ring-2 focus:ring-blue-900" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">New Password</label>
              <input type="password" placeholder="••••••••" className="border rounded-lg px-4 py-2 w-full mt-1 outline-none focus:ring-2 focus:ring-blue-900" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Confirm New Password</label>
              <input type="password" placeholder="••••••••" className="border rounded-lg px-4 py-2 w-full mt-1 outline-none focus:ring-2 focus:ring-blue-900" />
            </div>
            <button onClick={() => toast.success('🔒 Password updated successfully!')} className="px-6 py-2 bg-blue-900 text-white rounded-lg hover:bg-blue-800 font-medium mt-4">
              Update Password
            </button>
          </div>
        )}

        {/* --- ROLES TAB --- */}
        {tab === 'roles' && (
          <div className="space-y-4">
            <p className="text-sm text-gray-600 mb-4">System default permissions for each login role.</p>
            <div className="border rounded-lg overflow-hidden">
              <table className="w-full text-sm">
                <thead className="bg-gray-50 border-b">
                  <tr><th className="px-4 py-2 text-left">Role</th><th className="px-4 py-2 text-left">Access Level</th></tr>
                </thead>
                <tbody>
                  <tr className="border-b"><td className="px-4 py-2 font-medium">Director</td><td className="px-4 py-2 text-green-600">Full Management</td></tr>
                  <tr className="border-b"><td className="px-4 py-2 font-medium">Top Manager</td><td className="px-4 py-2">Assigned Management</td></tr>
                  <tr className="border-b"><td className="px-4 py-2 font-medium">Manager</td><td className="px-4 py-2">B.U. / Team Management</td></tr>
                  <tr className="border-b"><td className="px-4 py-2 font-medium">Teacher</td><td className="px-4 py-2">Academic Functions</td></tr>
                  <tr><td className="px-4 py-2 font-medium">Parent/Student</td><td className="px-4 py-2">Own Information Only</td></tr>
                </tbody>
              </table>
            </div>
            <button onClick={() => navigate(user?.role === 'director' ? '/director/roles' : '/')} className="px-6 py-2 bg-blue-900 text-white rounded-lg hover:bg-blue-800 font-medium mt-4">
              Manage Detailed Roles →
            </button>
          </div>
        )}

        {/* --- AUDIT LOG TAB --- */}
        {tab === 'audit' && (
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <p className="text-sm text-gray-600">Recent system activity.</p>
              {user?.role === 'director' && (
                <button onClick={() => navigate('/director/logs')} className="text-sm text-orange-500 hover:underline">View Full Audit Log →</button>
              )}
            </div>
            <div className="bg-gray-50 border rounded-lg p-4 text-sm font-mono text-gray-600">
              <p>[10:45 AM] User logged in: {user?.name}</p>
              <p>[10:30 AM] System auto-backup completed successfully</p>
              <p>[09:15 AM] Settings updated by Director</p>
            </div>
          </div>
        )}

        {/* --- DATA TAB --- */}
        {tab === 'data' && (
          <div className="space-y-4">
            <button onClick={handleExportData} className="px-6 py-2 bg-blue-900 text-white rounded-lg block w-full text-left font-medium hover:bg-blue-800">
              📦 Export All Data (Backup)
            </button>
            <button onClick={() => toast.error('Please contact IT Admin for system restore.')} className="px-6 py-2 border border-red-500 text-red-500 rounded-lg block w-full text-left font-medium hover:bg-red-50">
              ⚠️ Request System Restore
            </button>
            <p className="text-sm text-gray-500 mt-2">Restore points are created manually by the system administrator.</p>
          </div>
        )}

      </div>
    </div>
  );
}