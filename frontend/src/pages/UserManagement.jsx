// src/pages/UserManagement.jsx
import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

const managerTypes = [
  'Manager of Education',
  'Manager of Rule & Law',
  'Manager of Action'
];

const teachingLevels = ['Kindergarten', 'Primary School', 'Secondary School', 'High School'];
const subjects = [
  'Mathematics', 'Science', 'English', 'Khmer', 'Physics', 'Chemistry',
  'History', 'Human and Culture', 'Economy', 'Village', 'Earth Science'
];
const shifts = [
  'Morning (6:00 AM - 11:00 AM)', 
  'Afternoon (12:00 PM - 5:00 PM)', 
  'Full Time (6:00 AM - 5:00 PM)'
];

const initialUsers = [
  { id: 1, name: 'Mr. John', email: 'john@nis.edu', phone: '+855 12 345 678', roles: ['Teacher'], status: 'active', subject: 'Mathematics', shift: 'Morning (6:00 AM - 11:00 AM)', level: 'High School' },
  { id: 2, name: 'Ms. Anna', email: 'anna@nis.edu', phone: '+855 12 345 679', roles: ['Manager of Education'], status: 'active' },
  { id: 3, name: 'Mr. Mike', email: 'mike@nis.edu', phone: '+855 12 345 680', roles: ['Finance Admin'], status: 'active' },
  { id: 4, name: 'Ms. Siti', email: 'siti@nis.edu', phone: '+855 12 345 681', roles: ['Teacher'], status: 'active', subject: 'Science', shift: 'Full Time (6:00 AM - 5:00 PM)', level: 'Secondary School' },
];

