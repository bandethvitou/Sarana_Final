import { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import * as XLSX from 'xlsx';

// Mock Data based on Class and Subject
const mockDashboardData = {
  'Grade 5B-Math': {
    kpis: [
      { label: 'Total Students', value: '20', change: 'Active', icon: '👥', color: 'border-blue-900' },
      { label: 'Avg Attendance', value: '92%', change: '↑ 3%', icon: '✅', color: 'border-green-500' },
      { label: 'Avg Score', value: '78%', change: '↑ 4%', icon: '📊', color: 'border-orange-500' },
      { label: 'Homework Completion', value: '85%', change: '↑ 6%', icon: '📚', color: 'border-red-500' },
    ],
    attendanceData: [
      { month: 'Jan', rate: 88 }, { month: 'Feb', rate: 90 }, 
      { month: 'Mar', rate: 92 }, { month: 'Apr', rate: 89 }, 
      { month: 'May', rate: 93 }, { month: 'Jun', rate: 92 },
    ],
    performanceData: { avg: 78, highest: 96, lowest: 45, passRate: 85 }
  },
  'Grade 6A-Science': {
    kpis: [
      { label: 'Total Students', value: '22', change: 'Active', icon: '👥', color: 'border-blue-900' },
      { label: 'Avg Attendance', value: '88%', change: '↓ 1%', icon: '✅', color: 'border-green-500' },
      { label: 'Avg Score', value: '72%', change: '↓ 2%', icon: '📊', color: 'border-orange-500' },
      { label: 'Homework Completion', value: '70%', change: '⚠️ Needs Attention', icon: '📚', color: 'border-red-500' },
    ],
    attendanceData: [
      { month: 'Jan', rate: 85 }, { month: 'Feb', rate: 82 }, 
      { month: 'Mar', rate: 88 }, { month: 'Apr', rate: 80 }, 
      { month: 'May', rate: 84 }, { month: 'Jun', rate: 88 },
    ],
    performanceData: { avg: 72, highest: 90, lowest: 38, passRate: 75 }
  },
  'Grade 5A-Math': {
    kpis: [
      { label: 'Total Students', value: '18', change: 'Active', icon: '👥', color: 'border-blue-900' },
      { label: 'Avg Attendance', value: '95%', change: '↑ 5%', icon: '✅', color: 'border-green-500' },
      { label: 'Avg Score', value: '82%', change: '↑ 6%', icon: '📊', color: 'border-orange-500' },
      { label: 'Homework Completion', value: '90%', change: '↑ 2%', icon: '📚', color: 'border-red-500' },
    ],
    attendanceData: [
      { month: 'Jan', rate: 90 }, { month: 'Feb', rate: 92 }, 
      { month: 'Mar', rate: 95 }, { month: 'Apr', rate: 93 }, 
      { month: 'May', rate: 96 }, { month: 'Jun', rate: 95 },
    ],
    performanceData: { avg: 82, highest: 98, lowest: 55, passRate: 92 }
  }
};

export default function TeacherDashboard() {
  const [selectedClass, setSelectedClass] = useState('Grade 5B');
  const [selectedSubject, setSelectedSubject] = useState('Math');
  const [selectedYear, setSelectedYear] = useState('2025');
  const [currentDate, setCurrentDate] = useState('');

  useEffect(() => {
    const now = new Date();
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    setCurrentDate(now.toLocaleDateString('en-US', options));
    toast.success('📊 Loading dashboard data...');
  }, []);

  // Get current data based on selection
  const currentData = mockDashboardData[`${selectedClass}-${selectedSubject}`] || mockDashboardData['Grade 5B-Math'];

  // Calculate max value for chart scaling safely
  const maxAttendance = Math.max(...currentData.attendanceData.map(m => m.rate)) + 5;

  const exportToExcel = () => {
    const data = currentData.attendanceData.map(m => ({ 
      Month: m.month, 
      'Attendance Rate (%)': m.rate,
      Class: selectedClass,
      Subject: selectedSubject
    }));
    const ws = XLSX.utils.json_to_sheet(data);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Teacher Stats');
    XLSX.writeFile(wb, `${selectedClass}_${selectedSubject}_Stats_${selectedYear}.xlsx`);
    toast.success('📊 Report exported successfully!');
  };

  return (
    <div>
      {/* Page Header */}
      <div className="flex flex-wrap justify-between items-start mb-6">
        <div>
          <h1 className="text-2xl font-bold text-blue-900">📊 Teacher Dashboard</h1>
          <p className="text-sm text-gray-500 mt-1">Analytics & Reporting • {currentDate}</p>
        </div>
        <span className="inline-block mt-2 px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-medium">HISTORICAL DATA</span>
      </div>

      {/* ✅ NEW: Filters for Class and Subject */}
      <div className="bg-white rounded-xl shadow-sm p-5 mb-6 flex flex-wrap gap-4 items-end justify-between">
        <div className="flex flex-wrap gap-4 items-end">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Select Class</label>
            <select 
              className="border rounded-lg px-4 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-blue-900 font-medium"
              value={selectedClass}
              onChange={(e) => setSelectedClass(e.target.value)}
            >
              <option>Grade 5B</option>
              <option>Grade 6A</option>
              <option>Grade 5A</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Select Subject</label>
            <select 
              className="border rounded-lg px-4 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-blue-900 font-medium"
              value={selectedSubject}
              onChange={(e) => setSelectedSubject(e.target.value)}
            >
              <option>Math</option>
              <option>Science</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Year</label>
            <select 
              className="border rounded-lg px-4 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-blue-900 font-medium"
              value={selectedYear} 
              onChange={(e) => setSelectedYear(e.target.value)}
            >
              <option>2025</option>
              <option>2024</option>
              <option>2023</option>
            </select>
          </div>
        </div>
        
        <button onClick={exportToExcel} className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 font-medium transition-colors">
          📤 Export Excel
        </button>
      </div>

      {/* KPI Cards (Updates based on Class/Subject) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
        {currentData.kpis.map((kpi, idx) => (
          <div key={idx} className={`bg-white rounded-xl p-5 shadow-sm border-t-4 ${kpi.color} hover:shadow-md transition-shadow`}>
            <div className="flex items-center justify-between">
              <span className="text-2xl">{kpi.icon}</span>
              <span className={`text-xs font-medium ${kpi.change.includes('↑') ? 'text-green-600' : kpi.change.includes('↓') ? 'text-red-600' : 'text-gray-500'}`}>
                {kpi.change}
              </span>
            </div>
            <div className="mt-2">
              <div className="text-2xl font-bold text-blue-900">{kpi.value}</div>
              <div className="text-sm text-gray-500">{kpi.label}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        
        {/* ✅ FIXED: Monthly Attendance Chart */}
        <div className="bg-white rounded-xl shadow-sm p-5">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-lg font-semibold text-blue-900">📊 Monthly Attendance Rate</h2>
            <span className="text-sm font-medium bg-gray-100 text-gray-600 px-3 py-1 rounded-full">{selectedClass} • {selectedSubject}</span>
          </div>
          
          <div className="flex items-end h-56 gap-3">
            {currentData.attendanceData.map((data, idx) => {
              // ✅ FIX: Ensure height is a valid percentage
              const heightPct = (data.rate / maxAttendance) * 100;
              
              return (
                <div key={idx} className="flex-1 flex flex-col items-center h-full justify-end">
                  <div 
                    className="w-full bg-green-500 rounded-t relative group transition-all duration-500 hover:bg-green-600" 
                    style={{ height: `${heightPct}%`, minHeight: '10px' }}
                  >
                    {/* Tooltip on hover */}
                    <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-gray-800 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-10">
                      {data.rate}%
                    </div>
                  </div>
                  <span className="text-xs font-medium text-gray-500 mt-3">{data.month}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Performance Summary */}
        <div className="bg-white rounded-xl shadow-sm p-5">
          <h2 className="text-lg font-semibold text-blue-900 mb-4">📈 Performance Summary</h2>
          <div className="space-y-4">
            <div className="bg-gray-50 rounded-lg p-4">
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-600 font-medium">Class Average</span>
                <span className="font-bold text-blue-900">{currentData.performanceData.avg}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-blue-900 h-2 rounded-full" style={{ width: `${currentData.performanceData.avg}%` }}></div>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-green-50 rounded-lg p-4 text-center">
                <div className="text-sm text-gray-500 mb-1">Highest Score</div>
                <div className="text-2xl font-bold text-green-600">{currentData.performanceData.highest}%</div>
              </div>
              <div className="bg-red-50 rounded-lg p-4 text-center">
                <div className="text-sm text-gray-500 mb-1">Lowest Score</div>
                <div className="text-2xl font-bold text-red-600">{currentData.performanceData.lowest}%</div>
              </div>
            </div>

            <div className="bg-gray-50 rounded-lg p-4">
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-600 font-medium">Pass Rate</span>
                <span className="font-bold text-blue-900">{currentData.performanceData.passRate}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-orange-500 h-2 rounded-full" style={{ width: `${currentData.performanceData.passRate}%` }}></div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}