// src/pages/teacher/ScoreEntry.jsx
import { useState } from 'react';
import toast from 'react-hot-toast';
import * as XLSX from 'xlsx';

// The structure of the scores
const scoreStructure = [
  { section: 'Assignment', activity: 'Homework', maxScore: 10 },
  { section: 'Assignment', activity: 'Group Work', maxScore: 10 },
  { section: 'Class Participation', activity: 'Attendance', maxScore: 10 },
  { section: 'Class Participation', activity: 'Activity', maxScore: 10 },
  { section: 'Test Section', activity: 'Multiple Choice', maxScore: 20 },
  { section: 'Test Section', activity: 'Theory/Coding', maxScore: 20 },
  { section: 'Test Section', activity: 'Practice', maxScore: 20 },
];

const monthsList = [
  'January', 'February', 'March', 'April', 'May', 'June', 
  'July', 'August', 'September', 'October', 'November', 'December'
];

// Mock Database organized by Class -> Subject -> Term -> Month
const mockDatabase = {
  'Grade 5B-Math': {
    'Term 1': {
      'June': [
        { id: 1, name: 'Sok Heng', scores: [8, 7, 9, 8, 15, 16, 14], comment: 'Good progress' },
        { id: 2, name: 'Srey Mom', scores: [9, 8, 10, 9, 18, 17, 15], comment: 'Excellent' },
        { id: 3, name: 'David', scores: [5, 4, 6, 5, 10, 12, 8], comment: 'Needs improvement' },
        { id: 4, name: 'Kim Chan', scores: [7, 6, 8, 7, 14, 13, 11], comment: 'Good' },
      ],
      'July': [
        { id: 1, name: 'Sok Heng', scores: [9, 9, 10, 9, 18, 18, 16], comment: 'Improved a lot' },
        { id: 2, name: 'Srey Mom', scores: [10, 9, 10, 10, 19, 18, 18], comment: 'Outstanding' },
        { id: 3, name: 'David', scores: [6, 5, 7, 6, 12, 14, 10], comment: 'Still struggling' },
        { id: 4, name: 'Kim Chan', scores: [8, 7, 9, 8, 16, 15, 13], comment: 'Very good' },
      ]
    }
  },
  'Grade 6A-Science': {
    'Term 1': {
      'June': [
        { id: 5, name: 'Mey Lin', scores: [10, 10, 10, 9, 19, 18, 19], comment: 'Excellent' },
        { id: 6, name: 'Pech Sopheak', scores: [7, 8, 9, 7, 14, 15, 12], comment: 'Good' },
      ]
    }
  }
};

// Get base students for a class (fallback if no scores exist for a month yet)
const getBaseStudentsForClass = (classSubjectKey) => {
  if (mockDatabase[classSubjectKey]) {
    const firstTerm = Object.keys(mockDatabase[classSubjectKey])[0];
    const firstMonth = Object.keys(mockDatabase[classSubjectKey][firstTerm])[0];
    // Return copies of the students with reset scores
    return mockDatabase[classSubjectKey][firstTerm][firstMonth].map(s => ({
      ...s,
      scores: [0, 0, 0, 0, 0, 0, 0],
      comment: ''
    }));
  }
  return [];
};