export default function UserManagement() {
  const { user: currentUser } = useAuth(); 
  const [users, setUsers] = useState(initialUsers);
  const [search, setSearch] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editingUser, setEditingUser] = useState(null); 
  
  const [form, setForm] = useState({
    name: '', email: '', phone: '',
    role: '', 
    managerType: 'Manager of Education',
    shift: 'Morning (6:00 AM - 11:00 AM)', 
    subject: 'Mathematics',
    level: 'Kindergarten',
    status: 'active'
  });

  const getAvailableRoles = () => {
    const myRole = currentUser?.role;
    if (myRole === 'director') return ['Top Manager', 'Manager', 'Teacher', 'Reception', 'HR Admin', 'Finance Admin', 'IT Support', 'Librarian', 'Counsellor', 'Parent', 'Student'];
    if (myRole === 'top-manager') return ['Manager', 'Teacher', 'Reception', 'HR Admin', 'Finance Admin', 'IT Support', 'Librarian', 'Counsellor', 'Parent', 'Student'];
    if (myRole === 'manager') return ['Teacher', 'Reception', 'IT Support', 'Librarian', 'Parent', 'Student'];
    if (myRole === 'reception') return ['Parent', 'Student'];
    return []; 
  };

  const availableRoles = getAvailableRoles();

  const openAddModal = () => {
    setEditingUser(null);
    setForm({ 
      name: '', email: '', phone: '', 
      role: availableRoles[0] || '', 
      managerType: 'Manager of Education',
      shift: 'Morning (6:00 AM - 11:00 AM)', subject: 'Mathematics', level: 'Kindergarten', 
      status: 'active' 
    });
    setShowModal(true);
  };

  const openEditModal = (user) => {
    setEditingUser(user);
    let displayRole = user.roles[0];
    let mType = 'Manager of Education';
    if (displayRole.includes('Manager of')) {
      mType = displayRole;
      displayRole = 'Manager';
    }

    setForm({ 
      name: user.name, email: user.email, phone: user.phone || '', 
      role: displayRole, managerType: mType,
      shift: user.shift || 'Morning (6:00 AM - 11:00 AM)', 
      subject: user.subject || 'Mathematics', 
      level: user.level || 'Kindergarten',
      status: user.status 
    });
    setShowModal(true);
  };

  const handleSave = () => {
    if (!form.name || !form.email || !form.role) {
      toast.error('Name, Email, and Role are required');
      return;
    }

    let finalRole = form.role;
    if (form.role === 'Manager') finalRole = form.managerType;

    if (editingUser) {
      setUsers(users.map(u => u.id === editingUser.id ? {
        ...u, name: form.name, email: form.email, phone: form.phone, roles: [finalRole], status: form.status,
        ...(form.role === 'Teacher' && { shift: form.shift, subject: form.subject, level: form.level })
      } : u));
      toast.success('User updated successfully!');
    } else {
      const newUser = {
        id: Date.now(), name: form.name, email: form.email, phone: form.phone, roles: [finalRole], status: form.status,
        ...(form.role === 'Teacher' && { shift: form.shift, subject: form.subject, level: form.level })
      };
      setUsers([...users, newUser]);
      toast.success('Account created successfully!');
    }
    setShowModal(false);
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to permanently delete this user?')) {
      setUsers(users.filter(u => u.id !== id));
      toast.success('User deleted');
    }
  };

  const toggleStatus = (id) => {
    setUsers(users.map(u => u.id === id ? { ...u, status: u.status === 'active' ? 'inactive' : 'active' } : u));
  };

  const filteredUsers = users.filter(u => 
    u.name.toLowerCase().includes(search.toLowerCase()) || 
    u.email.toLowerCase().includes(search.toLowerCase())
  );

  const groupedUsers = {};
  filteredUsers.forEach(user => {
    const role = user.roles[0];
    if (!groupedUsers[role]) groupedUsers[role] = [];
    groupedUsers[role].push(user);
  });

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-blue-900">User Management</h1>
        {availableRoles.length > 0 && (
          <button onClick={openAddModal} className="px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 font-medium">
            + Create Account
          </button>
        )}
      </div>

      <div className="mb-6">
        <input 
          type="text" placeholder="Search by name or email..." 
          className="border border-gray-300 rounded-lg px-4 py-2 w-72 focus:outline-none focus:ring-2 focus:ring-blue-900" 
          value={search} onChange={(e) => setSearch(e.target.value)} 
        />
      </div>

      <div className="space-y-6">
        {Object.entries(groupedUsers).map(([role, roleUsers]) => (
          <div key={role} className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            <div className="bg-gray-50 px-5 py-3 border-b border-gray-200 flex justify-between items-center">
              <h2 className="font-bold text-blue-900 text-lg flex items-center gap-2">
                <span className="text-blue-500">■</span> {role} <span className="text-sm font-normal text-gray-500">({roleUsers.length})</span>
              </h2>
            </div>

            <div className="overflow-x-auto">
              {/* Fixed table layout to ensure perfect column alignment across all blocks */}
              <table className="w-full text-sm table-fixed">
                <thead className="bg-white text-gray-500 border-b">
                  <tr>
                    <th className="px-5 py-3 text-left font-medium w-48">Name</th>
                    <th className="px-5 py-3 text-left font-medium w-48">Contact</th>
                    <th className="px-5 py-3 text-left font-medium w-32">Subject</th>
                    <th className="px-5 py-3 text-left font-medium w-32">Level</th>
                    <th className="px-5 py-3 text-left font-medium w-40">Shift</th>
                    <th className="px-5 py-3 text-left font-medium w-24">Status</th>
                    <th className="px-5 py-3 text-left font-medium w-48">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {roleUsers.map(user => (
                    <tr key={user.id} className="border-b last:border-0 hover:bg-gray-50">
                      <td className="px-5 py-3 font-medium text-gray-800 truncate">{user.name}</td>
                      <td className="px-5 py-3 truncate">
                        <div className="text-gray-600 truncate">{user.email}</div>
                        <div className="text-xs text-gray-400 truncate">{user.phone}</div>
                      </td>
                      
                      {/* These columns will now always be present. If no data, show a dash */}
                      <td className="px-5 py-3 text-blue-700 font-medium truncate">
                        {user.subject || <span className="text-gray-300">—</span>}
                      </td>
                      <td className="px-5 py-3 text-gray-600 truncate">
                        {user.level || <span className="text-gray-300">—</span>}
                      </td>
                      <td className="px-5 py-3 text-xs text-gray-600 truncate">
                        {user.shift || <span className="text-gray-300">—</span>}
                      </td>

                      <td className="px-5 py-3">
                        <span className={`inline-block w-16 text-center px-2 py-0.5 rounded-full text-xs font-medium ${user.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                          {user.status}
                        </span>
                      </td>
                      
                      {/* Fixed Action buttons layout */}
                      <td className="px-5 py-3">
                        <div className="flex items-center gap-3 font-medium">
                          <button onClick={() => openEditModal(user)} className="text-blue-600 hover:text-blue-800 w-8 text-left">Edit</button>
                          <button onClick={() => toggleStatus(user.id)} className="text-orange-500 hover:text-orange-700 w-20 text-left">
                            {user.status === 'active' ? 'Deactivate' : 'Activate'}
                          </button>
                          <button onClick={() => handleDelete(user.id)} className="text-red-500 hover:text-red-700 w-12 text-left">Delete</button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ))}
      </div>

      {/* --- ADD/EDIT USER MODAL (unchanged from previous) --- */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 overflow-y-auto py-10">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-md mx-4 p-6">
            <h2 className="text-xl font-bold text-blue-900 mb-4">
              {editingUser ? 'Edit Account' : 'Create New Account'}
            </h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Full Name *</label>
                <input type="text" className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-900 outline-none" value={form.name} onChange={(e) => setForm({...form, name: e.target.value})} />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email *</label>
                <input type="email" className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-900 outline-none" value={form.email} onChange={(e) => setForm({...form, email: e.target.value})} />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
                <input type="text" className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-900 outline-none" value={form.phone} onChange={(e) => setForm({...form, phone: e.target.value})} />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Account Role *</label>
                <select className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-900 outline-none" value={form.role} onChange={(e) => setForm({...form, role: e.target.value})}>
                  {availableRoles.map(role => <option key={role} value={role}>{role}</option>)}
                </select>
              </div>
              {form.role === 'Manager' && (
                <div className="bg-orange-50 p-3 rounded-lg border border-orange-200">
                  <label className="block text-sm font-medium text-orange-800 mb-1">Specific Manager Role *</label>
                  <select className="w-full border border-orange-300 rounded-lg px-3 py-2 bg-white" value={form.managerType} onChange={(e) => setForm({...form, managerType: e.target.value})}>
                    {managerTypes.map(type => <option key={type} value={type}>{type}</option>)}
                  </select>
                </div>
              )}
              {form.role === 'Teacher' && (
                <div className="bg-blue-50 p-3 rounded-lg border border-blue-200 space-y-3">
                  <p className="text-sm font-medium text-blue-900 border-b border-blue-200 pb-1">Teacher Details</p>
                  <div>
                    <label className="block text-xs font-medium text-blue-800 mb-1">Time Slot / Shift</label>
                    <select className="w-full border border-blue-300 rounded-lg px-3 py-2 bg-white text-sm" value={form.shift} onChange={(e) => setForm({...form, shift: e.target.value})}>
                      {shifts.map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-blue-800 mb-1">Subject</label>
                    <select className="w-full border border-blue-300 rounded-lg px-3 py-2 bg-white text-sm" value={form.subject} onChange={(e) => setForm({...form, subject: e.target.value})}>
                      {subjects.map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-blue-800 mb-1">Teaching Level</label>
                    <select className="w-full border border-blue-300 rounded-lg px-3 py-2 bg-white text-sm" value={form.level} onChange={(e) => setForm({...form, level: e.target.value})}>
                      {teachingLevels.map(l => <option key={l} value={l}>{l}</option>)}
                    </select>
                  </div>
                </div>
              )}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Account Status</label>
                <select className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-900 outline-none" value={form.status} onChange={(e) => setForm({...form, status: e.target.value})}>
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                </select>
              </div>
            </div>
            <div className="flex justify-end gap-3 mt-6">
              <button onClick={() => setShowModal(false)} className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50">Cancel</button>
              <button onClick={handleSave} className="px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600">
                {editingUser ? 'Save Changes' : 'Create Account'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}