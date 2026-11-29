// src/pages/teacher/AtRiskStudents.jsx
import { useState } from 'react';
import toast from 'react-hot-toast';
import * as XLSX from 'xlsx';

const initialAtRiskStudents = [
  { id: 1, name: 'Sok Mala', class: 'Grade 5B', avgScore: 45, attendance: 65, risk: 'High', flags: 'Academic, Attendance' },
  { id: 2, name: 'Chan Rith', class: 'Grade 6A', avgScore: 55, attendance: 82, risk: 'Medium', flags: 'Academic' },
  { id: 3, name: 'Kim Chan', class: 'Grade 5A', avgScore: 72, attendance: 88, risk: 'Low', flags: 'Behavioral' },
  { id: 4, name: 'Pech Sopheak', class: 'Grade 6B', avgScore: 48, attendance: 70, risk: 'High', flags: 'Academic, Attendance' },
];

export default function AtRiskStudents() {
  const [students, setStudents] = useState(initialAtRiskStudents);
  const [filter, setFilter] = useState('all');
  
  // Modals
  const [showAddModal, setShowAddModal] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [reportStudent, setReportStudent] = useState(null); // ✅ NEW: State for Report Modal
  
  // Form States
  const [newStudent, setNewStudent] = useState({ name: '', class: 'Grade 5B', avgScore: '', attendance: '', risk: 'Medium', flags: 'Academic' });
  const [emailForm, setEmailForm] = useState({ recipient: 'Manager', message: '' });

  const getRiskBadge = (risk) => {
    switch (risk) {
      case 'High': return <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-700">🔴 High</span>;
      case 'Medium': return <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-orange-100 text-orange-700">🟠 Medium</span>;
      case 'Low': return <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-700">🟡 Low</span>;
      default: return null;
    }
  };

  const filtered = students.filter(s => filter === 'all' || s.risk.toLowerCase() === filter);

  // Export Excel
  const handleExport = () => {
    if (filtered.length === 0) return toast.error('No data to export');
    const exportData = filtered.map(s => ({
      'Student Name': s.name, 'Class': s.class, 'Avg Score (%)': s.avgScore, 'Attendance (%)': s.attendance, 'Risk Level': s.risk, 'Flags': s.flags
    }));
    const ws = XLSX.utils.json_to_sheet(exportData);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'At-Risk Students');
    XLSX.writeFile(wb, `At_Risk_Students_${new Date().toISOString().split('T')[0]}.xlsx`);
    toast.success('📊 Export downloaded!');
  };

  // Add New Student
  const handleAddStudent = () => {
    if (!newStudent.name) return toast.error('Student name is required');
    
    const studentToAdd = {
      id: Date.now(),
      name: newStudent.name,
      class: newStudent.class,
      avgScore: Number(newStudent.avgScore) || 0,
      attendance: Number(newStudent.attendance) || 0,
      risk: newStudent.risk,
      flags: newStudent.flags
    };

    setStudents([studentToAdd, ...students]);
    setShowAddModal(false);
    setNewStudent({ name: '', class: 'Grade 5B', avgScore: '', attendance: '', risk: 'Medium', flags: 'Academic' });
    toast.success('👤 Student added to At-Risk list!');
  };

  // ✅ NEW: Handle Email Report to Management
  const handleSendReport = () => {
    if (!emailForm.message.trim()) return toast.error('Please write a report message');
    
    // Simulate API Call to Send Email
    const loadingToast = toast.loading('Sending email report...');
    
    setTimeout(() => {
      toast.dismiss(loadingToast);
      toast.success(`📧 Report for ${reportStudent.name} sent to ${emailForm.recipient}!`);
      setReportStudent(null);
      setEmailForm({ recipient: 'Manager', message: '' });
    }, 1500);
  };

  return (
    <div>
      <h1 className="text-2xl font-bold text-blue-900 mb-6">⚠️ At-Risk Students</h1>

      {/* Top Toolbar */}
      <div className="flex flex-wrap gap-4 mb-6">
        <select 
          className="border rounded-lg px-4 py-2 bg-white font-medium focus:outline-none focus:ring-2 focus:ring-blue-900" 
          value={filter} 
          onChange={(e) => setFilter(e.target.value)}
        >
          <option value="all">All Risk Levels</option>
          <option value="high">🔴 High</option>
          <option value="medium">🟠 Medium</option>
          <option value="low">🟡 Low</option>
        </select>
        
        <button onClick={handleExport} className="px-4 py-2 bg-blue-900 text-white rounded-lg hover:bg-blue-800 font-medium transition-colors">
          📤 Export List
        </button>

        <button onClick={() => setShowAddModal(true)} className="px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 font-medium ml-auto transition-colors">
          + Add Student
        </button>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl shadow-sm overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 border-b">
            <tr>
              <th className="px-4 py-3 text-left">Student</th>
              <th className="px-4 py-3 text-left">Class</th>
              <th className="px-4 py-3 text-left">Avg Score</th>
              <th className="px-4 py-3 text-left">Attendance</th>
              <th className="px-4 py-3 text-left">Risk Level</th>
              <th className="px-4 py-3 text-left">Flags</th>
              <th className="px-4 py-3 text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((s) => (
              <tr key={s.id} className="border-b hover:bg-gray-50">
                <td className="px-4 py-3 font-medium">{s.name}</td>
                <td className="px-4 py-3">{s.class}</td>
                <td className={`px-4 py-3 font-bold ${s.avgScore < 50 ? 'text-red-600' : s.avgScore < 70 ? 'text-orange-500' : 'text-green-600'}`}>
                  {s.avgScore}%
                </td>
                <td className={`px-4 py-3 font-bold ${s.attendance < 75 ? 'text-red-600' : 'text-green-600'}`}>
                  {s.attendance}%
                </td>
                <td className="px-4 py-3">{getRiskBadge(s.risk)}</td>
                <td className="px-4 py-3">
                  <span className="text-gray-600 bg-gray-100 px-2 py-1 rounded text-xs">{s.flags}</span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => setSelectedStudent(s)} className="text-blue-900 hover:underline text-sm mr-2 font-medium">View</button>
                  
                  {/* ✅ CHANGED: Report button opens the email modal */}
                  <button 
                    onClick={() => {
                      setReportStudent(s);
                      setEmailForm({ 
                        recipient: 'Manager', 
                        message: `Dear Management,\n\nI am writing to report that ${s.name} (${s.class}) is currently flagged as an At-Risk student.\n\nCurrent Average: ${s.avgScore}%\nAttendance Rate: ${s.attendance}%\nIssues: ${s.flags}\n\nPlease review this case.` 
                      });
                    }} 
                    className="text-orange-500 hover:underline text-sm font-medium"
                  >
                    Report
                  </button>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr><td colSpan="7" className="text-center py-8 text-gray-400">No students found for this filter.</td></tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Add Student Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-md mx-4 p-6">
            <h2 className="text-xl font-bold text-blue-900 mb-4">👤 Add At-Risk Student</h2>
            <div className="space-y-3">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Student Name *</label>
                <input type="text" className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-900 outline-none" value={newStudent.name} onChange={e => setNewStudent({...newStudent, name: e.target.value})} placeholder="e.g. Sok Mala" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Class</label>
                  <select className="w-full border rounded-lg px-4 py-2" value={newStudent.class} onChange={e => setNewStudent({...newStudent, class: e.target.value})}>
                    <option>Grade 5B</option><option>Grade 6A</option><option>Grade 5A</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Risk Level</label>
                  <select className="w-full border rounded-lg px-4 py-2" value={newStudent.risk} onChange={e => setNewStudent({...newStudent, risk: e.target.value})}>
                    <option value="High">🔴 High</option>
                    <option value="Medium">🟠 Medium</option>
                    <option value="Low">🟡 Low</option>
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Avg Score (%)</label>
                  <input type="number" className="w-full border rounded-lg px-4 py-2" value={newStudent.avgScore} onChange={e => setNewStudent({...newStudent, avgScore: e.target.value})} placeholder="e.g. 45" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Attendance (%)</label>
                  <input type="number" className="w-full border rounded-lg px-4 py-2" value={newStudent.attendance} onChange={e => setNewStudent({...newStudent, attendance: e.target.value})} placeholder="e.g. 65" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Flags</label>
                <input type="text" className="w-full border rounded-lg px-4 py-2" value={newStudent.flags} onChange={e => setNewStudent({...newStudent, flags: e.target.value})} placeholder="e.g. Academic, Behavioral" />
              </div>
            </div>
            <div className="flex justify-end gap-3 mt-6">
              <button onClick={() => setShowAddModal(false)} className="px-4 py-2 border rounded-lg text-gray-700 hover:bg-gray-50">Cancel</button>
              <button onClick={handleAddStudent} className="px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600">Add Student</button>
            </div>
          </div>
        </div>
      )}

      {/* View Student Modal */}
      {selectedStudent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-md mx-4 p-6">
            <div className="flex justify-between items-start mb-4">
              <h2 className="text-xl font-bold text-blue-900">Student Details</h2>
              <button onClick={() => setSelectedStudent(null)} className="text-gray-400 hover:text-gray-600 text-2xl">✕</button>
            </div>
            <div className="space-y-3 text-sm">
              <p><strong>Name:</strong> {selectedStudent.name}</p>
              <p><strong>Class:</strong> {selectedStudent.class}</p>
              <p><strong>Average Score:</strong> {selectedStudent.avgScore}%</p>
              <p><strong>Attendance Rate:</strong> {selectedStudent.attendance}%</p>
              <p><strong>Risk Level:</strong> {getRiskBadge(selectedStudent.risk)}</p>
              <p><strong>Flags:</strong> {selectedStudent.flags}</p>
            </div>
            <div className="flex justify-end mt-6">
              <button onClick={() => setSelectedStudent(null)} className="px-4 py-2 border rounded-lg text-gray-700 hover:bg-gray-50">Close</button>
            </div>
          </div>
        </div>
      )}

      {/* ✅ NEW: Email Report Modal */}
      {reportStudent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-lg mx-4 p-6">
            <h2 className="text-xl font-bold text-blue-900 mb-1">📧 Send Report to Management</h2>
            <p className="text-sm text-gray-500 mb-4">Reporting: <strong className="text-gray-800">{reportStudent.name}</strong></p>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Send To</label>
                <select 
                  className="w-full border rounded-lg px-4 py-2 bg-white focus:ring-2 focus:ring-blue-900 outline-none"
                  value={emailForm.recipient}
                  onChange={e => setEmailForm({...emailForm, recipient: e.target.value})}
                >
                  <option value="Manager">My Manager</option>
                  <option value="Top Manager">Top Manager</option>
                  <option value="Director">Director</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Message / Context</label>
                <textarea 
                  rows="6" 
                  className="w-full border rounded-lg px-4 py-2 text-sm focus:ring-2 focus:ring-blue-900 outline-none"
                  value={emailForm.message}
                  onChange={e => setEmailForm({...emailForm, message: e.target.value})}
                />
              </div>
            </div>

            <div className="flex justify-end gap-3 mt-6">
              <button onClick={() => setReportStudent(null)} className="px-4 py-2 border rounded-lg text-gray-700 hover:bg-gray-50">Cancel</button>
              <button onClick={handleSendReport} className="px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600">Send Email</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}