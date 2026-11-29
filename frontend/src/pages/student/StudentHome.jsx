// src/pages/student/StudentHome.jsx
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

const todaySchedule = [
  { id: 1, time: '8:00 AM', subject: 'Mathematics', teacher: 'Mr. John', room: 'Room 12', status: 'upcoming' },
  { id: 2, time: '9:30 AM', subject: 'Science', teacher: 'Mr. David', room: 'Lab 2', status: 'upcoming' },
  { id: 3, time: '11:00 AM', subject: 'English', teacher: 'Ms. Anna', room: 'Room 8', status: 'upcoming' },
  { id: 4, time: '1:00 PM', subject: 'Khmer Literature', teacher: 'Ms. Srey', room: 'Room 4', status: 'upcoming' },
];

const pendingHomework = [
  { id: 1, subject: 'Mathematics', title: 'Fractions Worksheet', due: 'Tomorrow', status: 'urgent' },
  { id: 2, subject: 'Science', title: 'Photosynthesis Report', due: 'In 3 days', status: 'normal' },
];

const recentScores = [
  { subject: 'Mathematics', score: 88, grade: 'A' },
  { subject: 'Science', score: 82, grade: 'A-' },
  { subject: 'English', score: 78, grade: 'B+' },
];

export default function StudentHome() {
  const navigate = useNavigate();
  const [currentDate, setCurrentDate] = useState('');

  useEffect(() => {
    const now = new Date();
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    setCurrentDate(now.toLocaleDateString('en-US', options));
    toast.success('👋 Welcome back!');
  }, []);

  return (
    <div>
      {/* Header */}
      <div className="flex flex-wrap justify-between items-start mb-6">
        <div>
          <h1 className="text-2xl font-bold text-blue-900">🏠 Student Home</h1>
          <p className="text-sm text-gray-500 mt-1">{currentDate}</p>
        </div>
        <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">TODAY'S DATA</span>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
        <div className="bg-white rounded-xl p-5 shadow-sm border-t-4 border-blue-900">
          <div className="flex items-center justify-between">
            <span className="text-2xl">📚</span>
            <span className="text-xs text-gray-500 bg-gray-50 px-2 py-1 rounded-full">4 classes</span>
          </div>
          <div className="mt-2">
            <div className="text-2xl font-bold text-blue-900">Today's Classes</div>
            <div className="text-sm text-gray-500">Click to view schedule</div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl p-5 shadow-sm border-t-4 border-orange-500">
          <div className="flex items-center justify-between">
            <span className="text-2xl">📝</span>
            <span className="text-xs text-red-600 bg-red-50 px-2 py-1 rounded-full">2 Due</span>
          </div>
          <div className="mt-2">
            <div className="text-2xl font-bold text-blue-900">Pending Homework</div>
            <div className="text-sm text-gray-500">1 due tomorrow</div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-5 shadow-sm border-t-4 border-green-500">
          <div className="flex items-center justify-between">
            <span className="text-2xl">📊</span>
            <span className="text-xs text-green-600 bg-green-50 px-2 py-1 rounded-full">↑ 3%</span>
          </div>
          <div className="mt-2">
            <div className="text-2xl font-bold text-blue-900">82%</div>
            <div className="text-sm text-gray-500">Average Score</div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-5 shadow-sm border-t-4 border-purple-500">
          <div className="flex items-center justify-between">
            <span className="text-2xl">✅</span>
            <span className="text-xs text-green-600 bg-green-50 px-2 py-1 rounded-full">Good</span>
          </div>
          <div className="mt-2">
            <div className="text-2xl font-bold text-blue-900">95%</div>
            <div className="text-sm text-gray-500">Attendance Rate</div>
          </div>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Today's Schedule */}
        <div className="bg-white rounded-xl shadow-sm p-5">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-semibold text-blue-900">📅 Today's Schedule</h2>
            <button onClick={() => navigate('/student/calendar')} className="text-sm text-orange-500 hover:underline">View Calendar →</button>
          </div>
          <div className="space-y-3">
            {todaySchedule.map((item) => (
              <div key={item.id} className="flex items-center gap-4 p-3 rounded-lg hover:bg-gray-50 border border-transparent hover:border-gray-100 transition-all">
                <div className="bg-blue-50 text-blue-900 font-bold px-3 py-2 rounded-lg text-sm w-24 text-center">{item.time}</div>
                <div className="flex-1">
                  <p className="font-bold text-gray-800">{item.subject}</p>
                  <p className="text-xs text-gray-500">👨‍🏫 {item.teacher} • 📍 {item.room}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Pending Homework */}
        <div className="bg-white rounded-xl shadow-sm p-5">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-semibold text-blue-900">📚 Pending Homework</h2>
            <button onClick={() => navigate('/student/homework')} className="text-sm text-orange-500 hover:underline">View All →</button>
          </div>
          <div className="space-y-3">
            {pendingHomework.map((hw) => (
              <div key={hw.id} className={`p-4 rounded-lg border ${hw.status === 'urgent' ? 'bg-red-50 border-red-100' : 'bg-gray-50 border-gray-100'}`}>
                <div className="flex justify-between items-start mb-2">
                  <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${hw.status === 'urgent' ? 'bg-red-200 text-red-800' : 'bg-blue-100 text-blue-800'}`}>{hw.subject}</span>
                  <span className={`text-xs font-medium ${hw.status === 'urgent' ? 'text-red-600' : 'text-gray-500'}`}>{hw.due}</span>
                </div>
                <p className="font-medium text-gray-800">{hw.title}</p>
                <button onClick={() => navigate('/student/homework')} className="mt-3 text-sm text-orange-500 hover:underline font-medium">Submit Now →</button>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Scores */}
        <div className="bg-white rounded-xl shadow-sm p-5 lg:col-span-2">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-semibold text-blue-900">📊 Recent Scores</h2>
            <button onClick={() => navigate('/student/scores')} className="text-sm text-orange-500 hover:underline">View All Scores →</button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {recentScores.map((score, idx) => (
              <div key={idx} className="bg-gray-50 rounded-xl p-4 flex items-center justify-between">
                <div>
                  <p className="font-medium text-gray-800">{score.subject}</p>
                  <p className="text-xs text-gray-500">Recent Test</p>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold text-blue-900">{score.score}%</p>
                  <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${score.grade.startsWith('A') ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'}`}>{score.grade}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}