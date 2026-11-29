// src/pages/director/DirectorDashboard.jsx
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApi } from '../../hooks/useApi';
import { managementService, financeService } from '../../services';
import toast from 'react-hot-toast';

// ─── MOCK FINANCIAL DATA ───
const mockFinancials = {
  revenue: 50000,
  expenses: 32000,
  lastMonthRevenue: 46296,
  lastMonthExpenses: 31000,
  targetRevenue: 55000,
  targetProfit: 20000,
  forecastRevenue: 58000,
  pendingReports: 5,
};

const mockMonthlyData = [
  { month: 'Jan', revenue: 38000, expenses: 28000, profit: 10000 },
  { month: 'Feb', revenue: 40000, expenses: 30000, profit: 10000 },
  { month: 'Mar', revenue: 42000, expenses: 32000, profit: 10000 },
  { month: 'Apr', revenue: 45000, expenses: 33000, profit: 12000 },
  { month: 'May', revenue: 43000, expenses: 31000, profit: 12000 },
  { month: 'Jun', revenue: 50000, expenses: 32000, profit: 18000 },
];

const mockTopManagerSubmissions = [
  { id: 1, title: 'Monthly Report – November 2026', period: 'November 2026', submittedBy: 'Mr. T. Manager', status: 'pending', submittedAt: '2 hours ago' },
  { id: 2, title: 'Q3 Budget Forecast', period: 'Q3 2026', submittedBy: 'Mr. T. Manager', status: 'pending', submittedAt: '1 day ago' },
];

