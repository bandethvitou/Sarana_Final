// src/pages/topmanager/TestMonth.jsx
import { useState } from 'react';
import toast from 'react-hot-toast';

// --- MOCK DATA ---
const teacherTests = [
  { id: 1, teacher: 'Mr. John', subject: 'Mathematics', level: 'Grade 5A', month: 'June 2026', status: 'Pending Review', submittedDate: '2026-06-28' },
  { id: 2, teacher: 'Ms. Anna', subject: 'English', level: 'Grade 4A', month: 'June 2026', status: 'Reviewed', submittedDate: '2026-06-27' },
  { id: 3, teacher: 'Mr. Rudi', subject: 'Science', level: 'Grade 6A', month: 'May 2026', status: 'Pending Review', submittedDate: '2026-05-30' },
];

const roleGoals = [
  { id: 1, assignedTo: 'Ms. Anna (Manager of Education)', title: 'Increase Grade 5 enrollment by 10%', timeframe: 'Monthly', progress: 75, status: 'On Track' },
  { id: 2, assignedTo: 'Mr. Rudi (Manager of Action)', title: 'Reduce facility maintenance costs by 15%', timeframe: 'Weekly', progress: 40, status: 'Needs Attention' },
  { id: 3, assignedTo: 'Mr. John (Teacher)', title: 'Complete syllabus for Math Grade 5A', timeframe: 'Monthly', progress: 90, status: 'On Track' },
  { id: 4, assignedTo: 'ALL STAFF', title: 'Director Goal: Improve overall school profit margin', timeframe: 'Yearly', progress: 60, status: 'Cascaded from D', isDirectorGoal: true },
];

export default function TestMonth() {
  const [activeTab, setActiveTab] = useState('tests');
  
  // Stats
  const pendingTests = teacherTests.filter(t => t.status === 'Pending Review').length;
  const totalGoals = roleGoals.length;

  return (
    <div>
      {/* Header */}
      <div className="flex flex-wrap justify-between items-start mb-6">
        <div>
          <h1 className="text-2xl font-bold text-blue-900">📝 Test & Month</h1>
          <p className="text-sm text-gray-500 mt-1">Manage teacher submissions and track staff goals</p>
        </div>
        <div className="flex gap-2">
           <button onClick={() => toast.success('📤 Exporting data...')} className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 text-sm font-medium">
            📤 Export
          </button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        <div className="bg-white rounded-xl p-4 shadow-sm border-l-4 border-yellow-500">
          <div className="text-2xl font-bold text-yellow-600">{pendingTests}</div>
          <div className="text-sm text-gray-500">Tests Pending Review</div>
        </div>
        <div className="bg-white rounded-xl p-4 shadow-sm border-l-4 border-blue-900">
          <div className="text-2xl font-bold text-blue-900">{totalGoals}</div>
          <div className="text-sm text-gray-500">Active Goals Tracked</div>
        </div>
        <div className="bg-white rounded-xl p-4 shadow-sm border-l-4 border-red-500">
          <div className="text-2xl font-bold text-red-600">1</div>
          <div className="text-sm text-gray-500">Director Goals Cascaded</div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b mb-6">
        <button 
          className={`px-6 py-3 font-medium transition-colors ${activeTab === 'tests' ? 'text-blue-900 border-b-2 border-orange-500' : 'text-gray-500 hover:text-blue-900'}`}
          onClick={() => setActiveTab('tests')}
        >
          📄 Teacher Test Submissions
        </button>
        <button 
          className={`px-6 py-3 font-medium transition-colors ${activeTab === 'goals' ? 'text-blue-900 border-b-2 border-orange-500' : 'text-gray-500 hover:text-blue-900'}`}
          onClick={() => setActiveTab('goals')}
        >
          🎯 Staff & Director Goals
        </button>
      </div>

      {/* --- TAB 1: TEACHER TESTS --- */}
      {activeTab === 'tests' && (
        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 border-b">
                <tr>
                  <th className="px-5 py-3 text-left">Teacher</th>
                  <th className="px-5 py-3 text-left">Subject</th>
                  <th className="px-5 py-3 text-left">Level</th>
                  <th className="px-5 py-3 text-left">Month</th>
                  <th className="px-5 py-3 text-left">Submitted On</th>
                  <th className="px-5 py-3 text-left">Status</th>
                  <th className="px-5 py-3 text-left">Action</th>
                </tr>
              </thead>
              <tbody>
                {teacherTests.map(test => (
                  <tr key={test.id} className="border-b hover:bg-gray-50">
                    <td className="px-5 py-3 font-medium text-gray-800">{test.teacher}</td>
                    <td className="px-5 py-3 text-blue-700 font-medium">{test.subject}</td>
                    <td className="px-5 py-3 text-gray-600">{test.level}</td>
                    <td className="px-5 py-3 text-gray-600">{test.month}</td>
                    <td className="px-5 py-3 text-gray-500">{test.submittedDate}</td>
                    <td className="px-5 py-3">
                      <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${test.status === 'Pending Review' ? 'bg-yellow-100 text-yellow-700' : 'bg-green-100 text-green-700'}`}>
                        {test.status}
                      </span>
                    </td>
                    <td className="px-5 py-3">
                      {test.status === 'Pending Review' ? (
                        <button onClick={() => toast.success('Test approved!')} className="text-blue-600 hover:underline font-medium">Review Now</button>
                      ) : (
                        <button onClick={() => toast.success('Opening file...')} className="text-gray-500 hover:underline">View File</button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* --- TAB 2: GOALS --- */}
      {activeTab === 'goals' && (
        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 border-b">
                <tr>
                  <th className="px-5 py-3 text-left">Assigned To</th>
                  <th className="px-5 py-3 text-left">Goal Title</th>
                  <th className="px-5 py-3 text-left">Timeframe</th>
                  <th className="px-5 py-3 text-left w-48">Progress</th>
                  <th className="px-5 py-3 text-left">Status</th>
                </tr>
              </thead>
              <tbody>
                {roleGoals.map(goal => (
                  <tr key={goal.id} className={`border-b hover:bg-gray-50 ${goal.isDirectorGoal ? 'bg-orange-50' : ''}`}>
                    <td className="px-5 py-3 font-medium text-gray-800">
                      {goal.isDirectorGoal ? '👑 ' : ''}{goal.assignedTo}
                    </td>
                    <td className="px-5 py-3 text-gray-700">{goal.title}</td>
                    <td className="px-5 py-3 text-gray-500">{goal.timeframe}</td>
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-2">
                        <div className="flex-1 bg-gray-200 rounded-full h-2">
                          <div className={`h-2 rounded-full ${goal.progress >= 75 ? 'bg-green-500' : goal.progress >= 40 ? 'bg-yellow-500' : 'bg-red-500'}`} style={{ width: `${goal.progress}%` }}></div>
                        </div>
                        <span className="text-xs font-medium text-gray-600 w-8 text-right">{goal.progress}%</span>
                      </div>
                    </td>
                    <td className="px-5 py-3">
                      <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                        goal.isDirectorGoal ? 'bg-orange-200 text-orange-800' : 
                        goal.status === 'On Track' ? 'bg-green-100 text-green-700' : 
                        'bg-red-100 text-red-700'
                      }`}>
                        {goal.status}
                      </span>
                    </td>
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