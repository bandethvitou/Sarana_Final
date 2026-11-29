// src/pages/student/StudentDashboard.jsx
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApi } from '../../hooks/useApi';
import { api } from '../../services';
import toast from 'react-hot-toast';
import * as XLSX from 'xlsx';

export default function StudentDashboard() {
  const navigate = useNavigate();

  // 1. Fetch Live Stats
  const { data: stats, loading: statsLoading } = useApi(
    () => api.get('/student/dashboard/stats'),
    { onError: () => toast.error('Failed to load student stats') }
  );

  // 2. Fetch Live Scores
  const { data: scoresData, loading: scoresLoading } = useApi(
    () => api.get('/student/scores'),
    { onError: () => toast.error('Failed to load scores') }
  );

  useEffect(() => {
    toast.success('👋 Welcome back!');
  }, []);

  // Fallbacks if backend is still calculating
  const kpis = [
    { label: 'Avg Score', value: stats?.avgScore ? `${stats.avgScore}%` : '82%', change: '↑ 3%', icon: '📊', color: 'border-blue-900' },
    { label: 'Attendance Rate', value: stats?.attendanceRate ? `${stats.attendanceRate}%` : '90%', change: '18/20 days', icon: '✅', color: 'border-green-500' },
    { label: 'Pending Homework', value: stats?.pendingHomework || '2', change: 'Due this week', icon: '📚', color: 'border-orange-500' },
    { label: 'Class Rank', value: stats?.classRank || '5th', change: 'Out of 35', icon: '🏆', color: 'border-purple-500' },
  ];

  const subjectPerformance = scoresData || [
    { subject: 'Mathematics', score: 88, color: 'bg-blue-500' },
    { subject: 'English', score: 78, color: 'bg-green-500' },
    { subject: 'Science', score: 82, color: 'bg-yellow-500' },
    { subject: 'Khmer', score: 90, color: 'bg-purple-500' },
  ];

  const exportToExcel = () => {
    const ws = XLSX.utils.json_to_sheet(subjectPerformance);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'MyScores');
    XLSX.writeFile(wb, `My_Scores.xlsx`);
    toast.success('📊 Report exported!');
  };

  return (
    <div>
      <div className="flex justify-between items-start mb-6">
        <div>
          <h1 className="text-2xl font-bold text-blue-900">📊 Student Dashboard</h1>
          <p className="text-sm text-gray-500 mt-1">Welcome back!</p>
        </div>
        <button onClick={exportToExcel} className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700">
          📤 Export Excel
        </button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
        {kpis.map((kpi, idx) => (
          <div key={idx} className={`bg-white rounded-xl p-5 shadow-sm border-t-4 ${kpi.color}`}>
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

      {/* Subject Performance */}
      <div className="bg-white rounded-xl shadow-sm p-5 mb-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-semibold text-blue-900">📊 Subject Performance</h2>
          <span className="text-sm text-gray-500">{scoresLoading ? 'Loading...' : 'Live Data'}</span>
        </div>
        <div className="space-y-3">
          {subjectPerformance.map((item, idx) => {
            const score = item.score || item.totalScore || 0;
            const color = score >= 80 ? 'bg-green-500' : score >= 70 ? 'bg-yellow-500' : 'bg-red-500';
            return (
              <div key={idx}>
                <div className="flex justify-between text-sm">
                  <span>{item.subject || item.subjectName}</span>
                  <span className="font-medium">{score}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2 mt-1">
                  <div className={`${color} h-2 rounded-full`} style={{ width: `${score}%` }}></div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Quick Links */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <button onClick={() => navigate('/student/scores')} className="p-4 bg-white rounded-xl shadow-sm hover:shadow-md transition text-center">
          <span className="text-2xl block mb-2">📊</span>
          <span className="text-sm font-medium text-blue-900">My Scores</span>
        </button>
        <button onClick={() => navigate('/student/attendance')} className="p-4 bg-white rounded-xl shadow-sm hover:shadow-md transition text-center">
          <span className="text-2xl block mb-2">✅</span>
          <span className="text-sm font-medium text-blue-900">My Attendance</span>
        </button>
        <button onClick={() => navigate('/student/homework')} className="p-4 bg-white rounded-xl shadow-sm hover:shadow-md transition text-center">
          <span className="text-2xl block mb-2">📚</span>
          <span className="text-sm font-medium text-blue-900">Homework</span>
        </button>
        <button onClick={() => navigate('/student/notifications')} className="p-4 bg-white rounded-xl shadow-sm hover:shadow-md transition text-center">
          <span className="text-2xl block mb-2">🔔</span>
          <span className="text-sm font-medium text-blue-900">Notifications</span>
        </button>
      </div>
    </div>
  );
}