export default function DirectorDashboard() {
  const navigate = useNavigate();
  const [currentDate, setCurrentDate] = useState('');
  const [newTodo, setNewTodo] = useState('');
  const [todos, setTodos] = useState([
    { id: 1, task: 'Review Q3 budget proposal from Finance', done: false },
    { id: 2, task: 'Approve new Math Teacher hiring request', done: false },
    { id: 3, task: 'Sign off on Library renovation milestone', done: false },
    { id: 4, task: 'Call back Mr. Heng – Grade 10 fee defaulter', done: false },
    { id: 5, task: 'Prepare for Board Meeting on 25 Jun', done: true },
  ]);
  const [chartRange, setChartRange] = useState('Month');
  const [submissions, setSubmissions] = useState(mockTopManagerSubmissions);

  const { data: goals, loading: goalsLoading } = useApi(
    () => managementService.getGoals(),
    { onError: () => toast.error('Failed to load goals') }
  );

  const { data: feeSummary, loading: feeLoading } = useApi(
    () => financeService.getFeeSummary(),
    { onError: () => toast.error('Failed to load fee summary') }
  );

  // GET /api/goals returns a page ({ content: [...] }), not a plain list
  const goalList = (Array.isArray(goals) ? goals : goals?.content || []).map((g) => {
    const target = Number(g.target) || 0;
    const current = Number(g.current) || 0;
    return {
      ...g,
      progress: g.progress ?? (target > 0 ? Math.min(100, Math.round((current / target) * 100)) : 0),
      managerName: typeof g.manager === 'object' && g.manager !== null
        ? (g.manager.fullName || [g.manager.firstName, g.manager.lastName].filter(Boolean).join(' ') || g.manager.username)
        : g.manager,
    };
  });

  useEffect(() => {
    const now = new Date();
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    setCurrentDate(now.toLocaleDateString('en-US', options));
  }, []);

  const addTodo = () => {
    if (!newTodo.trim()) return;
    setTodos([...todos, { id: Date.now(), task: newTodo.trim(), done: false }]);
    setNewTodo('');
    toast.success('✅ Task added');
  };

  const toggleTodo = (id) => setTodos(todos.map(t => (t.id === id ? { ...t, done: !t.done } : t)));
  const deleteTodo = (id) => setTodos(todos.filter(t => t.id !== id));

  const handleTodoKeyDown = (e) => {
    if (e.key === 'Enter') addTodo();
  };

  const profit = mockFinancials.revenue - mockFinancials.expenses;
  const profitMargin = Math.round((profit / mockFinancials.revenue) * 100);
  const revenueChange = ((mockFinancials.revenue - mockFinancials.lastMonthRevenue) / mockFinancials.lastMonthRevenue) * 100;
  const expenseChange = ((mockFinancials.expenses - mockFinancials.lastMonthExpenses) / mockFinancials.lastMonthExpenses) * 100;
  
  const onTrackGoals = 8;
  const totalGoals = 10;

  const kpis = [
    { label: 'Revenue', value: `$${mockFinancials.revenue.toLocaleString()}`, change: `↑ ${revenueChange.toFixed(1)}% vs last month`, trendUp: revenueChange >= 0, icon: '💵', color: 'border-green-500' },
    { label: 'Expenses', value: `$${mockFinancials.expenses.toLocaleString()}`, change: `${expenseChange >= 0 ? '↑' : '↓'} ${Math.abs(expenseChange).toFixed(1)}% vs last month`, trendUp: expenseChange < 0, icon: '💸', color: 'border-red-500' },
    { label: 'Profit', value: `$${profit.toLocaleString()}`, change: 'Revenue − Expenses', trendUp: profit >= 0, icon: '📈', color: 'border-blue-900' },
    { label: 'Profit Margin', value: `${profitMargin}%`, change: 'Profit ÷ Revenue × 100', trendUp: profitMargin >= 20, icon: '📊', color: 'border-purple-500' },
    { label: 'Goal Progress', value: `${onTrackGoals} / ${totalGoals}`, change: 'Goals on track', trendUp: onTrackGoals >= totalGoals * 0.7, icon: '🎯', color: 'border-orange-500' },
    { label: 'Pending Reports', value: mockFinancials.pendingReports, change: 'Waiting for review', trendUp: false, icon: '📨', color: 'border-yellow-500' },
  ];

  const chartData = chartRange === 'Month'
    ? mockMonthlyData
    : chartRange === 'Quarter'
      ? [{ month: 'Q1', revenue: 120000, expenses: 90000, profit: 30000 }, { month: 'Q2', revenue: 138000, expenses: 96000, profit: 42000 }]
      : [{ month: '2025', revenue: 508000, expenses: 380000, profit: 128000 }];

  const maxChartValue = Math.max(...chartData.map(d => Math.max(d.revenue, d.expenses, d.profit))) * 1.15;

  const handleApprove = (id) => {
    setSubmissions(submissions.map(s => (s.id === id ? { ...s, status: 'approved' } : s)));
    toast.success('✅ Submission approved');
  };

  const handleRequestRevision = (id) => {
    setSubmissions(submissions.map(s => (s.id === id ? { ...s, status: 'revision' } : s)));
    toast('📝 Revision requested');
  };

  return (
    <div>
      <div className="flex flex-wrap justify-between items-start mb-6">
        <div>
          <h1 className="text-2xl font-bold text-blue-900">👑 Director Home</h1>
          <p className="text-sm text-gray-500 mt-1">Welcome back! • {currentDate}</p>
        </div>
        <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">TODAY'S DATA</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-5 mb-8">
        {kpis.map((kpi, idx) => (
          <div key={idx} className={`bg-white rounded-xl p-5 shadow-sm border-t-4 ${kpi.color} hover:shadow-md transition-shadow`}>
            <div className="flex items-center justify-between">
              <span className="text-2xl">{kpi.icon}</span>
              <span className={`text-xs font-medium ${kpi.trendUp ? 'text-green-600' : 'text-red-600'}`}>{kpi.change}</span>
            </div>
            <div className="mt-2">
              <div className="text-xl font-bold text-blue-900">{kpi.value}</div>
              <div className="text-sm text-gray-500">{kpi.label}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap gap-3 mb-8">
        <button onClick={() => navigate('/director/goals')} className="px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors shadow-sm">+ Add Goal</button>
        <button onClick={() => navigate('/director/meetings')} className="px-4 py-2 border border-gray-300 text-blue-900 rounded-lg hover:bg-gray-50 transition-colors">+ Create Meeting</button>
        <button onClick={() => navigate('/director/roles')} className="px-4 py-2 border border-gray-300 text-blue-900 rounded-lg hover:bg-gray-50 transition-colors">+ Promote User</button>
        <button onClick={() => navigate('/director/reports')} className="px-4 py-2 border border-gray-300 text-blue-900 rounded-lg hover:bg-gray-50 transition-colors">📊 View Reports</button>
      </div>

      <div className="bg-white rounded-xl shadow-sm p-5 mb-8">
        <div className="flex flex-wrap justify-between items-center mb-4">
          <h2 className="text-lg font-semibold text-blue-900">💰 Profit & Margin</h2>
          <div className="flex gap-1">
            {['Month', 'Quarter', 'Year'].map(range => (
              <button key={range} onClick={() => setChartRange(range)} className={`px-3 py-1 text-sm rounded-lg transition-colors ${chartRange === range ? 'bg-blue-900 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}>{range}</button>
            ))}
          </div>
        </div>

        <div className="flex items-end h-56 gap-4 mb-4">
          {chartData.map((item, idx) => (
            <div key={idx} className="flex-1 flex flex-col items-center">
              <div className="flex gap-1 w-full justify-center items-end h-44">
                <div className="w-5 bg-green-500 rounded-t relative group" style={{ height: `${(item.revenue / maxChartValue) * 100}%` }}>
                  <div className="absolute -top-5 left-1/2 -translate-x-1/2 text-[10px] text-green-700 font-medium opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">${(item.revenue / 1000).toFixed(0)}k</div>
                </div>
                <div className="w-5 bg-red-400 rounded-t relative group" style={{ height: `${(item.expenses / maxChartValue) * 100}%` }}>
                  <div className="absolute -top-5 left-1/2 -translate-x-1/2 text-[10px] text-red-700 font-medium opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">${(item.expenses / 1000).toFixed(0)}k</div>
                </div>
                <div className="w-5 bg-blue-900 rounded-t relative group" style={{ height: `${(item.profit / maxChartValue) * 100}%` }}>
                  <div className="absolute -top-5 left-1/2 -translate-x-1/2 text-[10px] text-blue-900 font-medium opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">${(item.profit / 1000).toFixed(0)}k</div>
                </div>
              </div>
              <span className="text-xs mt-2 font-medium">{item.month}</span>
            </div>
          ))}
        </div>

        <div className="flex justify-center gap-6 text-sm">
          <span className="flex items-center gap-2"><span className="w-3 h-3 bg-green-500 rounded"></span> Revenue</span>
          <span className="flex items-center gap-2"><span className="w-3 h-3 bg-red-400 rounded"></span> Expenses</span>
          <span className="flex items-center gap-2"><span className="w-3 h-3 bg-blue-900 rounded"></span> Profit</span>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm p-5 mb-8">
        <h2 className="text-lg font-semibold text-blue-900 mb-4">🎯 Target vs Actual vs Forecast</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-blue-50 rounded-lg p-4 text-center">
            <div className="text-sm text-gray-500">Target Revenue</div>
            <div className="text-2xl font-bold text-blue-900">${mockFinancials.targetRevenue.toLocaleString()}</div>
          </div>
          <div className="bg-green-50 rounded-lg p-4 text-center">
            <div className="text-sm text-gray-500">Actual Revenue</div>
            <div className="text-2xl font-bold text-green-600">${mockFinancials.revenue.toLocaleString()}</div>
          </div>
          <div className="bg-orange-50 rounded-lg p-4 text-center">
            <div className="text-sm text-gray-500">Forecast Revenue</div>
            <div className="text-2xl font-bold text-orange-600">${mockFinancials.forecastRevenue.toLocaleString()}</div>
          </div>
        </div>

        <div className="mt-4">
          <div className="flex justify-between text-sm mb-1">
            <span className="text-gray-600">Achievement vs Target</span>
            <span className="font-medium">{Math.round((mockFinancials.revenue / mockFinancials.targetRevenue) * 100)}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3">
            <div className="bg-green-500 h-3 rounded-full" style={{ width: `${Math.min((mockFinancials.revenue / mockFinancials.targetRevenue) * 100, 100)}%` }}></div>
          </div>
        </div>

        <div className="mt-4 text-sm text-gray-600">
          Target Profit: <strong>${mockFinancials.targetProfit.toLocaleString()}</strong> • Actual Profit: <strong>${profit.toLocaleString()}</strong> • <span className="text-green-600 font-medium">{Math.round((profit / mockFinancials.targetProfit) * 100)}% achieved</span>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm p-5 mb-8">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-semibold text-blue-900">🔔 Top Manager Submissions</h2>
          <span className="text-sm text-gray-500">{submissions.filter(s => s.status === 'pending').length} pending</span>
        </div>

        {submissions.length === 0 ? (
          <p className="text-gray-400 text-center py-4">No submissions</p>
        ) : (
          <div className="space-y-3">
            {submissions.map(sub => (
              <div key={sub.id} className={`border rounded-lg p-4 ${sub.status === 'pending' ? 'border-yellow-200 bg-yellow-50' : sub.status === 'approved' ? 'border-green-200 bg-green-50' : 'border-orange-200 bg-orange-50'}`}>
                <div className="flex flex-wrap justify-between items-start gap-2 mb-2">
                  <div>
                    <h3 className="font-medium text-gray-800">{sub.title}</h3>
                    <p className="text-sm text-gray-500">From: {sub.submittedBy} • {sub.submittedAt}</p>
                  </div>
                  <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${sub.status === 'pending' ? 'bg-yellow-100 text-yellow-700' : sub.status === 'approved' ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-orange-700'}`}>
                    {sub.status === 'pending' ? 'Waiting for Review' : sub.status === 'approved' ? 'Approved' : 'Revision Requested'}
                  </span>
                </div>
                <div className="flex flex-wrap gap-2 mt-2">
                  <button onClick={() => toast('📄 Opening submission...')} className="px-3 py-1 text-sm bg-blue-900 text-white rounded-lg hover:bg-blue-800">View</button>
                  {sub.status === 'pending' && (
                    <>
                      <button onClick={() => handleApprove(sub.id)} className="px-3 py-1 text-sm bg-green-600 text-white rounded-lg hover:bg-green-700">Approve</button>
                      <button onClick={() => handleRequestRevision(sub.id)} className="px-3 py-1 text-sm bg-orange-500 text-white rounded-lg hover:bg-orange-600">Request Revision</button>
                      <button onClick={() => toast('💬 Comment added')} className="px-3 py-1 text-sm border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50">Comment</button>
                    </>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="bg-white rounded-xl shadow-sm p-5 mb-8">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-semibold text-blue-900">✅ Today's To-Do List</h2>
          <span className="text-sm text-gray-500">Completed: {todos.filter(t => t.done).length}/{todos.length}</span>
        </div>

        <div className="flex gap-2 mb-4">
          <input type="text" value={newTodo} onChange={(e) => setNewTodo(e.target.value)} onKeyDown={handleTodoKeyDown} placeholder="Add a new task..." className="flex-1 border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-900" />
          <button onClick={addTodo} className="px-5 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors font-medium">+ Add Task</button>
        </div>

        <div className="space-y-2">
          {todos.length === 0 ? (
            <p className="text-center text-gray-400 py-6 text-sm">No tasks yet. Add one above to get started.</p>
          ) : (
            todos.map((todo) => (
              <div key={todo.id} className="flex items-center gap-3 py-2 border-b last:border-0 group">
                <button onClick={() => toggleTodo(todo.id)} className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-all flex-shrink-0 ${todo.done ? 'bg-green-500 border-green-500 text-white' : 'border-gray-300 hover:border-blue-900'}`}>
                  {todo.done && '✓'}
                </button>
                <span className={`flex-1 ${todo.done ? 'line-through text-gray-400' : 'text-gray-700'}`}>{todo.task}</span>
                {todo.done && <span className="text-xs text-green-500">✓ Done</span>}
                <button onClick={() => deleteTodo(todo.id)} className="text-red-400 hover:text-red-600 text-sm opacity-0 group-hover:opacity-100 transition-opacity" title="Delete task">✕</button>
              </div>
            ))
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="bg-white rounded-xl shadow-sm p-5">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-semibold text-blue-900">🎯 Active Goals</h2>
            <button onClick={() => navigate('/director/goals')} className="text-sm text-orange-500 hover:underline">View All →</button>
          </div>
          {goalsLoading ? (
            <div className="text-center py-4 text-gray-400">Loading...</div>
          ) : goalList.length > 0 ? (
            goalList.slice(0, 3).map((goal, i) => (
              <div key={i} className="mb-4 last:mb-0">
                <div className="flex justify-between items-center mb-1">
                  <span className="font-medium">{goal.title}</span>
                  <span className="text-xs text-gray-400">{goal.progress || 0}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-blue-900 h-2 rounded-full transition-all" style={{ width: `${goal.progress || 0}%` }}></div>
                </div>
                {goal.managerName && <div className="text-xs text-gray-400 mt-1">Manager: {goal.managerName}</div>}
              </div>
            ))
          ) : (
            <div className="space-y-4">
              {[
                { title: 'Library Renovation', progress: 60, manager: 'Ms. Anna' },
                { title: 'Increase Enrollment by 10%', progress: 80, manager: 'Mr. Rudi' },
                { title: 'Reduce Unpaid Fees', progress: 65, manager: 'Finance Head' },
              ].map((goal, i) => (
                <div key={i}>
                  <div className="flex justify-between items-center mb-1">
                    <span className="font-medium">{goal.title}</span>
                    <span className="text-xs text-gray-400">{goal.progress}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-blue-900 h-2 rounded-full" style={{ width: `${goal.progress}%` }}></div>
                  </div>
                  <div className="text-xs text-gray-400 mt-1">Manager: {goal.manager}</div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="bg-white rounded-xl shadow-sm p-5">
          <h2 className="text-lg font-semibold text-blue-900 mb-4">💰 Fee Collection</h2>
          {feeLoading ? (
            <div className="text-center py-4 text-gray-400">Loading...</div>
          ) : (
            <>
              <div className="text-center py-4 mb-4">
                <div className="text-4xl font-bold text-blue-900">{feeSummary ? Math.round(feeSummary.collectionRate ?? 0) : 93}%</div>
                <p className="text-gray-500 mt-1">Collection Rate</p>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between py-2 border-b text-sm">
                  <span className="text-gray-500">Collected (MTD)</span>
                  <span className="font-bold text-green-600">${Number(feeSummary ? feeSummary.collected ?? 0 : 45000).toLocaleString()}</span>
                </div>
                <div className="flex justify-between py-2 border-b text-sm">
                  <span className="text-gray-500">Outstanding</span>
                  <span className="font-bold text-orange-600">${Number(feeSummary ? feeSummary.outstanding ?? 0 : 3200).toLocaleString()}</span>
                </div>
                <div className="flex justify-between py-2 text-sm">
                  <span className="text-gray-500">Defaulters</span>
                  <span className="font-bold text-red-600">{feeSummary ? (feeSummary.defaultersCount ?? feeSummary.defaulters ?? 0) : 12} students</span>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}