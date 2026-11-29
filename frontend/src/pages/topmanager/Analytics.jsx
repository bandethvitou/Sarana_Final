// src/pages/topmanager/Analytics.jsx
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import * as XLSX from 'xlsx';
import toast from 'react-hot-toast';

// --- MOCK DATA ---
const enrollmentData = {
  levels: [
    { name: 'Baby', current: 85, new: 8, dropouts: 2, net: 6, completionRate: 100 },
    { name: 'Kids', current: 520, new: 45, dropouts: 18, net: 27, completionRate: 80 },
    { name: 'Junior', current: 310, new: 28, dropouts: 12, net: 16, completionRate: 80 },
    { name: 'Senior', current: 335, new: 24, dropouts: 8, net: 16, completionRate: 75 },
  ]
};

const financialData = [
  { month: 'Jan', revenue: 38000, expenses: 28000, profit: 10000, margin: 26 },
  { month: 'Feb', revenue: 40000, expenses: 30000, profit: 10000, margin: 25 },
  { month: 'Mar', revenue: 42000, expenses: 32000, profit: 10000, margin: 24 },
  { month: 'Apr', revenue: 45000, expenses: 33000, profit: 12000, margin: 27 },
  { month: 'May', revenue: 43000, expenses: 31000, profit: 12000, margin: 28 },
  { month: 'Jun', revenue: 50000, expenses: 32000, profit: 18000, margin: 36 },
];

