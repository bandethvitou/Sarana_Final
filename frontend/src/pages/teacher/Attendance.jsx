// src/pages/teacher/Attendance.jsx
import { useState } from 'react';
import { api } from '../../services';
import toast from 'react-hot-toast';

const initialStudents = [
  { id: 1, name: 'Sok Heng', status: 'PRESENT', note: '' },
  { id: 2, name: 'Srey Mom', status: 'PRESENT', note: '' },
  { id: 3, name: 'David', status: 'ABSENT', note: 'Sick' },
  { id: 4, name: 'Kim Chan', status: 'PRESENT', note: '' },
  { id: 5, name: 'Sok Mala', status: 'LATE', note: 'Traffic' },
  { id: 6, name: 'Mey Lin', status: 'PRESENT', note: '' },
  { id: 7, name: 'Pech Sopheak', status: 'ABSENT', note: '' },
  { id: 8, name: 'Chhay Srey', status: 'PRESENT', note: '' },
];

export default function Attendance() {
  const [attendance, setAttendance] = useState(initialStudents);
  const [saving, setSaving] = useState(false);
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  
  // State for Add/Edit Modal
  const [showModal, setShowModal] = useState(false);
  const [editingStudent, setEditingStudent] = useState(null);
  const [studentName, setStudentName] = useState('');

  const statusColors = {
    PRESENT: 'bg-green-100 text-green-700',
    ABSENT: 'bg-red-100 text-red-700',
    LATE: 'bg-yellow-100 text-yellow-700',
  };

  const handleStatusChange = (id, status) => {
    setAttendance(attendance.map(s => s.id === id ? { ...s, status } : s));
  };

  const handleNoteChange = (id, note) => {
    setAttendance(attendance.map(s => s.id === id ? { ...s, note } : s));
  };

  const handleMarkAllPresent = () => {
    setAttendance(attendance.map(s => ({ ...s, status: 'PRESENT' })));
    toast.success('✅ All marked present!');
  };

  const handleMarkAllAbsent = () => {
    setAttendance(attendance.map(s => ({ ...s, status: 'ABSENT' })));
    toast.success('✅ All marked absent!');
  };

  // ✅ Open modal for Adding
  const openAddModal = () => {
    setEditingStudent(null);
    setStudentName('');
    setShowModal(true);
  };

  // ✅ Open modal for Editing
  const openEditModal = (student) => {
    setEditingStudent(student);
    setStudentName(student.name);
    setShowModal(true);
  };

  // ✅ Save new student or update existing name
  const handleSaveStudent = () => {
    if (!studentName.trim()) {
      return toast.error('Please enter a student name');
    }

    if (editingStudent) {
      // Update existing
      setAttendance(attendance.map(s => 
        s.id === editingStudent.id ? { ...s, name: studentName.trim() } : s
      ));
      toast.success('✏️ Student name updated!');
    } else {
      // Add new
      const newStudent = {
        id: Date.now(),
        name: studentName.trim(),
        status: 'PRESENT',
        note: ''
      };
      setAttendance([...attendance, newStudent]);
      toast.success('👤 New student added!');
    }
    setShowModal(false);
  };

  const handleDeleteStudent = (id) => {
    if (window.confirm('Remove this student from the list?')) {
      setAttendance(attendance.filter(s => s.id !== id));
      toast.success('🗑️ Student removed');
    }
  };

  const handleSaveAttendance = async () => {
    setSaving(true);
    try {
      const payload = {
        classSubjectId: 1, 
        date: date,
        records: attendance.map(s => ({
          studentId: s.id,
          status: s.status,
          note: s.note
        }))
      };

      const response = await api.post('/teacher/attendance', payload);

      if (response?.data?.success) {
        const present = attendance.filter(s => s.status === 'PRESENT').length;
        const absent = attendance.filter(s => s.status === 'ABSENT').length;
        const late = attendance.filter(s => s.status === 'LATE').length;
        toast.success(`✅ Attendance saved! (P:${present}, A:${absent}, L:${late})`);
      } else {
        toast.error(response?.data?.message || 'Failed to save attendance');
      }
    } catch (err) {
      toast.error(err.response?.data?.message || 'Error saving attendance');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div>
      <h1 className="text-2xl font-bold text-blue-900 mb-6">✅ Attendance</h1>

      {/* Top Controls */}
      <div className="bg-white rounded-xl shadow-sm p-5 mb-6">
        <div className="flex flex-wrap gap-4 items-end">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Class</label>
            <select className="border rounded-lg px-4 py-2 bg-white">
              <option>Grade 5B</option><option>Grade 6A</option><option>Grade 5A</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Subject</label>
            <select className="border rounded-lg px-4 py-2 bg-white">
              <option>Math</option><option>Science</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Date</label>
            <input 
              type="date" 
              className="border rounded-lg px-4 py-2 bg-white" 
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />
          </div>
          <div className="flex gap-2">
            <button onClick={handleMarkAllPresent} className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600">✅ All Present</button>
            <button onClick={handleMarkAllAbsent} className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600">❌ All Absent</button>
          </div>
          <div className="ml-auto">
             <button onClick={openAddModal} className="px-4 py-2 bg-blue-900 text-white rounded-lg hover:bg-blue-800 font-medium">
               + Add Student
             </button>
          </div>
        </div>
      </div>

      {/* Student List Table */}
      <div className="bg-white rounded-xl shadow-sm overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 border-b">
            <tr>
              <th className="px-4 py-3 text-left">#</th>
              <th className="px-4 py-3 text-left">Student Name</th>
              <th className="px-4 py-3 text-center">Status</th>
              <th className="px-4 py-3 text-left">Comment</th>
              <th className="px-4 py-3 text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            {attendance.map((student, idx) => (
              <tr key={student.id} className="border-b hover:bg-gray-50">
                <td className="px-4 py-3">{idx + 1}</td>
                <td className="px-4 py-3 font-medium">{student.name}</td>
                <td className="px-4 py-3">
                  <div className="flex justify-center gap-2">
                    {['PRESENT', 'ABSENT', 'LATE'].map((status) => (
                      <button
                        key={status}
                        onClick={() => handleStatusChange(student.id, status)}
                        className={`px-3 py-1 rounded-lg text-xs font-medium transition-all ${
                          student.status === status
                            ? `${statusColors[status]} ring-2 ring-offset-2 ring-blue-500`
                            : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
                        }`}
                      >
                        {status.charAt(0) + status.slice(1).toLowerCase()}
                      </button>
                    ))}
                  </div>
                </td>
                <td className="px-4 py-3">
                  <input 
                    type="text" 
                    className="border border-gray-300 rounded px-2 py-1 text-sm w-full max-w-xs outline-none focus:border-blue-900" 
                    placeholder="Add note..." 
                    value={student.note}
                    onChange={(e) => handleNoteChange(student.id, e.target.value)}
                  />
                </td>
                <td className="px-4 py-3 text-center">
                  <button onClick={() => openEditModal(student)} className="text-blue-900 hover:underline text-sm mr-2 font-medium">Edit</button>
                  <button onClick={() => handleDeleteStudent(student.id)} className="text-red-500 hover:underline text-sm">Remove</button>
                </td>
              </tr>
            ))}
            {attendance.length === 0 && (
              <tr>
                <td colSpan="5" className="text-center py-8 text-gray-400">
                  No students in this class. Click "+ Add Student" to start.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Bottom Action Bar */}
      <div className="mt-6 flex flex-wrap items-center justify-between bg-white p-4 rounded-xl shadow-sm">
        <div className="flex gap-6 text-sm">
          <span>✅ Present: <span className="font-bold text-green-600">{attendance.filter(s => s.status === 'PRESENT').length}</span></span>
          <span>❌ Absent: <span className="font-bold text-red-600">{attendance.filter(s => s.status === 'ABSENT').length}</span></span>
          <span>🕒 Late: <span className="font-bold text-yellow-600">{attendance.filter(s => s.status === 'LATE').length}</span></span>
        </div>
        <button 
          onClick={handleSaveAttendance} 
          disabled={saving}
          className="px-6 py-2.5 bg-orange-500 text-white rounded-lg hover:bg-orange-600 font-medium disabled:opacity-50 transition-colors shadow-sm"
        >
          {saving ? 'Saving...' : '💾 Save Attendance'}
        </button>
      </div>

      {/* Add/Edit Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-sm mx-4 p-6">
            <h2 className="text-xl font-bold text-blue-900 mb-4">
              {editingStudent ? '✏️ Edit Student Name' : '👤 Add New Student'}
            </h2>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Student Full Name *</label>
              <input 
                type="text" 
                className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-900 outline-none" 
                value={studentName} 
                onChange={(e) => setStudentName(e.target.value)}
                placeholder="e.g. Sok Heng"
                autoFocus
              />
            </div>
            <div className="flex justify-end gap-3 mt-6">
              <button 
                onClick={() => setShowModal(false)}
                className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
              >
                Cancel
              </button>
              <button 
                onClick={handleSaveStudent}
                className="px-4 py-2 bg-blue-900 text-white rounded-lg hover:bg-blue-800"
              >
                {editingStudent ? 'Save Changes' : 'Add Student'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}