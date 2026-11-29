// src/pages/reception/EnrollStudent.jsx
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../../services';
import toast from 'react-hot-toast';

export default function EnrollStudent() {
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState({});
  const [receipt, setReceipt] = useState(null);

  const [form, setForm] = useState({
    studentName: '',
    dob: '',
    gender: 'MALE',
    level: 'GRADE_1',
    parentName: '',
    phone: '',
    email: '',
    feeAmount: '',
    feeType: 'Tuition',
    paymentMethod: 'CASH', // Default to exact backend enum
    transactionId: '',
  });

  const levelOptions = [
    { value: 'PRESCHOOL', label: 'Preschool' },
    { value: 'KINDERGARTEN', label: 'Kindergarten' },
    { value: 'GRADE_1', label: 'Grade 1' },
    { value: 'GRADE_2', label: 'Grade 2' },
    { value: 'GRADE_3', label: 'Grade 3' },
    { value: 'GRADE_4', label: 'Grade 4' },
    { value: 'GRADE_5', label: 'Grade 5' },
    { value: 'GRADE_6', label: 'Grade 6' },
    { value: 'GRADE_7', label: 'Grade 7' },
    { value: 'GRADE_8', label: 'Grade 8' },
    { value: 'GRADE_9', label: 'Grade 9' },
    { value: 'GRADE_10', label: 'Grade 10' },
    { value: 'GRADE_11', label: 'Grade 11' },
    { value: 'GRADE_12', label: 'Grade 12' },
  ];

  const feeTypes = ['Tuition', 'Transport', 'Library', 'Lab', 'Activity'];

  // EXACT MATCH FOR BACKEND PAYMENT ENUMS
  const paymentMethods = [
    { value: 'CASH', label: 'Cash' },
    { value: 'BANK_TRANSFER', label: 'Bank Transfer' },
    { value: 'ONLINE_PAYMENT', label: 'Online Payment' },
    { value: 'CREDIT_CARD', label: 'Credit Card' },
    { value: 'DEBIT_CARD', label: 'Debit Card' },
    { value: 'MOBILE_MONEY', label: 'Mobile Money' },
    { value: 'PAYPAL', label: 'PayPal' },
    { value: 'CHEQUE', label: 'Cheque' },
  ];

  const validateForm = () => {
    const newErrors = {};
    if (!form.studentName.trim()) newErrors.studentName = 'Student name is required';
    if (!form.dob) newErrors.dob = 'Date of birth is required';
    if (!form.parentName.trim()) newErrors.parentName = 'Parent name is required';
    if (!form.phone.trim()) newErrors.phone = 'Phone is required';
    if (!form.feeAmount || parseFloat(form.feeAmount) <= 0) newErrors.feeAmount = 'Fee amount must be greater than 0';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = async () => {
    if (!validateForm()) return;
    setSubmitting(true);
    try {
      const payload = {
        studentName: form.studentName.trim(),
        dob: form.dob,
        gender: form.gender, 
        level: form.level, 
        parentName: form.parentName.trim(),
        phone: form.phone.trim(),
        email: form.email.trim() || undefined,
        feeAmount: parseFloat(form.feeAmount),
        feeType: form.feeType,
        paymentMethod: form.paymentMethod, // Now sends exactly "CASH", "ONLINE_PAYMENT", etc.
        transactionId: form.transactionId.trim() || undefined,
      };

      const response = await api.post('/reception/enrollments', payload);

      if (response?.data?.success) {
        const data = response.data.data;
        toast.success(`✅ Enrolled! Receipt: ${data.receiptNumber}`);
        setReceipt(data);
      } else {
        toast.error(response?.data?.message || 'Enrollment failed');
      }
    } catch (err) {
      const msg = err.response?.data?.message || err.message || 'Enrollment failed';
      toast.error(msg);
    } finally {
      setSubmitting(false);
    }
  };

  const handleReset = () => {
    setReceipt(null);
    setErrors({});
    setForm({
      studentName: '',
      dob: '',
      gender: 'MALE',
      level: 'GRADE_1',
      parentName: '',
      phone: '',
      email: '',
      feeAmount: '',
      feeType: 'Tuition',
      paymentMethod: 'CASH',
      transactionId: '',
    });
  };

  if (receipt) {
    return (
      <div>
        <h1 className="text-2xl font-bold text-blue-900 mb-6">🆕 Enroll Student</h1>
        <div className="bg-white rounded-xl shadow-sm p-6 max-w-2xl">
          <div className="text-center mb-6">
            <div className="text-6xl mb-4">✅</div>
            <h2 className="text-xl font-bold text-green-600">Enrollment Successful!</h2>
            <p className="text-gray-500 mt-1">Student enrolled and payment recorded.</p>
          </div>

          <div className="bg-gray-50 rounded-lg p-4 space-y-2 text-sm">
            <div className="flex justify-between"><span className="text-gray-500">Receipt Number:</span><span className="font-mono font-bold text-blue-900">{receipt.receiptNumber}</span></div>
            <div className="flex justify-between"><span className="text-gray-500">Student ID:</span><span className="font-medium">#{receipt.studentId}</span></div>
            <div className="flex justify-between"><span className="text-gray-500">Enrollment ID:</span><span className="font-medium">#{receipt.enrollmentId}</span></div>
            <div className="flex justify-between"><span className="text-gray-500">Fee ID:</span><span className="font-medium">#{receipt.feeId}</span></div>
          </div>

          <div className="flex flex-wrap gap-3 mt-6 justify-end">
            <button onClick={handleReset} className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50">
              + Enroll Another
            </button>
            <button onClick={() => navigate('/reception')} className="px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600">
              Back to Reception
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-2xl font-bold text-blue-900 mb-6">🆕 Enroll Student</h1>

      <div className="bg-white rounded-xl shadow-sm p-6 max-w-3xl">
        {/* Student Information */}
        <h2 className="text-lg font-semibold text-blue-900 mb-4 border-b pb-2">👤 Student Information</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Student Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              name="studentName"
              value={form.studentName}
              onChange={handleChange}
              className={`w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-900 ${errors.studentName ? 'border-red-500' : 'border-gray-300'}`}
              placeholder="Full name"
            />
            {errors.studentName && <p className="text-red-500 text-xs mt-1">{errors.studentName}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Date of Birth <span className="text-red-500">*</span>
            </label>
            <input
              type="date"
              name="dob"
              value={form.dob}
              onChange={handleChange}
              className={`w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-900 ${errors.dob ? 'border-red-500' : 'border-gray-300'}`}
            />
            {errors.dob && <p className="text-red-500 text-xs mt-1">{errors.dob}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Gender</label>
            <select
              name="gender"
              value={form.gender}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-900"
            >
              <option value="MALE">Male</option>
              <option value="FEMALE">Female</option>
              <option value="OTHER">Other</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Level / Grade</label>
            <select
              name="level"
              value={form.level}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-900"
            >
              {levelOptions.map(opt => (
                <option key={opt.value} value={opt.value}>{opt.label}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Parent Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              name="parentName"
              value={form.parentName}
              onChange={handleChange}
              className={`w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-900 ${errors.parentName ? 'border-red-500' : 'border-gray-300'}`}
              placeholder="Full name"
            />
            {errors.parentName && <p className="text-red-500 text-xs mt-1">{errors.parentName}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Phone <span className="text-red-500">*</span>
            </label>
            <input
              type="tel"
              name="phone"
              value={form.phone}
              onChange={handleChange}
              className={`w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-900 ${errors.phone ? 'border-red-500' : 'border-gray-300'}`}
              placeholder="012-345-678"
            />
            {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
          </div>

          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-1">Email (optional)</label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-900"
              placeholder="parent@email.com"
            />
          </div>
        </div>

        {/* Payment */}
        <h2 className="text-lg font-semibold text-blue-900 mb-4 border-b pb-2">💰 Fee & Payment</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Fee Amount ($) <span className="text-red-500">*</span>
            </label>
            <input
              type="number"
              name="feeAmount"
              value={form.feeAmount}
              onChange={handleChange}
              className={`w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-900 ${errors.feeAmount ? 'border-red-500' : 'border-gray-300'}`}
              placeholder="e.g., 500"
            />
            {errors.feeAmount && <p className="text-red-500 text-xs mt-1">{errors.feeAmount}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Fee Type</label>
            <select
              name="feeType"
              value={form.feeType}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-900"
            >
              {feeTypes.map(f => <option key={f}>{f}</option>)}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Payment Method</label>
            <select
              name="paymentMethod"
              value={form.paymentMethod}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-900"
            >
              {paymentMethods.map(m => (
                <option key={m.value} value={m.value}>{m.label}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Transaction ID (optional)</label>
            <input
              type="text"
              name="transactionId"
              value={form.transactionId}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-900"
              placeholder="e.g., TXN123456"
            />
          </div>
        </div>

        {/* Actions */}
        <div className="flex justify-end gap-3 mt-6 pt-4 border-t">
          <button
            onClick={() => navigate('/reception')}
            className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            disabled={submitting}
            className="px-6 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {submitting ? 'Enrolling...' : 'Enroll & Take Payment'}
          </button>
        </div>
      </div>
    </div>
  );
}