export default function Analytics() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');
  const [showGraphModal, setShowGraphModal] = useState(false);
  const [selectedGraph, setSelectedGraph] = useState('Profit vs Margin');

  const maxValue = Math.max(...financialData.map(d => Math.max(d.revenue, d.expenses, d.profit))) * 1.1;

  // --- EXCEL FUNCTIONS ---
  const handleExportExcel = () => {
    const ws = XLSX.utils.json_to_sheet(financialData);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Financial_Analytics');
    XLSX.writeFile(wb, `School_Analytics_${new Date().toISOString().slice(0,10)}.xlsx`);
    toast.success('📤 Excel exported successfully!');
  };

  const handleImportExcel = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const data = new Uint8Array(event.target.result);
        const workbook = XLSX.read(data, { type: 'array' });
        const sheet = workbook.Sheets[workbook.SheetNames[0]];
        const json = XLSX.utils.sheet_to_json(sheet);
        toast.success(`📥 Imported ${json.length} records from Excel!`);
        // In a real app, you would set the imported data to state here
      } catch (error) {
        toast.error('Error reading Excel file');
      }
    };
    reader.readAsArrayBuffer(file);
  };

  return (
    <div>
      {/* Header */}
      <div className="flex flex-wrap justify-between items-start mb-6">
        <div>
          <h1 className="text-2xl font-bold text-blue-900">📈 Analytics</h1>
          <p className="text-sm text-gray-500 mt-1">Enrollment & Financial Overview</p>
        </div>
        <div className="flex gap-2">
          <label className="px-4 py-2 bg-blue-900 text-white rounded-lg hover:bg-blue-800 cursor-pointer text-sm font-medium">
            📥 Import Excel
            <input type="file" accept=".xlsx, .xls" className="hidden" onChange={handleImportExcel} />
          </label>
          <button onClick={handleExportExcel} className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 text-sm font-medium">
            📤 Export Excel
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b mb-6">
        <button 
          className={`px-6 py-3 font-medium transition-colors ${activeTab === 'overview' ? 'text-blue-900 border-b-2 border-orange-500' : 'text-gray-500 hover:text-blue-900'}`}
          onClick={() => setActiveTab('overview')}
        >
          📊 Enrollment Overview
        </button>
        <button 
          className={`px-6 py-3 font-medium transition-colors ${activeTab === 'graphics' ? 'text-blue-900 border-b-2 border-orange-500' : 'text-gray-500 hover:text-blue-900'}`}
          onClick={() => setActiveTab('graphics')}
        >
          💰 Profit & Margin Graphics
        </button>
      </div>

      {/* --- TAB 1: OVERVIEW --- */}
      {activeTab === 'overview' && (
        <div className="bg-white rounded-xl shadow-sm p-5">
          <h2 className="text-lg font-semibold text-blue-900 mb-4">📊 Enrollment by Level</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 border-b">
                <tr>
                  <th className="px-4 py-3 text-left">Level</th>
                  <th className="px-4 py-3 text-right">Current</th>
                  <th className="px-4 py-3 text-right">New</th>
                  <th className="px-4 py-3 text-right">Dropouts</th>
                  <th className="px-4 py-3 text-right">Net</th>
                  <th className="px-4 py-3 text-left">Status</th>
                </tr>
              </thead>
              <tbody>
                {enrollmentData.levels.map((level, idx) => (
                  <tr key={idx} className="border-b hover:bg-gray-50">
                    <td className="px-4 py-3 font-medium">{level.name}</td>
                    <td className="px-4 py-3 text-right">{level.current}</td>
                    <td className="px-4 py-3 text-right text-green-600">+{level.new}</td>
                    <td className="px-4 py-3 text-right text-red-600">-{level.dropouts}</td>
                    <td className="px-4 py-3 text-right font-bold">{level.net}</td>
                    <td className="px-4 py-3">
                      {level.dropouts > 15 ? (
                        <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-700">⚠️ Alert</span>
                      ) : (
                        <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-700">✓ Stable</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* --- TAB 2: GRAPHICS --- */}
      {activeTab === 'graphics' && (
        <div className="space-y-6">
          
          {/* Controls */}
          <div className="flex justify-between items-center bg-white p-4 rounded-xl shadow-sm border border-gray-100">
            <div className="flex items-center gap-3">
              <span className="text-sm font-medium text-gray-700">Select View:</span>
              <select 
                className="border rounded-lg px-3 py-1.5 text-sm bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-900"
                value={selectedGraph}
                onChange={(e) => setSelectedGraph(e.target.value)}
              >
                <option>Profit vs Margin</option>
                <option>Revenue vs Expenses</option>
              </select>
            </div>
            <button onClick={() => setShowGraphModal(true)} className="px-4 py-2 bg-orange-500 text-white rounded-lg text-sm font-medium hover:bg-orange-600">
              + Add / Edit Graph
            </button>
          </div>

          {/* Chart Area */}
          <div className="bg-white rounded-xl shadow-sm p-5 border border-gray-100">
            <h2 className="text-lg font-semibold text-blue-900 mb-6">💰 {selectedGraph} (Year 2026)</h2>
            
            <div className="flex items-end h-64 gap-6 mb-4">
              {financialData.map((data, idx) => (
                <div key={idx} className="flex-1 flex flex-col items-center">
                  <div className="flex gap-2 w-full justify-center items-end h-48">
                    {selectedGraph === 'Revenue vs Expenses' ? (
                      <>
                        <div className="w-6 bg-blue-900 rounded-t relative group" style={{ height: `${(data.revenue / maxValue) * 100}%` }}>
                          <div className="absolute -top-6 left-1/2 -translate-x-1/2 text-xs text-blue-900 font-medium opacity-0 group-hover:opacity-100">${data.revenue/1000}k</div>
                        </div>
                        <div className="w-6 bg-red-400 rounded-t relative group" style={{ height: `${(data.expenses / maxValue) * 100}%` }}>
                          <div className="absolute -top-6 left-1/2 -translate-x-1/2 text-xs text-red-600 font-medium opacity-0 group-hover:opacity-100">${data.expenses/1000}k</div>
                        </div>
                      </>
                    ) : (
                      <>
                        <div className="w-6 bg-green-500 rounded-t relative group" style={{ height: `${(data.profit / maxValue) * 100}%` }}>
                          <div className="absolute -top-6 left-1/2 -translate-x-1/2 text-xs text-green-700 font-medium opacity-0 group-hover:opacity-100">${data.profit/1000}k</div>
                        </div>
                        <div className="w-6 bg-orange-500 rounded-t relative group" style={{ height: `${data.margin}%` }}>
                          <div className="absolute -top-6 left-1/2 -translate-x-1/2 text-xs text-orange-700 font-medium opacity-0 group-hover:opacity-100">{data.margin}%</div>
                        </div>
                      </>
                    )}
                  </div>
                  <span className="text-xs font-medium mt-2">{data.month}</span>
                </div>
              ))}
            </div>
            
            <div className="flex justify-center gap-6 text-sm">
              {selectedGraph === 'Revenue vs Expenses' ? (
                <>
                  <span className="flex items-center gap-2"><span className="w-3 h-3 bg-blue-900 rounded"></span> Revenue</span>
                  <span className="flex items-center gap-2"><span className="w-3 h-3 bg-red-400 rounded"></span> Expenses</span>
                </>
              ) : (
                <>
                  <span className="flex items-center gap-2"><span className="w-3 h-3 bg-green-500 rounded"></span> Profit ($)</span>
                  <span className="flex items-center gap-2"><span className="w-3 h-3 bg-orange-500 rounded"></span> Margin (%)</span>
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Add Graph Modal */}
      {showGraphModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-md mx-4 p-6">
            <h2 className="text-xl font-bold text-blue-900 mb-4">⚙️ Graph Settings</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Graph Type</label>
                <select 
                  className="w-full border rounded-lg px-4 py-2"
                  value={selectedGraph}
                  onChange={(e) => setSelectedGraph(e.target.value)}
                >
                  <option>Profit vs Margin</option>
                  <option>Revenue vs Expenses</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Time Period</label>
                <select className="w-full border rounded-lg px-4 py-2">
                  <option>Last 6 Months</option>
                  <option>This Year</option>
                  <option>Last Year</option>
                </select>
              </div>
            </div>
            <div className="flex justify-end gap-3 mt-6">
              <button onClick={() => setShowGraphModal(false)} className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50">Cancel</button>
              <button onClick={() => setShowGraphModal(false)} className="px-4 py-2 bg-blue-900 text-white rounded-lg hover:bg-blue-800">Apply</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}