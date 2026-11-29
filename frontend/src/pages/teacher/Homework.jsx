// src/pages/teacher/Homework.jsx
import { useState } from 'react';
import toast from 'react-hot-toast';

const initialHomeworkList = [
  { id: 1, class: 'Grade 5B', subject: 'Math', title: 'Fractions Worksheet', startDate: '2025-06-15', dueDate: '2025-06-23', submitted: 15, total: 20, status: 'active' },
  { id: 2, class: 'Grade 6A', subject: 'Science', title: 'Photosynthesis Report', startDate: '2025-06-18', dueDate: '2025-06-25', submitted: 0, total: 22, status: 'active' },
  { id: 3, class: 'Grade 5A', subject: 'Math', title: 'Decimal Practice', startDate: '2025-06-10', dueDate: '2025-06-20', submitted: 20, total: 20, status: 'past' },
];

export default function Homework() {
  const [homeworkList, setHomeworkList] = useState(initialHomeworkList);
  const [showModal, setShowModal] = useState(false);
  
  // Added startDate to the form state
  const [form, setForm] = useState({ 
    class: 'Grade 5B', 
    title: '', 
    startDate: new Date().toISOString().split('T')[0], 
    dueDate: '' 
  });

  const getStatusBadge = (status) => {
    return status === 'active'
      ? <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-700">✅ Active</span>
      : <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-700">📅 Past</span>;
  };

  const handleAssign = () => {
    if (!form.title || !form.startDate || !form.dueDate) {
      return toast.error('Title, Start Date, and Due Date are required');
    }
    
    const newHw = {
      id: Date.now(),
      class: form.class,
      subject: form.class.includes('5') ? 'Math' : 'Science',
      title: form.title,
      startDate: form.startDate,
      dueDate: form.dueDate,
      submitted: 0,
      total: 20,
      status: 'active'
    };

    setHomeworkList([newHw, ...homeworkList]);
    setShowModal(false);
    setForm({ class: 'Grade 5B', title: '', startDate: new Date().toISOString().split('T')[0], dueDate: '' });
    toast.success('📚 Homework assigned successfully!');
  };

  const handleDelete = (id) => {
    if (window.confirm('Delete this homework?')) {
      setHomeworkList(homeworkList.filter(hw => hw.id !== id));
      toast.success('🗑️ Homework deleted');
    }
  };

  return (
    <div>
      <h1 className="text-2xl font-bold text-blue-900 mb-6">📚 Homework</h1>

      <button onClick={() => setShowModal(true)} className="px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 mb-6 font-medium">
        + Assign Homework
      </button>

      <div className="bg-white rounded-xl shadow-sm overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 border-b">
            <tr>
              <th className="px-4 py-3 text-left">Class</th>
              <th className="px-4 py-3 text-left">Subject</th>
              <th className="px-4 py-3 text-left">Title</th>
              <th className="px-4 py-3 text-left">Start Date</th>
              <th className="px-4 py-3 text-left">Due Date</th>
              <th className="px-4 py-3 text-left">Submissions</th>
              <th className="px-4 py-3 text-left">Status</th>
              <th className="px-4 py-3 text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {homeworkList.map((hw) => (
              <tr key={hw.id} className="border-b hover:bg-gray-50">
                <td className="px-4 py-3 font-medium">{hw.class}</td>
                <td className="px-4 py-3">{hw.subject}</td>
                <td className="px-4 py-3">{hw.title}</td>
                <td className="px-4 py-3 text-gray-500">{hw.startDate}</td>
                <td className="px-4 py-3 text-gray-500">{hw.dueDate}</td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    <div className="w-16 bg-gray-200 rounded-full h-2">
                      <div className="bg-green-500 h-2 rounded-full" style={{ width: `${(hw.submitted / hw.total) * 100}%` }}></div>
                    </div>
                    <span className="text-xs">{hw.submitted}/{hw.total}</span>
                  </div>
                </td>
                <td className="px-4 py-3">{getStatusBadge(hw.status)}</td>
                <td className="px-4 py-3">
                  <button className="text-blue-900 hover:underline text-sm mr-2">View</button>
                  {hw.status === 'active' && <button onClick={() => handleDelete(hw.id)} className="text-red-500 hover:underline text-sm">Delete</button>}
                </td>
              </tr>
            ))}
            {homeworkList.length === 0 && (
              <tr><td colSpan="8" className="text-center py-8 text-gray-400">No homework assigned yet.</td></tr>
            )}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-md mx-4 p-6">
            <h2 className="text-xl font-bold text-blue-900 mb-4">📚 Assign Homework</h2>
            <div className="space-y-3">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Class *</label>
                <select className="w-full border rounded-lg px-4 py-2" value={form.class} onChange={e => setForm({...form, class: e.target.value})}>
                  <option>Grade 5B</option><option>Grade 6A</option><option>Grade 5A</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Title *</label>
                <input type="text" className="w-full border rounded-lg px-4 py-2" value={form.title} onChange={e => setForm({...form, title: e.target.value})} placeholder="e.g. Fractions Worksheet" />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                <textarea rows="3" className="w-full border rounded-lg px-4 py-2" placeholder="Instructions for the students..."></textarea>
              </div>

              {/* ✅ NEW: Start Date and Due Date side-by-side */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Start Date *</label>
                  <input 
                    type="date" 
                    className="w-full border rounded-lg px-4 py-2" 
                    value={form.startDate} 
                    onChange={e => setForm({...form, startDate: e.target.value})} 
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Due Date *</label>
                  <input 
                    type="date" 
                    className="w-full border rounded-lg px-4 py-2" 
                    value={form.dueDate} 
                    onChange={e => setForm({...form, dueDate: e.target.value})} 
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Attachment</label>
                <input type="file" className="w-full border rounded-lg px-4 py-2 text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100" />
              </div>
            </div>
            
            <div className="flex justify-end gap-3 mt-6">
              <button onClick={() => setShowModal(false)} className="px-4 py-2 border rounded-lg text-gray-700 hover:bg-gray-50">Cancel</button>
              <button onClick={handleAssign} className="px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 font-medium">Assign</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}