// src/pages/reception/Requests.jsx
import { useState } from 'react';
import toast from 'react-hot-toast';

const initialRequests = [
  { id: 1, staff: 'Mr. Budi (Cleaner)', type: 'Material', item: 'Cleaning Soap & Mops', details: 'Need 5 bottles of soap for Building A.', priority: 'Medium', status: 'Pending Manager', date: '2026-11-25' },
  { id: 2, staff: 'Mr. David (Driver)', type: 'Fuel', item: 'Bus Fuel', details: 'Bus A is almost empty. Needs $50 fuel.', priority: 'High', status: 'Approved by Manager', date: '2026-11-24' },
  { id: 3, staff: 'Ms. Siti (Security)', type: 'Report', item: 'Broken Gate', details: 'The front gate lock is broken. Needs repair.', priority: 'High', status: 'Sent to Top Manager', date: '2026-11-23' },
];

export default function ReceptionRequests() {
  const [requests, setRequests] = useState(initialRequests);
  const [showModal, setShowModal] = useState(false);
  const [filter, setFilter] = useState('All');

  const [form, setForm] = useState({
    staff: '',
    type: 'Material',
    item: '',
    details: '',
    priority: 'Medium'
  });

  const handleSubmit = () => {
    if (!form.staff || !form.item || !form.details) {
      toast.error('Please fill in all required fields');
      return;
    }

    const newRequest = {
      id: Date.now(),
      ...form,
      status: 'Pending Manager',
      date: new Date().toISOString().split('T')[0]
    };

    setRequests([newRequest, ...requests]);
    setShowModal(false);
    setForm({ staff: '', type: 'Material', item: '', details: '', priority: 'Medium' });
    toast.success('📤 Request sent to Manager for approval!');
  };

  const filteredRequests = requests.filter(r => filter === 'All' ? true : r.type === filter);

  const getStatusBadge = (status) => {
    if (status.includes('Pending')) return <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-700">⏳ {status}</span>;
    if (status.includes('Approved')) return <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-700">✅ {status}</span>;
    if (status.includes('Sent to Top')) return <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-700">📨 {status}</span>;
    return <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-700">{status}</span>;
  };

  const getPriorityBadge = (priority) => {
    if (priority === 'High') return <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-700">🔴 High</span>;
    if (priority === 'Medium') return <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-orange-100 text-orange-700">🟠 Medium</span>;
    return <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-700">🟢 Low</span>;
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-blue-900">📝 Reports & Requests</h1>
          <p className="text-sm text-gray-500 mt-1">Log staff requests and send to Management for approval</p>
        </div>
        <button onClick={() => setShowModal(true)} className="px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 font-medium shadow-sm">
          + New Request
        </button>
      </div>

      {/* Filters */}
      <div className="flex gap-2 mb-6">
        {['All', 'Material', 'Fuel', 'Report'].map(t => (
          <button
            key={t}
            onClick={() => setFilter(t)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${filter === t ? 'bg-blue-900 text-white' : 'bg-white border border-gray-300 text-gray-700 hover:bg-gray-50'}`}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b">
              <tr>
                <th className="px-5 py-3 text-left">Date</th>
                <th className="px-5 py-3 text-left">Staff Member</th>
                <th className="px-5 py-3 text-left">Type</th>
                <th className="px-5 py-3 text-left">Item / Issue</th>
                <th className="px-5 py-3 text-left">Priority</th>
                <th className="px-5 py-3 text-left">Status</th>
                <th className="px-5 py-3 text-left">Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredRequests.map(req => (
                <tr key={req.id} className="border-b hover:bg-gray-50">
                  <td className="px-5 py-3 text-gray-500">{req.date}</td>
                  <td className="px-5 py-3 font-medium text-gray-800">{req.staff}</td>
                  <td className="px-5 py-3">
                    <span className={`px-2 py-0.5 rounded text-xs font-medium ${
                      req.type === 'Material' ? 'bg-purple-100 text-purple-700' :
                      req.type === 'Fuel' ? 'bg-yellow-100 text-yellow-700' :
                      'bg-blue-100 text-blue-700'
                    }`}>
                      {req.type}
                    </span>
                  </td>
                  <td className="px-5 py-3">
                    <div className="font-medium text-gray-800">{req.item}</div>
                    <div className="text-xs text-gray-500 truncate max-w-xs" title={req.details}>{req.details}</div>
                  </td>
                  <td className="px-5 py-3">{getPriorityBadge(req.priority)}</td>
                  <td className="px-5 py-3">{getStatusBadge(req.status)}</td>
                  <td className="px-5 py-3">
                    <button onClick={() => toast('📄 Viewing full request...')} className="text-blue-600 hover:underline font-medium">View</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {filteredRequests.length === 0 && (
          <div className="text-center py-12 text-gray-400">No requests found.</div>
        )}
      </div>

      {/* New Request Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-md mx-4 p-6">
            <h2 className="text-xl font-bold text-blue-900 mb-4">📝 New Staff Request</h2>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Staff Member Name *</label>
                <select 
                  className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-900 outline-none bg-white"
                  value={form.staff}
                  onChange={e => setForm({ ...form, staff: e.target.value })}
                >
                  <option value="">Select Staff...</option>
                  <option value="Mr. Budi (Cleaner)">Mr. Budi (Cleaner)</option>
                  <option value="Mr. David (Driver)">Mr. David (Driver)</option>
                  <option value="Ms. Siti (Security)">Ms. Siti (Security)</option>
                  <option value="Mr. John (Teacher)">Mr. John (Teacher)</option>
                  <option value="Other Staff">Other Staff...</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Type *</label>
                  <select 
                    className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-900 outline-none bg-white"
                    value={form.type}
                    onChange={e => setForm({ ...form, type: e.target.value })}
                  >
                    <option value="Material">Material</option>
                    <option value="Fuel">Fuel</option>
                    <option value="Report">Report (Issue)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Priority *</label>
                  <select 
                    className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-900 outline-none bg-white"
                    value={form.priority}
                    onChange={e => setForm({ ...form, priority: e.target.value })}
                  >
                    <option value="Low">Low</option>
                    <option value="Medium">Medium</option>
                    <option value="High">High</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Item / Issue Title *</label>
                <input 
                  type="text" 
                  placeholder="e.g., Fuel for Bus A, or Broken Window" 
                  className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-900 outline-none" 
                  value={form.item} 
                  onChange={e => setForm({ ...form, item: e.target.value })} 
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Details *</label>
                <textarea 
                  rows="3"
                  placeholder="Explain why this is needed..." 
                  className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-900 outline-none" 
                  value={form.details} 
                  onChange={e => setForm({ ...form, details: e.target.value })} 
                />
              </div>
            </div>

            <div className="flex justify-end gap-3 mt-6">
              <button onClick={() => setShowModal(false)} className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50">Cancel</button>
              <button onClick={handleSubmit} className="px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600">Send to Manager</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}