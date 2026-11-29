// src/pages/parent/ParentDashboard.jsx
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApi } from '../../hooks/useApi';
import { api } from '../../services';
import toast from 'react-hot-toast';

export default function ParentDashboard() {
  const navigate = useNavigate();
  const [selectedChild, setSelectedChild] = useState(null);

  // 1. Fetch Live Children
  const { data: children, loading: childrenLoading } = useApi(
    () => api.get('/parent/children'),
    { onError: () => toast.error('Failed to load children') }
  );

  useEffect(() => {
    // Auto-select the first child when data loads
    if (children && children.length > 0 && !selectedChild) {
      setSelectedChild(children[0]);
    }
    toast.success('👋 Welcome back!');
  }, [children]);

  const activeChild = selectedChild || { name: 'Loading...', grade: '-', class: '-' };

  return (
    <div>
      <div className="flex flex-wrap justify-between items-start mb-6">
        <div>
          <h1 className="text-2xl font-bold text-blue-900">📊 Parent Dashboard</h1>
          <p className="text-sm text-gray-500 mt-1">Monitor your child's progress</p>
        </div>
      </div>

      {/* Child Selector (If they have multiple children) */}
      {children && children.length > 1 && (
        <div className="flex gap-3 mb-6">
          {children.map((child) => (
            <button
              key={child.id}
              onClick={() => setSelectedChild(child)}
              className={`px-4 py-2 rounded-lg font-medium transition-all ${
                selectedChild?.id === child.id
                  ? 'bg-orange-500 text-white'
                  : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
              }`}
            >
              {child.name} – {child.class || child.grade}
            </button>
          ))}
        </div>
      )}

      {/* Active Child Info */}
      <div className="bg-white rounded-xl shadow-sm p-6 mb-6 border-t-4 border-blue-900">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center text-3xl">
            👦
          </div>
          <div>
            <h2 className="text-xl font-bold text-blue-900">{activeChild.name}</h2>
            <p className="text-gray-500">{activeChild.class || activeChild.grade} • Teacher: {activeChild.teacher || 'Mr. John'}</p>
          </div>
        </div>
      </div>

      {/* Quick Links */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <button onClick={() => navigate('/parent/scores')} className="p-5 bg-white rounded-xl shadow-sm hover:shadow-md transition text-center">
          <span className="text-3xl block mb-2">📊</span>
          <span className="text-sm font-medium text-blue-900">Scores</span>
        </button>
        <button onClick={() => navigate('/parent/attendance')} className="p-5 bg-white rounded-xl shadow-sm hover:shadow-md transition text-center">
          <span className="text-3xl block mb-2">✅</span>
          <span className="text-sm font-medium text-blue-900">Attendance</span>
        </button>
        <button onClick={() => navigate('/parent/fees')} className="p-5 bg-white rounded-xl shadow-sm hover:shadow-md transition text-center">
          <span className="text-3xl block mb-2">💰</span>
          <span className="text-sm font-medium text-blue-900">Fees</span>
        </button>
        <button onClick={() => navigate('/parent/messages')} className="p-5 bg-white rounded-xl shadow-sm hover:shadow-md transition text-center">
          <span className="text-3xl block mb-2">💬</span>
          <span className="text-sm font-medium text-blue-900">Messages</span>
        </button>
      </div>

      {/* Summary Widgets */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="bg-white rounded-xl shadow-sm p-5">
          <h3 className="font-semibold text-blue-900 mb-4">📈 Recent Performance</h3>
          <div className="text-center py-6 text-gray-400">
            <p>Click "Scores" above to view detailed performance.</p>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-5">
          <h3 className="font-semibold text-blue-900 mb-4">📅 Upcoming Events</h3>
          <div className="space-y-3">
            <div className="flex justify-between py-2 border-b last:border-0">
              <span className="font-medium">Science Fair</span>
              <span className="text-sm text-gray-500">2025-07-15</span>
            </div>
            <div className="flex justify-between py-2 border-b last:border-0">
              <span className="font-medium">Math Final Exam</span>
              <span className="text-sm text-gray-500">2025-06-28</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}