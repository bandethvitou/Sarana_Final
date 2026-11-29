// src/pages/manager/ManagerDashboard.jsx
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useApi } from '../../hooks/useApi';
import { api } from '../../services';
import toast from 'react-hot-toast';

export default function ManagerDashboard() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [currentDate, setCurrentDate] = useState('');

  // Determine the Manager Type (Fallback to 'Education' if not set)
  const managerType = user?.role?.includes('Rule') ? 'Rule & Law' 
                    : user?.role?.includes('Action') ? 'Action' 
                    : 'Education';

  const { data: stats, loading: statsLoading } = useApi(
    () => api.get('/manager/dashboard/stats'),
    { onError: () => console.log('Stats API not ready') }
  );

  const { data: liveEnrollments } = useApi(
    () => api.get('/manager/enrollments'),
    { onError: () => console.log('Enrollments API not ready') }
  );

  useEffect(() => {
    const now = new Date();
    setCurrentDate(now.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }));
  }, []);

  // --- DYNAMIC KPIs BASED ON MANAGER TYPE ---
  const getKPIs = () => {
    if (managerType === 'Rule & Law') {
      return [
        { label: 'Discipline Cases', value: '3', change: 'Active', icon: '⚖️', color: 'border-blue-900' },
        { label: 'Staff Attendance', value: '96%', change: 'This week', icon: '✅', color: 'border-green-500' },
        { label: 'Late Arrivals', value: '12', change: 'Today', icon: '🕒', color: 'border-orange-500' },
        { label: 'Rule Violations', value: '1', change: 'Needs review', icon: '⚠️', color: 'border-red-500' },
      ];
    }
    if (managerType === 'Action') {
      return [
        { label: 'Staff Requests', value: '5', change: 'Pending', icon: '🔧', color: 'border-orange-500' },
        { label: 'Open Proposals', value: '2', change: 'Review', icon: '📊', color: 'border-blue-900' },
        { label: 'Hiring Requests', value: '1', change: 'Urgent', icon: '👥', color: 'border-yellow-500' },
        { label: 'Budget Used', value: '45%', change: 'This month', icon: '💰', color: 'border-green-500' },
      ];
    }
    // Default: Education
    return [
      { label: 'Students in Dept', value: '1,250', change: '↑ 35 new', icon: '🎓', color: 'border-blue-900' },
      { label: 'At-Risk Students', value: '12', change: 'Needs attention', icon: '⚠️', color: 'border-red-500' },
      { label: 'Pending Fees', value: '$3,200', change: 'Overdue', icon: '💰', color: 'border-yellow-500' },
      { label: 'Avg Class Score', value: '82%', change: '↑ 2%', icon: '📈', color: 'border-green-500' },
    ];
  };

  const recentEnrollments = liveEnrollments || [
    { studentName: 'Sok Heng', level: 'Kids', class: 'Grade 5A', teacher: 'Mr. John', enrolled: '2026-06-20', feeStatus: 'paid' },
    { studentName: 'Mey Lin', level: 'Junior', class: 'Grade 8B', teacher: 'Ms. Anna', enrolled: '2026-06-19', feeStatus: 'pending' },
  ];

  const getFeeBadge = (fee) => fee === 'paid' ? <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full">✅ Paid</span> : <span className="text-xs bg-yellow-100 text-yellow-700 px-2 py-0.5 rounded-full">⏳ Pending</span>;

  return (
    <div>
      {/* Header */}
      <div className="flex flex-wrap justify-between items-start mb-6">
        <div>
          <h1 className="text-2xl font-bold text-blue-900">👔 {managerType} Manager</h1>
          <p className="text-sm text-gray-500 mt-1">Welcome back, {user?.name} • {currentDate}</p>
        </div>
        <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
          {statsLoading ? 'SYNCING...' : 'LIVE DATA'}
        </span>
      </div>

      {/* Dynamic KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
        {getKPIs().map((kpi, idx) => (
          <div key={idx} className={`bg-white rounded-xl p-5 shadow-sm border-t-4 ${kpi.color} hover:shadow-md transition-shadow`}>
            <div className="flex items-center justify-between">
              <span className="text-2xl">{kpi.icon}</span>
              <span className="text-xs text-gray-500 bg-gray-50 px-2 py-1 rounded-full">{kpi.change}</span>
            </div>
            <div className="mt-2">
              <div className="text-2xl font-bold text-blue-900">{kpi.value}</div>
              <div className="text-sm text-gray-500">{kpi.label}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="flex flex-wrap gap-3 mb-8">
        <button onClick={() => navigate('/manager/team')} className="px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors shadow-sm">👥 View Team</button>
        <button onClick={() => navigate('/manager/staff-reports')} className="px-4 py-2 border border-gray-300 text-blue-900 rounded-lg hover:bg-gray-50 transition-colors">📌 Review Reports</button>
        <button onClick={() => navigate('/manager/leaves')} className="px-4 py-2 border border-gray-300 text-blue-900 rounded-lg hover:bg-gray-50 transition-colors">📝 Review Leaves</button>
      </div>

      {/* Enrollments Table (Only show for Education Manager) */}
      {managerType === 'Education' && (
        <div className="bg-white rounded-xl shadow-sm p-5 mb-8">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-semibold text-blue-900">🎓 Recent Enrollments in My Department</h2>
            <span className="text-sm text-gray-500">{recentEnrollments.length} records</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 border-b">
                <tr>
                  <th className="px-3 py-2 text-left">Student</th>
                  <th className="px-3 py-2 text-left">Level</th>
                  <th className="px-3 py-2 text-left">Class</th>
                  <th className="px-3 py-2 text-left">Teacher</th>
                  <th className="px-3 py-2 text-left">Enrolled</th>
                  <th className="px-3 py-2 text-left">Fee</th>
                </tr>
              </thead>
              <tbody>
                {recentEnrollments.map((s, idx) => (
                  <tr key={idx} className="border-b hover:bg-gray-50">
                    <td className="px-3 py-2 font-medium">{s.studentName}</td>
                    <td className="px-3 py-2">{s.level}</td>
                    <td className="px-3 py-2">{s.class}</td>
                    <td className="px-3 py-2">{s.teacher}</td>
                    <td className="px-3 py-2">{s.enrolled}</td>
                    <td className="px-3 py-2">{getFeeBadge(s.feeStatus)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}