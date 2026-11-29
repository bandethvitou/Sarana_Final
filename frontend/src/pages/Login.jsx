// src/pages/Login.jsx
// Two-panel login card: form on one side, welcome panel on the other.
// Colors follow the app theme (blue-900 + orange-500).
// Sign Up is only for Parent and Student accounts (the backend enforces this too).
import { useState } from 'react';
import { useNavigate, Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

const inputClass =
  'w-full bg-gray-100 border border-transparent rounded-full px-5 py-3 text-sm ' +
  'focus:outline-none focus:bg-white focus:border-blue-900 focus:ring-2 focus:ring-blue-900/20 transition-all';
const labelClass = 'block text-xs font-bold tracking-wider text-gray-700 uppercase mb-2';
const primaryBtn =
  'w-full py-3 rounded-full text-white font-semibold shadow-md transition-all ' +
  'bg-gradient-to-r from-orange-500 to-orange-400 hover:from-orange-600 hover:to-orange-500 ' +
  'disabled:opacity-50 disabled:cursor-not-allowed';

const SIGNUP_ROLES = [
  { value: 'PARENT', label: 'Parent', icon: '👪' },
  { value: 'STUDENT', label: 'Student', icon: '🎓' },
];

export default function Login() {
  const navigate = useNavigate();
  const { login, register, user } = useAuth();

  const [mode, setMode] = useState('signin'); // 'signin' | 'signup'
  const [loading, setLoading] = useState(false);

  // Sign in
  const [email, setEmail] = useState(() => {
    try { return localStorage.getItem('rememberEmail') || ''; } catch { return ''; }
  });
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(() => {
    try { return !!localStorage.getItem('rememberEmail'); } catch { return false; }
  });

  // Sign up
  const [form, setForm] = useState({
    firstName: '', lastName: '', email: '', phone: '', password: '', confirm: '', role: 'PARENT',
  });
  const setField = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  if (user && user.role) {
    return <Navigate to={`/${user.role}`} replace />;
  }

  const handleSignIn = async (e) => {
    e.preventDefault();
    if (!email || !password) return toast.error('Enter email and password');
    setLoading(true);
    const result = await login(email, password);
    setLoading(false);
    if (result.success) {
      try {
        if (remember) localStorage.setItem('rememberEmail', email.trim());
        else localStorage.removeItem('rememberEmail');
      } catch { /* storage blocked: ignore */ }
      toast.success(`Welcome, ${result.user.name}!`);
      navigate(`/${result.user.role}`, { replace: true });
    } else {
      toast.error(result.error || 'Invalid email or password');
    }
  };

  const handleSignUp = async (e) => {
    e.preventDefault();
    if (form.password !== form.confirm) return toast.error('Passwords do not match');
    if (form.password.length < 6) return toast.error('Password must be at least 6 characters');
    setLoading(true);
    const result = await register(form);
    setLoading(false);
    if (result.success) {
      toast.success(`Account created. Welcome, ${result.user.name}!`);
      navigate(`/${result.user.role}`, { replace: true });
    } else {
      toast.error(result.error || 'Sign up failed');
    }
  };

  const isSignUp = mode === 'signup';

  const welcomePanel = (
    <div className="relative flex flex-col items-center justify-center text-center text-white px-8 py-12 md:py-0 bg-gradient-to-br from-blue-900 via-blue-800 to-blue-700 overflow-hidden">
      {/* soft decoration */}
      <div className="absolute -top-16 -right-16 w-56 h-56 rounded-full bg-orange-500/20" />
      <div className="absolute -bottom-20 -left-10 w-64 h-64 rounded-full bg-white/5" />
      <div className="relative">
        <div className="text-5xl mb-4">🏫</div>
        {isSignUp ? (
          <>
            <h2 className="text-3xl font-extrabold mb-3">Welcome back!</h2>
            <p className="text-blue-100 mb-6">Already have an account?</p>
            <button
              type="button"
              onClick={() => setMode('signin')}
              className="px-8 py-2.5 rounded-full border-2 border-white/80 text-white font-semibold hover:bg-white hover:text-blue-900 transition-all"
            >
              Sign In
            </button>
          </>
        ) : (
          <>
            <h2 className="text-3xl font-extrabold mb-3">Welcome to NIS</h2>
            <p className="text-blue-100 mb-1">Don&apos;t have an account?</p>
            <p className="text-blue-200 text-xs mb-6">Sign up is for parents and students</p>
            <button
              type="button"
              onClick={() => setMode('signup')}
              className="px-8 py-2.5 rounded-full border-2 border-white/80 text-white font-semibold hover:bg-white hover:text-blue-900 transition-all"
            >
              Sign Up
            </button>
          </>
        )}
      </div>
    </div>
  );

  const signInForm = (
    <div className="px-8 sm:px-12 py-10 flex flex-col justify-center">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-light text-blue-900">Sign In</h1>
        <span className="w-10 h-1 rounded-full bg-orange-500" />
      </div>

      <form onSubmit={handleSignIn} className="space-y-5">
        <div>
          <label htmlFor="login-email" className={labelClass}>Email</label>
          <input
            id="login-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={inputClass}
            placeholder="e.g. director@nis.edu"
            autoComplete="username"
            required
          />
        </div>
        <div>
          <label htmlFor="login-password" className={labelClass}>Password</label>
          <input
            id="login-password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className={inputClass}
            placeholder="Password"
            autoComplete="current-password"
            required
          />
        </div>

        <button type="submit" disabled={loading} className={primaryBtn}>
          {loading ? 'Signing in...' : 'Sign In'}
        </button>

        <div className="flex items-center justify-between text-sm">
          <label className="flex items-center gap-2 cursor-pointer text-orange-500 font-medium">
            <input
              type="checkbox"
              checked={remember}
              onChange={(e) => setRemember(e.target.checked)}
              className="w-4 h-4 accent-orange-500"
            />
            Remember Me
          </label>
          <button
            type="button"
            onClick={() => toast('Please contact the school office to reset your password.', { icon: '🔑' })}
            className="text-gray-500 hover:text-blue-900"
          >
            Forgot Password
          </button>
        </div>
      </form>
    </div>
  );

  const signUpForm = (
    <div className="px-8 sm:px-12 py-8 flex flex-col justify-center">
      <div className="flex items-center justify-between mb-5">
        <h1 className="text-3xl font-light text-blue-900">Sign Up</h1>
        <span className="w-10 h-1 rounded-full bg-orange-500" />
      </div>

      <form onSubmit={handleSignUp} className="space-y-4">
        <div>
          <span className={labelClass}>I am a</span>
          <div className="grid grid-cols-2 gap-3">
            {SIGNUP_ROLES.map((r) => (
              <button
                key={r.value}
                type="button"
                onClick={() => setForm((f) => ({ ...f, role: r.value }))}
                className={`py-2.5 rounded-full text-sm font-semibold border-2 transition-all ${
                  form.role === r.value
                    ? 'bg-blue-900 border-blue-900 text-white'
                    : 'bg-white border-gray-200 text-gray-600 hover:border-blue-900'
                }`}
              >
                {r.icon} {r.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label htmlFor="su-first" className={labelClass}>First name</label>
            <input id="su-first" value={form.firstName} onChange={setField('firstName')} className={inputClass} required />
          </div>
          <div>
            <label htmlFor="su-last" className={labelClass}>Last name</label>
            <input id="su-last" value={form.lastName} onChange={setField('lastName')} className={inputClass} required />
          </div>
        </div>
        <div>
          <label htmlFor="su-email" className={labelClass}>Email</label>
          <input id="su-email" type="email" value={form.email} onChange={setField('email')} className={inputClass} autoComplete="email" maxLength={50} required />
        </div>
        <div>
          <label htmlFor="su-phone" className={labelClass}>Phone (optional)</label>
          <input id="su-phone" type="tel" value={form.phone} onChange={setField('phone')} className={inputClass} maxLength={20} />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label htmlFor="su-pass" className={labelClass}>Password</label>
            <input id="su-pass" type="password" value={form.password} onChange={setField('password')} className={inputClass} autoComplete="new-password" minLength={6} required />
          </div>
          <div>
            <label htmlFor="su-confirm" className={labelClass}>Confirm</label>
            <input id="su-confirm" type="password" value={form.confirm} onChange={setField('confirm')} className={inputClass} autoComplete="new-password" required />
          </div>
        </div>

        <button type="submit" disabled={loading} className={primaryBtn}>
          {loading ? 'Creating account...' : `Create ${form.role === 'PARENT' ? 'Parent' : 'Student'} Account`}
        </button>
        <p className="text-xs text-gray-400 text-center">
          Staff accounts are created by the Director.
        </p>
      </form>
    </div>
  );

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 px-4 py-10">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-blue-900 tracking-wide">NIS School ERP</h1>
        <p className="text-gray-500 mt-1 text-sm">Welcome back to the management system</p>
      </div>

      <div className="w-full max-w-4xl bg-white rounded-2xl shadow-2xl overflow-hidden grid md:grid-cols-2 md:min-h-[460px]">
        {isSignUp ? (
          <>
            {welcomePanel}
            {signUpForm}
          </>
        ) : (
          <>
            {signInForm}
            {welcomePanel}
          </>
        )}
      </div>
    </div>
  );
}
