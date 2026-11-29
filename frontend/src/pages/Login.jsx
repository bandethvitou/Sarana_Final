// src/pages/Login.jsx
import { useState, useEffect } from 'react';
import { useNavigate, Navigate } from 'react-router-dom'; // ✅ Added Navigate
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

export default function Login() {
  const navigate = useNavigate();
  const { login, user } = useAuth();
  
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // If a valid user is already logged in, move them to their dashboard
    if (user && user.role) {
      navigate(`/${user.role}`, { replace: true });
    }
  }, [user, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !password) return toast.error('Enter email and password');
    
    setLoading(true);
    const result = await login(email, password);
    
    if (result.success) {
      toast.success(`Welcome, ${result.user.name}!`);
      navigate(`/${result.user.role}`, { replace: true });
    } else {
      toast.error(result.error || 'Invalid credentials');
      setLoading(false);
    }
  };

  // ✅ FIX: Instead of returning null (which causes a blank white screen), 
  // we redirect them safely to their dashboard.
  if (user && user.role) {
    return <Navigate to={`/${user.role}`} replace />;
  }

  return (
    <div className="min-h-screen flex flex-col bg-gray-100">
      <header className="bg-blue-900 text-white py-10 px-4 text-center shadow-md">
        <h1 className="text-3xl font-bold tracking-wide">NIS School ERP</h1>
        <p className="text-blue-200 mt-2 text-sm">Welcome back to the management system</p>
      </header>

      <div className="flex-1 flex items-center justify-center p-4">
        <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8 border-t-4 border-orange-500">
          <h2 className="text-2xl font-semibold text-blue-900 mb-6 text-center">Sign In</h2>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
              <input 
                type="email" 
                value={email} 
                onChange={(e) => setEmail(e.target.value)} 
                className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-900 transition-all" 
                placeholder="e.g. director@nis.edu"
                required 
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
              <input 
                type="password" 
                value={password} 
                onChange={(e) => setPassword(e.target.value)} 
                className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-900 transition-all" 
                placeholder="••••••••"
                required 
              />
            </div>
            
            <button 
              type="submit" 
              disabled={loading} 
              className="w-full py-3 mt-4 bg-orange-500 hover:bg-orange-600 text-white font-semibold rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-sm"
            >
              {loading ? 'Signing in...' : 'Sign In'}
            </button>
          </form>
          
          <div className="mt-8 pt-6 border-t border-gray-100 text-center">
            <p className="text-xs text-gray-400">
              Test Accounts:<br/>
              director@nis.edu / director123<br/>
              teacher@nis.edu / teacher123
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}