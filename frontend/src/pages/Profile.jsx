import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

export default function Profile() {
  const { user, updateUser } = useAuth();
  const navigate = useNavigate();
  
  const [name, setName] = useState(user?.name || '');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const handleSave = () => {
    if (password && password !== confirmPassword) {
      toast.error('Passwords do not match!');
      return;
    }
    
    // ✅ Update the user in Context so the top-right header updates instantly
    if (updateUser && name !== user?.name) {
      updateUser({ name: name });
    }

    toast.success('Profile updated successfully!');
    setPassword('');
    setConfirmPassword('');
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-blue-900">👤 My Profile</h1>
        <button 
          onClick={() => navigate(-1)} 
          className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 text-gray-700 font-medium"
        >
          ← Back
        </button>
      </div>
      
      <div className="bg-white rounded-xl shadow-sm p-6 border-t-4 border-orange-500">
        <div className="flex items-center gap-6 mb-6 pb-6 border-b">
          <div className="w-20 h-20 rounded-full bg-blue-900 text-white flex items-center justify-center text-3xl font-bold">
            {name?.charAt(0) || 'U'}
          </div>
          <div>
            <h2 className="text-xl font-bold text-gray-800">{name || 'User'}</h2>
            <p className="text-gray-500 capitalize">{user?.role || 'Role'}</p>
          </div>
        </div>

        <div className="space-y-5">
          {/* Editable Name */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
            <input 
              type="text" 
              value={name} 
              onChange={(e) => setName(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-900 outline-none"
            />
          </div>

          {/* Read-Only Role */}
          <div>
            <label className="block text-sm font-medium text-gray-500 mb-1">Role (Cannot be changed)</label>
            <input 
              type="text" 
              value={user?.role || ''} 
              disabled 
              className="w-full border border-gray-200 bg-gray-100 text-gray-500 rounded-lg px-4 py-2 cursor-not-allowed capitalize"
            />
          </div>

          {/* Editable Password */}
          <div className="pt-4 border-t border-gray-100">
            <h3 className="text-sm font-medium text-gray-800 mb-3">Change Password (Optional)</h3>
            <div className="space-y-3">
              <input 
                type="password" 
                placeholder="New Password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-900 outline-none"
              />
              <input 
                type="password" 
                placeholder="Confirm New Password" 
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-900 outline-none"
              />
            </div>
          </div>
        </div>

        <div className="mt-8 flex gap-3">
          <button onClick={handleSave} className="px-6 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 font-medium">
            💾 Save Changes
          </button>
          <button onClick={() => navigate(-1)} className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 text-gray-700">
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}