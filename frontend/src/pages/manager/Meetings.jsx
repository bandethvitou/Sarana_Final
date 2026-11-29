// src/pages/manager/Meetings.jsx
import { useState } from 'react';
import toast from 'react-hot-toast';

// Mock team members for autocomplete
const availableStaff = [
  { email: 'john@nis.edu', name: 'Mr. John', position: 'Teacher', role: 'Academic' },
  { email: 'siti@nis.edu', name: 'Ms. Siti', position: 'Staff', role: 'Operations' },
  { email: 'budi@nis.edu', name: 'Mr. Budi', position: 'Staff', role: 'Operations' },
];

const EmailBubble = ({ email, onRemove }) => (
  <div className="flex items-center gap-1 bg-blue-100 text-blue-800 text-sm px-2 py-1 rounded-full">
    <span className="w-5 h-5 bg-blue-500 text-white rounded-full flex items-center justify-center text-xs">👤</span>
    <span className="truncate max-w-[200px]">{email}</span>
    <button onClick={() => onRemove(email)} className="text-blue-500 hover:text-blue-900 ml-1 font-bold text-lg leading-none">&times;</button>
  </div>
);

export default function Meetings() {
  const [meetings, setMeetings] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ title: '', description: '', date: '', time: '', room: '', requirement: 'None' });

  const [toEmails, setToEmails] = useState([]);
  const [ccEmails, setCcEmails] = useState([]);
  const [bccEmails, setBccEmails] = useState([]);
  
  const [currentInput, setCurrentInput] = useState({ type: 'to', value: '' });
  const [showDropdown, setShowDropdown] = useState(false);
  const [showCcBcc, setShowCcBcc] = useState(false);

  const handleEmailKeyDown = (e) => {
    if (['Enter', ',', ' '].includes(e.key)) {
      e.preventDefault();
      const email = currentInput.value.trim().replace(',', '');
      if (!email) return;
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { toast.error('Invalid email'); return; }
      addEmail(email);
    }
  };

  const addEmail = (email) => {
    const type = currentInput.type;
    if (type === 'to' && !toEmails.includes(email)) setToEmails([...toEmails, email]);
    if (type === 'cc' && !ccEmails.includes(email)) setCcEmails([...ccEmails, email]);
    if (type === 'bcc' && !bccEmails.includes(email)) setBccEmails([...bccEmails, email]);
    setCurrentInput({ ...currentInput, value: '' });
    setShowDropdown(false);
  };

  const removeEmail = (email, type) => {
    if (type === 'to') setToEmails(toEmails.filter(e => e !== email));
    if (type === 'cc') setCcEmails(ccEmails.filter(e => e !== email));
    if (type === 'bcc') setBccEmails(bccEmails.filter(e => e !== email));
  };

  const handleCreate = () => {
    if (!form.title || !form.date) { toast.error('Title and Date required'); return; }
    const newMeeting = { id: Date.now(), ...form, status: 'upcoming', attendees: toEmails };
    setMeetings([newMeeting, ...meetings]);
    setShowModal(false);
    setForm({ title: '', description: '', date: '', time: '', room: '', requirement: 'None' });
    setToEmails([]); setCcEmails([]); setBccEmails([]);
    toast.success('Meeting created & emails sent!');
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-blue-900">Meetings</h1>
        <button onClick={() => setShowModal(true)} className="px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600">
          + Create Meeting
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm p-5">
        {meetings.length === 0 ? <p className="text-gray-400">No upcoming meetings</p> : meetings.map(m => (
          <div key={m.id} className="border-b pb-3 mb-3 last:border-0">
            <h3 className="font-bold text-blue-900">{m.title}</h3>
            <p className="text-sm text-gray-500">{m.date} at {m.time} • {m.room}</p>
          </div>
        ))}
      </div>

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 overflow-y-auto py-10">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-2xl mx-4 p-6">
            <h2 className="text-xl font-bold text-blue-900 mb-4">Create Meeting</h2>
            
            <div className="space-y-4">
              <input type="text" placeholder="Meeting Title" className="w-full border rounded-lg px-4 py-2" value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} />
              <textarea placeholder="Description..." rows="2" className="w-full border rounded-lg px-4 py-2" value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} />

              <div className="grid grid-cols-2 gap-3">
                <input type="date" className="w-full border rounded-lg px-4 py-2" value={form.date} onChange={e => setForm({ ...form, date: e.target.value })} />
                <input type="time" className="w-full border rounded-lg px-4 py-2" value={form.time} onChange={e => setForm({ ...form, time: e.target.value })} />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <input type="text" placeholder="Room / Location" className="w-full border rounded-lg px-4 py-2" value={form.room} onChange={e => setForm({ ...form, room: e.target.value })} />
                <select className="w-full border rounded-lg px-4 py-2 bg-white" value={form.requirement} onChange={e => setForm({ ...form, requirement: e.target.value })}>
                  <option value="None">None</option>
                  <option value="Laptop">Laptop</option>
                  <option value="Desktop">Desktop</option>
                  <option value="Notebook">Notebook</option>
                  <option value="Book">Book</option>
                </select>
              </div>

              {/* Email Style Input */}
              <div className="border rounded-lg border-gray-300">
                <div className="flex items-start p-3 border-b border-gray-200 relative">
                  <span className="text-sm font-medium text-gray-500 mt-1 w-12">To</span>
                  <div className="flex-1 flex flex-wrap gap-2">
                    {toEmails.map(email => <EmailBubble key={email} email={email} onRemove={(e) => removeEmail(e, 'to')} />)}
                    <div className="relative flex-1 min-w-[150px]">
                      <input type="text" autoComplete="off" placeholder="Type @ to search..." className="w-full outline-none text-sm mt-1" value={currentInput.type === 'to' ? currentInput.value : ''} onChange={(e) => { setCurrentInput({ type: 'to', value: e.target.value }); setShowDropdown(true); }} onKeyDown={handleEmailKeyDown} onFocus={() => setShowDropdown(true)} />
                      {showDropdown && currentInput.type === 'to' && (
                        <div className="absolute z-10 w-full mt-2 bg-white border border-gray-200 rounded-lg shadow-xl max-h-40 overflow-y-auto">
                          {availableStaff.filter(s => s.email.includes(currentInput.value) || s.name.toLowerCase().includes(currentInput.value.toLowerCase())).map(staff => (
                            <div key={staff.email} onClick={() => addEmail(staff.email)} className="p-2 hover:bg-blue-50 cursor-pointer text-sm">
                              <div className="font-medium">{staff.name}</div>
                              <div className="text-xs text-gray-500">{staff.email}</div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                  <button onClick={() => setShowCcBcc(!showCcBcc)} className="text-sm text-gray-500 hover:text-blue-900 font-medium ml-2 mt-1">Cc Bcc</button>
                </div>
                {showCcBcc && (
                  <div className="flex items-center p-3 border-b border-gray-200">
                    <span className="text-sm font-medium text-gray-500 w-12">Cc</span>
                    <div className="flex-1 flex flex-wrap gap-2">
                      {ccEmails.map(email => <EmailBubble key={email} email={email} onRemove={(e) => removeEmail(e, 'cc')} />)}
                      <input type="text" className="flex-1 outline-none text-sm" value={currentInput.type === 'cc' ? currentInput.value : ''} onChange={(e) => setCurrentInput({ type: 'cc', value: e.target.value })} onKeyDown={handleEmailKeyDown} placeholder="Add Cc..." />
                    </div>
                  </div>
                )}
                {showCcBcc && (
                  <div className="flex items-center p-3">
                    <span className="text-sm font-medium text-gray-500 w-12">Bcc</span>
                    <div className="flex-1 flex flex-wrap gap-2">
                      {bccEmails.map(email => <EmailBubble key={email} email={email} onRemove={(e) => removeEmail(e, 'bcc')} />)}
                      <input type="text" className="flex-1 outline-none text-sm" value={currentInput.type === 'bcc' ? currentInput.value : ''} onChange={(e) => setCurrentInput({ type: 'bcc', value: e.target.value })} onKeyDown={handleEmailKeyDown} placeholder="Add Bcc..." />
                    </div>
                  </div>
                )}
              </div>
            </div>
            <div className="flex justify-end gap-3 mt-6 pt-4 border-t">
              <button onClick={() => setShowModal(false)} className="px-4 py-2 border rounded-lg text-gray-700 hover:bg-gray-50">Cancel</button>
              <button onClick={handleCreate} className="px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600">Create & Notify</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}