export default function ScoreEntry() {
  // Filter States
  const [selectedClass, setSelectedClass] = useState('Grade 5B');
  const [selectedSubject, setSelectedSubject] = useState('Math');
  const [selectedTerm, setSelectedTerm] = useState('Term 1');
  const [selectedMonth, setSelectedMonth] = useState('June');
  
  const dbKey = `${selectedClass}-${selectedSubject}`;
  
  // Initialize data
  const [scores, setScores] = useState(
    mockDatabase[dbKey]?.[selectedTerm]?.[selectedMonth] || getBaseStudentsForClass(dbKey)
  );

  // Handle Dropdown Changes
  const handleFilterChange = (type, value) => {
    let newClass = selectedClass;
    let newSubject = selectedSubject;
    let newTerm = selectedTerm;
    let newMonth = selectedMonth;

    if (type === 'class') { setSelectedClass(value); newClass = value; }
    if (type === 'subject') { setSelectedSubject(value); newSubject = value; }
    if (type === 'term') { setSelectedTerm(value); newTerm = value; }
    if (type === 'month') { setSelectedMonth(value); newMonth = value; }

    const newDbKey = `${newClass}-${newSubject}`;
    const existingData = mockDatabase[newDbKey]?.[newTerm]?.[newMonth];
    
    if (existingData) {
      setScores(existingData.map(s => ({ ...s, scores: [...s.scores] })));
    } else {
      // If no data exists for this month, load empty score sheets for the class
      setScores(getBaseStudentsForClass(newDbKey));
    }
  };

  const getScoreColor = (score, max) => {
    const percentage = (score / max) * 100;
    if (percentage >= 70) return 'bg-green-100 text-green-700 border-green-200';
    if (percentage >= 50) return 'bg-yellow-100 text-yellow-700 border-yellow-200';
    return 'bg-red-100 text-red-700 border-red-200';
  };

  const calculateTotal = (student) => {
    return student.scores.reduce((sum, s) => sum + s, 0);
  };

  const handleScoreChange = (studentId, activityIndex, value) => {
    const numValue = parseFloat(value) || 0;
    const maxScore = scoreStructure[activityIndex].maxScore;
    const validValue = Math.min(Math.max(numValue, 0), maxScore);
    
    setScores(scores.map(s =>
      s.id === studentId ? {
        ...s,
        scores: s.scores.map((score, idx) => idx === activityIndex ? validValue : score)
      } : s
    ));
  };

  const handleCommentChange = (studentId, value) => {
    setScores(scores.map(s => s.id === studentId ? { ...s, comment: value } : s));
  };

  const handleSave = () => {
    // Save to mock DB
    if (!mockDatabase[dbKey]) mockDatabase[dbKey] = {};
    if (!mockDatabase[dbKey][selectedTerm]) mockDatabase[dbKey][selectedTerm] = {};
    mockDatabase[dbKey][selectedTerm][selectedMonth] = scores;

    toast.success(`✅ Scores saved for ${selectedClass} - ${selectedSubject} (${selectedTerm} - ${selectedMonth})!`);
  };

  const exportToExcel = () => {
    if (scores.length === 0) return toast.error('No data to export');
    
    const data = scores.map(s => ({
      Student: s.name,
      ...scoreStructure.reduce((acc, act, idx) => ({ ...acc, [act.activity]: s.scores[idx] }), {}),
      Total: calculateTotal(s),
      Comment: s.comment
    }));
    const ws = XLSX.utils.json_to_sheet(data);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Scores');
    XLSX.writeFile(wb, `Scores_${selectedClass}_${selectedSubject}_${selectedTerm}_${selectedMonth}.xlsx`);
    toast.success('📊 Excel exported!');
  };

  return (
    <div>
      <h1 className="text-2xl font-bold text-blue-900 mb-6">📊 Score Entry</h1>

      {/* Filters Section */}
      <div className="bg-white rounded-xl shadow-sm p-5 mb-6">
        <div className="flex flex-wrap gap-4 items-end">
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Class</label>
            <select 
              className="border rounded-lg px-4 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-blue-900 font-medium"
              value={selectedClass}
              onChange={(e) => handleFilterChange('class', e.target.value)}
            >
              <option>Grade 5B</option>
              <option>Grade 6A</option>
              <option>Grade 5A</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Subject</label>
            <select 
              className="border rounded-lg px-4 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-blue-900 font-medium"
              value={selectedSubject}
              onChange={(e) => handleFilterChange('subject', e.target.value)}
            >
              <option>Math</option>
              <option>Science</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Term</label>
            <select 
              className="border rounded-lg px-4 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-blue-900 font-medium"
              value={selectedTerm}
              onChange={(e) => handleFilterChange('term', e.target.value)}
            >
              <option>Term 1</option>
              <option>Term 2</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Month</label>
            <select 
              className="border rounded-lg px-4 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-blue-900 font-medium"
              value={selectedMonth}
              onChange={(e) => handleFilterChange('month', e.target.value)}
            >
              {monthsList.map(m => <option key={m} value={m}>{m}</option>)}
            </select>
          </div>

          <div className="flex gap-2 ml-auto">
            <button onClick={exportToExcel} className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 font-medium transition-colors">
              📤 Export Excel
            </button>
          </div>
        </div>
      </div>

      {/* Score Table */}
      <div className="bg-white rounded-xl shadow-sm overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 border-b">
            <tr>
              <th className="px-3 py-3 text-left sticky left-0 bg-gray-50 min-w-[120px] font-bold text-gray-700">Student</th>
              {scoreStructure.map((act, idx) => (
                <th key={idx} className="px-3 py-3 text-center min-w-[80px]">
                  <div className="text-[10px] font-medium text-gray-500 uppercase">{act.section}</div>
                  <div className="text-xs font-bold text-blue-900">{act.activity}</div>
                  <div className="text-[10px] text-gray-400">/{act.maxScore}</div>
                </th>
              ))}
              <th className="px-3 py-3 text-center font-bold text-blue-900">Total</th>
              <th className="px-3 py-3 text-left min-w-[150px] font-bold text-gray-700">Comment</th>
            </tr>
          </thead>
          <tbody>
            {scores.length === 0 ? (
              <tr>
                <td colSpan={10} className="text-center py-12 text-gray-400">
                  No students found for {selectedClass} - {selectedSubject}.
                </td>
              </tr>
            ) : (
              scores.map((student) => {
                const total = calculateTotal(student);
                return (
                  <tr key={student.id} className="border-t hover:bg-gray-50 transition-colors">
                    <td className="px-3 py-3 font-medium sticky left-0 bg-white">{student.name}</td>
                    {student.scores.map((score, idx) => (
                      <td key={idx} className="px-3 py-2 text-center">
                        <input
                          type="number"
                          value={score}
                          onChange={(e) => handleScoreChange(student.id, idx, e.target.value)}
                          className={`w-16 text-center border rounded-lg px-2 py-1 focus:ring-2 focus:ring-blue-900 outline-none transition-colors ${getScoreColor(score, scoreStructure[idx].maxScore)}`}
                          min="0"
                          max={scoreStructure[idx].maxScore}
                        />
                      </td>
                    ))}
                    <td className="px-3 py-2 text-center font-bold text-lg text-blue-900">{total}</td>
                    <td className="px-3 py-2">
                      <input
                        type="text"
                        value={student.comment}
                        onChange={(e) => handleCommentChange(student.id, e.target.value)}
                        className="w-full border rounded-lg px-3 py-1.5 text-sm focus:ring-2 focus:ring-blue-900 outline-none"
                        placeholder="Add comment..."
                      />
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* Action Button */}
      <div className="mt-6 flex justify-end">
        <button 
          onClick={handleSave} 
          className="px-8 py-3 bg-orange-500 text-white rounded-lg hover:bg-orange-600 font-bold text-lg shadow-md transition-transform transform hover:-translate-y-0.5"
        >
          💾 Save Changes
        </button>
      </div>
    </div>
  );
}