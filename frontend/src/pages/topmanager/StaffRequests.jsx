// src/pages/topmanager/StaffRequests.jsx
import { useState } from 'react';
import toast from 'react-hot-toast';

// --- MOCK DATA ---
const initialRequests = [
  { id: 'REQ-101', staff: 'Mr. Budi', department: 'Maintenance', issue: 'Water pipe leaking in Boys Bathroom (Building A)', priority: 'High', date: '2026-05-20', status: 'Pending' },
  { id: 'REQ-102', staff: 'Ms. Siti', department: 'Reception', issue: 'Main printer is jammed and showing error code 501', priority: 'Medium', date: '2026-05-21', status: 'Pending' },
  { id: 'REQ-103', staff: 'Mr. David', department: 'IT Support', issue: 'Need 5 new monitors for the computer lab', priority: 'Low', date: '2026-05-19', status: 'Approved' },
  { id: 'REQ-104', staff: 'Ms. Linda', department: 'Academic', issue: 'AC unit in Room 12B is not cooling', priority: 'High', date: '2026-05-22', status: 'Rejected' },
];

export default function StaffRequests() {
  const [requests, setRequests] = useState(initialRequests);
  const [filter, setFilter] = useState('All');

  const handleApprove = (id) => {
    setRequests(requests.map(r => r.id === id ? { ...r, status: 'Approved' } : r));
    toast.success('✅ Request approved and sent to staff!');
  };

  const handleReject = (id) => {
    setRequests(requests.map(r => r.id === id ? { ...r, status: 'Rejected' } : r));
    toast.error('❌ Request rejected.');
  };

  const filteredRequests = requests.filter(r => filter === 'All' ? true : r.status === filter);

  const getPriorityBadge = (priority) => {
    switch (priority) {
      case 'High': return <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-700">🔴 High</span>;
      case 'Medium': return <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-orange-100 text-orange-700">🟠 Medium</span>;
      case 'Low': return <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-700">🔵 Low</span>;
      default: return null;
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Pending': return <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-700">⏳ Pending</span>;
      case 'Approved': return <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-700">✅ Approved</span>;
      case 'Rejected': return <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-700">❌ Rejected</span>;
      default: return null;
    }
  };

  return (
    <div>
      {/* Header */}
      <div className="flex flex-wrap justify-between items-start mb-6">
        <div>
          <h1 className="text-2xl font-bold text-blue-900">🔧 Staff Requests</h1>
          <p className="text-sm text-gray-500 mt-1">Review and manage maintenance, IT, and operational requests</p>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap gap-3 mb-6">
        {['All', 'Pending', 'Approved', 'Rejected'].map(status => (
          <button
            key={status}
            onClick={() => setFilter(status)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              filter === status ? 'bg-blue-900 text-white' : 'bg-white border border-gray-300 text-gray-700 hover:bg-gray-50'
            }`}
          >
            {status}
          </button>
        ))}
      </div>

      {/* Requests Table */}
      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b">
              <tr>
                <th className="px-5 py-3 text-left">Request ID</th>
                <th className="px-5 py-3 text-left">Requested By</th>
                <th className="px-5 py-3 text-left">Issue Description</th>
                <th className="px-5 py-3 text-left">Priority</th>
                <th className="px-5 py-3 text-left">Date</th>
                <th className="px-5 py-3 text-left">Status</th>
                <th className="px-5 py-3 text-left">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredRequests.map(req => (
                <tr key={req.id} className="border-b hover:bg-gray-50">
                  <td className="px-5 py-3 font-mono font-medium text-gray-600">{req.id}</td>
                  <td className="px-5 py-3">
                    <div className="font-medium text-gray-800">{req.staff}</div>
                    <div className="text-xs text-gray-500">{req.department}</div>
                  </td>
                  <td className="px-5 py-3 text-gray-700 max-w-xs truncate" title={req.issue}>{req.issue}</td>
                  <td className="px-5 py-3">{getPriorityBadge(req.priority)}</td>
                  <td className="px-5 py-3 text-gray-500">{req.date}</td>
                  <td className="px-5 py-3">{getStatusBadge(req.status)}</td>
                  <td className="px-5 py-3">
                    {req.status === 'Pending' ? (
                      <div className="flex gap-2">
                        <button onClick={() => handleApprove(req.id)} className="px-2 py-1 bg-green-500 text-white rounded text-xs hover:bg-green-600">Approve</button>
                        <button onClick={() => handleReject(req.id)} className="px-2 py-1 bg-red-500 text-white rounded text-xs hover:bg-red-600">Reject</button>
                      </div>
                    ) : (
                      <span className="text-gray-400 text-xs">No actions</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {filteredRequests.length === 0 && (
          <div className="text-center py-12 text-gray-400">
            No {filter.toLowerCase()} requests found.
          </div>
        )}
      </div>
    </div>
  );
}