// src/pages/Meetings.jsx
import { useState } from 'react';
import toast from 'react-hot-toast';

// Internal staff for autocomplete suggestions
const availableStaff = [
  { email: 'john@nis.edu', name: 'Mr. John', position: 'Teacher', role: 'Academic' },
  { email: 'anna@nis.edu', name: 'Ms. Anna', position: 'Manager of Action', role: 'Operations' },
  { email: 'rudi@nis.edu', name: 'Mr. Rudi', position: 'Manager of Education', role: 'Academic' },
  { email: 'linda@nis.edu', name: 'Ms. Linda', position: 'HR Admin', role: 'HR' },
  { email: 'mike@nis.edu', name: 'Mr. Mike', position: 'Finance Admin', role: 'Finance' },
];

// Reusable Email Bubble Component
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
  
  const [form, setForm] = useState({
    title: '', description: '', date: '', time: '', room: '', requirement: 'None'
  });

  // Email States
  const [toEmails, setToEmails] = useState([]);
  const [ccEmails, setCcEmails] = useState([]);
  const [bccEmails, setBccEmails] = useState([]);
  
  // Input States & Dropdown
  const [currentInput, setCurrentInput] = useState({ type: 'to', value: '' });
  const [showDropdown, setShowDropdown] = useState(false);
  const [showCcBcc, setShowCcBcc] = useState(false);

  // Handle typing an email and pressing Enter or Comma
  const handleEmailKeyDown = (e) => {
    if (['Enter', ',', ' '].includes(e.key)) {
      e.preventDefault();
      const email = currentInput.value.trim().replace(',', '');
      if (!email) return;

      // Simple email validation
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        toast.error('Please enter a valid email address');
        return;
      }

      addEmail(email);
    }
  };

  const addEmail = (email) => {
    const type = currentInput.type;
    const setter = type === 'to' ? setToEmails : type === 'cc' ? setCcEmails : setBccEmails;
    const currentList = type === 'to' ? toEmails : type === 'cc' ? ccEmails : bccEmails;

    if (!currentList.includes(email)) {
      setter([...currentList, email]);
    }
    setCurrentInput({ ...currentInput, value: '' });
    setShowDropdown(false);
  };

  const removeEmail = (email, type) => {
    const setter = type === 'to' ? setToEmails : type === 'cc' ? setCcEmails : setBccEmails;
    const currentList = type === 'to' ? toEmails : type === 'cc' ? ccEmails : bccEmails;
    setter(currentList.filter(e => e !== email));
  };

  const handleCreate = () => {
    if (!form.title || !form.date) {
      toast.error('Title and Date are required');
      return;
    }

    const newMeeting = { 
      id: Date.now(), 
      ...form, 
      status: 'upcoming',
      attendees: toEmails.map(email => {
        const staff = availableStaff.find(s => s.email === email);
        return { 
          email, 
          name: staff ? staff.name : email.split('@')[0], 
          position: staff ? staff.position : 'External Guest', 
          role: staff ? staff.role : 'Guest',
          status: 'Pending' 
        };
      })
    };

    setMeetings([newMeeting, ...meetings]);
    setShowModal(false);
    // Reset form
    setForm({ title: '', description: '', date: '', time: '', room: '', requirement: 'None' });
    setToEmails([]); setCcEmails([]); setBccEmails([]); setShowCcBcc(false);
    toast.success('Meeting created & emails sent!');
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-blue-900">📅 Meetings</h1>
        <button onClick={() => setShowModal(true)} className="px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600">
          + Create Meeting
        </button>
      </div>

      {/* Display Meetings */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {meetings.map(meeting => (
          <div key={meeting.id} className="bg-white rounded-xl shadow-sm p-5 border-l-4 border-blue-900">
            <h3 className="font-bold text-blue-900 text-lg">{meeting.title}</h3>
            <p className="text-sm text-gray-500 mb-2">{meeting.date} at {meeting.time} • {meeting.room}</p>
            <p className="text-sm text-gray-600 mb-3 bg-gray-50 p-2 rounded">{meeting.description}</p>
            
            <div className="mt-3 pt-3 border-t">
              <p className="text-xs font-bold text-gray-500 mb-2">ATTENDEES ({meeting.attendees.length}):</p>
              <div className="space-y-2">
                {meeting.attendees.map((person, idx) => (
                  <div key={idx} className="flex justify-between items-center bg-gray-50 p-2 rounded text-sm">
                    <div>
                      <span className="font-medium text-gray-800">{person.name}</span>
                      <span className="text-xs text-gray-500 block">{person.email} • {person.position}</span>
                    </div>
                    <span className="text-orange-500 font-medium text-xs">Pending</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
        {meetings.length === 0 && (
          <div className="text-gray-400 bg-white p-6 rounded-xl shadow-sm text-center col-span-2">
            No meetings scheduled. Click "+ Create Meeting" to start.
          </div>
        )}
      </div>

      {/* CREATE MEETING MODAL */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 overflow-y-auto py-10">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-2xl mx-4 p-6">
            <h2 className="text-xl font-bold text-blue-900 mb-4">Create Meeting</h2>
            
            <div className="space-y-4">
              {/* Title & Details */}
              <input type="text" placeholder="Meeting Title" className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-900 outline-none" value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} />
              <textarea placeholder="Description / Agenda..." rows="2" className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-900 outline-none" value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} />

              <div className="grid grid-cols-2 gap-3">
                <input type="date" className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-900 outline-none" value={form.date} onChange={e => setForm({ ...form, date: e.target.value })} />
                <input type="time" className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-900 outline-none" value={form.time} onChange={e => setForm({ ...form, time: e.target.value })} />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <input type="text" placeholder="Room / Location" className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-900 outline-none" value={form.room} onChange={e => setForm({ ...form, room: e.target.value })} />
                <select className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-900 outline-none bg-white" value={form.requirement} onChange={e => setForm({ ...form, requirement: e.target.value })}>
                  <option value="None">None (No Equipment)</option>
                  <option value="Laptop">Laptop</option>
                  <option value="Desktop">Desktop</option>
                  <option value="Notebook">Notebook</option>
                  <option value="Book">Book</option>
                </select>
              </div>

              {/* EMAIL STYLE INPUT */}
              <div className="border rounded-lg border-gray-300 overflow-visible">
                
                {/* To Field */}
                <div className="flex items-start p-3 border-b border-gray-200 bg-white rounded-t-lg relative">
                  <span className="text-sm font-medium text-gray-500 mt-1 w-12">To</span>
                  <div className="flex-1 flex flex-wrap gap-2">
                    {toEmails.map(email => <EmailBubble key={email} email={email} onRemove={(e) => removeEmail(e, 'to')} />)}
                    
                    <div className="relative flex-1 min-w-[150px]">
                      <input
                        type="text"
                        autoComplete="off"
                        placeholder={toEmails.length === 0 ? "Type @ to search or enter email..." : ""}
                        className="w-full outline-none text-sm mt-1"
                        value={currentInput.type === 'to' ? currentInput.value : ''}
                        onChange={(e) => { setCurrentInput({ type: 'to', value: e.target.value }); setShowDropdown(true); }}
                        onKeyDown={handleEmailKeyDown}
                        onFocus={() => setShowDropdown(true)}
                      />
                      
                      {/* Dropdown for 'To' */}
                      {showDropdown && currentInput.type === 'to' && (
                        <div className="absolute z-10 w-full mt-2 bg-white border border-gray-200 rounded-lg shadow-xl max-h-40 overflow-y-auto">
                          {availableStaff.filter(s => s.name.toLowerCase().includes(currentInput.value.toLowerCase()) || s.email.toLowerCase().includes(currentInput.value.toLowerCase())).map(staff => (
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

                {/* Cc Field (Toggle) */}
                {showCcBcc && (
                  <div className="flex items-center p-3 border-b border-gray-200 bg-white">
                    <span className="text-sm font-medium text-gray-500 w-12">Cc</span>
                    <div className="flex-1 flex flex-wrap gap-2">
                      {ccEmails.map(email => <EmailBubble key={email} email={email} onRemove={(e) => removeEmail(e, 'cc')} />)}
                      <input
                        type="text"
                        autoComplete="off"
                        className="flex-1 outline-none text-sm"
                        value={currentInput.type === 'cc' ? currentInput.value : ''}
                        onChange={(e) => setCurrentInput({ type: 'cc', value: e.target.value })}
                        onKeyDown={handleEmailKeyDown}
                        placeholder="Add Cc..."
                      />
                    </div>
                  </div>
                )}

                {/* Bcc Field (Toggle) */}
                {showCcBcc && (
                  <div className="flex items-center p-3 bg-white rounded-b-lg">
                    <span className="text-sm font-medium text-gray-500 w-12">Bcc</span>
                    <div className="flex-1 flex flex-wrap gap-2">
                      {bccEmails.map(email => <EmailBubble key={email} email={email} onRemove={(e) => removeEmail(e, 'bcc')} />)}
                      <input
                        type="text"
                        autoComplete="off"
                        className="flex-1 outline-none text-sm"
                        value={currentInput.type === 'bcc' ? currentInput.value : ''}
                        onChange={(e) => setCurrentInput({ type: 'bcc', value: e.target.value })}
                        onKeyDown={handleEmailKeyDown}
                        placeholder="Add Bcc..."
                      />
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="flex justify-end gap-3 mt-6 border-t pt-4">
              <button onClick={() => setShowModal(false)} className="px-4 py-2 border rounded-lg text-gray-700 hover:bg-gray-50">Cancel</button>
              <button onClick={handleCreate} className="px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600">Create & Notify</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}