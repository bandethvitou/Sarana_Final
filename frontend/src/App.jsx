// src/App.jsx
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';

// GLOBAL PAGES
import NotificationsInbox from './pages/NotificationsInbox';
import Messages from './pages/Messages'; 
import Profile from './pages/Profile'; 
import Login from './pages/Login';
import Settings from './pages/Settings';
import Meetings from './pages/Meetings';

// LAYOUTS
import DirectorLayout from './layouts/DirectorLayout';
import TopManagerLayout from './layouts/TopManagerLayout';
import ManagerLayout from './layouts/ManagerLayout';
import OfficeLayout from './layouts/OfficeLayout';
import TeacherLayout from './layouts/TeacherLayout';
import StudentLayout from './layouts/StudentLayout';
import ParentLayout from './layouts/ParentLayout';

// DIRECTOR PAGES
import DirectorHome from './pages/director/DirectorDashboard';
import UserManagement from './pages/UserManagement';
import Roles from './pages/Roles';
import Goals from './pages/Goals';
import Tasks from './pages/Tasks';
import Bills from './pages/Bills';
import DirectorReports from './pages/Reports';
import Logs from './pages/Logs';

// TOP MANAGER PAGES
import TopManagerHome from './pages/topmanager/TopManagerDashboard';
import TopManagerAnalytics from './pages/topmanager/Analytics'; 
import TopManagerTestMonth from './pages/topmanager/TestMonth'; 
import Managers from './pages/topmanager/Managers';
import StaffRequests from './pages/topmanager/StaffRequests'; 
import PendingReviews from './pages/topmanager/PendingReviews';
import TopManagerMeetings from './pages/topmanager/Meetings';

// MANAGER PAGES
import ManagerHome from './pages/manager/ManagerDashboard';
import MyTeam from './pages/manager/MyTeam';
import LeaveRequests from './pages/manager/LeaveRequests';
import HiringRequests from './pages/manager/HiringRequests';
import Proposals from './pages/manager/Proposals';
import StaffReports from './pages/manager/StaffReports';
import MyReports from './pages/manager/MyReports';
import ManagerMeetings from './pages/manager/Meetings';

// RECEPTION PAGES
import ReceptionHome from './pages/reception/ReceptionHome';
import ReceptionDashboard from './pages/reception/ReceptionDashboard';
import EnrollStudent from './pages/reception/EnrollStudent';
import StudentCheckIn from './pages/reception/StudentCheckIn';
import VisitorLog from './pages/reception/VisitorLog';
import ContactDirectory from './pages/reception/ContactDirectory';
import ReceptionMeetings from './pages/reception/ReceptionMeetings';
import DailyReport from './pages/reception/DailyReport';
import ReceptionRequests from './pages/reception/Requests';

// TEACHER PAGES
import TeacherHome from './pages/teacher/TeacherHome';
import TeacherDashboard from './pages/teacher/TeacherDashboard';
import LessonPlans from './pages/teacher/LessonPlans';
import MySchedule from './pages/teacher/MySchedule';
import TeacherAttendance from './pages/teacher/Attendance';
import ScoreEntry from './pages/teacher/ScoreEntry';
import TeacherHomework from './pages/teacher/Homework';
import TeacherAtRiskStudents from './pages/teacher/AtRiskStudents';
import TeacherReports from './pages/teacher/Reports';

// STUDENT PAGES
import StudentHome from './pages/student/StudentHome';
import StudentDashboard from './pages/student/StudentDashboard';
import MyScores from './pages/student/MyScores';
import MyAttendance from './pages/student/MyAttendance';
import StudentHomework from './pages/student/Homework';
import StudentCalendar from './pages/student/Calendar';
import Gallery from './pages/student/Gallery';
import StudentReports from './pages/student/Reports';

// PARENT PAGES
import ParentHome from './pages/parent/ParentHome';
import ParentDashboard from './pages/parent/ParentDashboard';
import MyChildren from './pages/parent/MyChildren';
import ParentScores from './pages/parent/Scores';
import ParentAttendance from './pages/parent/Attendance';
import ParentHomework from './pages/parent/Homework';
import ParentFees from './pages/parent/Fees';
import ParentReports from './pages/parent/Reports';
import ParentEvents from './pages/parent/Events';

// --- 1. PROTECTED ROUTE ---
function ProtectedRoute({ children, allowedRoles }) {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) return <div className="flex h-screen items-center justify-center text-xl font-bold text-blue-900">Loading...</div>;

  if (!user) {
    const path = location.pathname;
    const roleMap = {
      '/teacher': 'teacher', '/student': 'student', '/parent': 'parent',
      '/reception': 'reception', '/manager': 'manager', '/top-manager': 'top-manager', '/director': 'director',
    };
    let matchedRole = 'director';
    for (const [route, role] of Object.entries(roleMap)) {
      if (path.startsWith(route)) { matchedRole = role; break; }
    }
    return <Navigate to={`/login/${matchedRole}`} replace />;
  }

  if (allowedRoles && allowedRoles.length > 0 && !allowedRoles.includes(user.role)) {
    return <Navigate to={`/${user.role}`} replace />;
  }

  return children;
}

// --- 2. ROLE BASED LAYOUT ---
function RoleBasedLayout({ children }) {
  const { user } = useAuth();
  if (!user) return null;

  if (user.role === 'director') return <DirectorLayout>{children}</DirectorLayout>;
  if (user.role === 'top-manager') return <TopManagerLayout>{children}</TopManagerLayout>;
  if (user.role === 'manager') return <ManagerLayout>{children}</ManagerLayout>;
  if (user.role === 'reception') return <OfficeLayout role="reception">{children}</OfficeLayout>;
  if (user.role === 'teacher') return <TeacherLayout>{children}</TeacherLayout>;
  if (user.role === 'student') return <StudentLayout>{children}</StudentLayout>;
  if (user.role === 'parent') return <ParentLayout>{children}</ParentLayout>;
  
  return <Navigate to="/login" replace />;
}

// --- 3. APP ROUTER ---
export default function App() {
  return (
    <Router>
      <AuthProvider>
        <Routes>
          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="/login" element={<Login />} />
          <Route path="/login/:role" element={<Login />} />

          {/* ✅ GLOBAL ROUTES */}
          <Route path="/profile" element={<ProtectedRoute><RoleBasedLayout><Profile /></RoleBasedLayout></ProtectedRoute>} />
          <Route path="/settings" element={<ProtectedRoute><RoleBasedLayout><Settings /></RoleBasedLayout></ProtectedRoute>} />
          <Route path="/notifications" element={<ProtectedRoute><RoleBasedLayout><NotificationsInbox /></RoleBasedLayout></ProtectedRoute>} />
          <Route path="/messages" element={<ProtectedRoute><RoleBasedLayout><Messages /></RoleBasedLayout></ProtectedRoute>} />

          {/* --- DIRECTOR --- */}
          <Route path="/director" element={<ProtectedRoute allowedRoles={['director']}><RoleBasedLayout><DirectorHome /></RoleBasedLayout></ProtectedRoute>} />
          <Route path="/director/users" element={<ProtectedRoute allowedRoles={['director']}><RoleBasedLayout><UserManagement /></RoleBasedLayout></ProtectedRoute>} />
          <Route path="/director/roles" element={<ProtectedRoute allowedRoles={['director']}><RoleBasedLayout><Roles /></RoleBasedLayout></ProtectedRoute>} />
          <Route path="/director/goals" element={<ProtectedRoute allowedRoles={['director']}><RoleBasedLayout><Goals /></RoleBasedLayout></ProtectedRoute>} />
          <Route path="/director/tasks" element={<ProtectedRoute allowedRoles={['director']}><RoleBasedLayout><Tasks /></RoleBasedLayout></ProtectedRoute>} />
          <Route path="/director/meetings" element={<ProtectedRoute allowedRoles={['director']}><RoleBasedLayout><Meetings /></RoleBasedLayout></ProtectedRoute>} />
          <Route path="/director/bills" element={<ProtectedRoute allowedRoles={['director']}><RoleBasedLayout><Bills /></RoleBasedLayout></ProtectedRoute>} />
          <Route path="/director/reports" element={<ProtectedRoute allowedRoles={['director']}><RoleBasedLayout><DirectorReports /></RoleBasedLayout></ProtectedRoute>} />
          <Route path="/director/logs" element={<ProtectedRoute allowedRoles={['director']}><RoleBasedLayout><Logs /></RoleBasedLayout></ProtectedRoute>} />
          <Route path="/director/settings" element={<ProtectedRoute allowedRoles={['director']}><RoleBasedLayout><Settings /></RoleBasedLayout></ProtectedRoute>} />

          {/* --- TOP MANAGER --- */}
          <Route path="/top-manager" element={<ProtectedRoute allowedRoles={['top-manager']}><RoleBasedLayout><TopManagerHome /></RoleBasedLayout></ProtectedRoute>} />
          <Route path="/top-manager/analytics" element={<ProtectedRoute allowedRoles={['top-manager']}><RoleBasedLayout><TopManagerAnalytics /></RoleBasedLayout></ProtectedRoute>} />
          <Route path="/top-manager/test-month" element={<ProtectedRoute allowedRoles={['top-manager']}><RoleBasedLayout><TopManagerTestMonth /></RoleBasedLayout></ProtectedRoute>} />
          <Route path="/top-manager/managers" element={<ProtectedRoute allowedRoles={['top-manager']}><RoleBasedLayout><Managers /></RoleBasedLayout></ProtectedRoute>} />
          <Route path="/top-manager/staff-requests" element={<ProtectedRoute allowedRoles={['top-manager']}><RoleBasedLayout><StaffRequests /></RoleBasedLayout></ProtectedRoute>} />
          <Route path="/top-manager/reviews" element={<ProtectedRoute allowedRoles={['top-manager']}><RoleBasedLayout><PendingReviews /></RoleBasedLayout></ProtectedRoute>} />
          <Route path="/top-manager/meetings" element={<ProtectedRoute allowedRoles={['top-manager']}><RoleBasedLayout><TopManagerMeetings /></RoleBasedLayout></ProtectedRoute>} />
          <Route path="/top-manager/settings" element={<ProtectedRoute allowedRoles={['top-manager']}><RoleBasedLayout><Settings /></RoleBasedLayout></ProtectedRoute>} />

          {/* --- MANAGER --- */}
          <Route path="/manager" element={<ProtectedRoute allowedRoles={['manager']}><RoleBasedLayout><ManagerHome /></RoleBasedLayout></ProtectedRoute>} />
          <Route path="/manager/team" element={<ProtectedRoute allowedRoles={['manager']}><RoleBasedLayout><MyTeam /></RoleBasedLayout></ProtectedRoute>} />
          <Route path="/manager/leaves" element={<ProtectedRoute allowedRoles={['manager']}><RoleBasedLayout><LeaveRequests /></RoleBasedLayout></ProtectedRoute>} />
          <Route path="/manager/hiring" element={<ProtectedRoute allowedRoles={['manager']}><RoleBasedLayout><HiringRequests /></RoleBasedLayout></ProtectedRoute>} />
          <Route path="/manager/proposals" element={<ProtectedRoute allowedRoles={['manager']}><RoleBasedLayout><Proposals /></RoleBasedLayout></ProtectedRoute>} />
          <Route path="/manager/staff-reports" element={<ProtectedRoute allowedRoles={['manager']}><RoleBasedLayout><StaffReports /></RoleBasedLayout></ProtectedRoute>} />
          <Route path="/manager/reports" element={<ProtectedRoute allowedRoles={['manager']}><RoleBasedLayout><MyReports /></RoleBasedLayout></ProtectedRoute>} />
          <Route path="/manager/meetings" element={<ProtectedRoute allowedRoles={['manager']}><RoleBasedLayout><ManagerMeetings /></RoleBasedLayout></ProtectedRoute>} />
          <Route path="/manager/settings" element={<ProtectedRoute allowedRoles={['manager']}><RoleBasedLayout><Settings /></RoleBasedLayout></ProtectedRoute>} />

          {/* --- RECEPTION --- */}
          <Route path="/reception" element={<ProtectedRoute allowedRoles={['reception']}><RoleBasedLayout><ReceptionHome /></RoleBasedLayout></ProtectedRoute>} />
          <Route path="/reception/dashboard" element={<ProtectedRoute allowedRoles={['reception']}><RoleBasedLayout><ReceptionDashboard /></RoleBasedLayout></ProtectedRoute>} />
          <Route path="/reception/enroll" element={<ProtectedRoute allowedRoles={['reception']}><RoleBasedLayout><EnrollStudent /></RoleBasedLayout></ProtectedRoute>} />
          <Route path="/reception/checkin" element={<ProtectedRoute allowedRoles={['reception']}><RoleBasedLayout><StudentCheckIn /></RoleBasedLayout></ProtectedRoute>} />
          <Route path="/reception/visitors" element={<ProtectedRoute allowedRoles={['reception']}><RoleBasedLayout><VisitorLog /></RoleBasedLayout></ProtectedRoute>} />
          <Route path="/reception/contacts" element={<ProtectedRoute allowedRoles={['reception']}><RoleBasedLayout><ContactDirectory /></RoleBasedLayout></ProtectedRoute>} />
          <Route path="/reception/report" element={<ProtectedRoute allowedRoles={['reception']}><RoleBasedLayout><DailyReport /></RoleBasedLayout></ProtectedRoute>} />
          <Route path="/reception/requests" element={<ProtectedRoute allowedRoles={['reception']}><RoleBasedLayout><ReceptionRequests /></RoleBasedLayout></ProtectedRoute>} />
          <Route path="/reception/settings" element={<ProtectedRoute allowedRoles={['reception']}><RoleBasedLayout><Settings /></RoleBasedLayout></ProtectedRoute>} />
          
          {/* ✅ RECEPTION: Meetings & Messages */}
          <Route path="/reception/meetings" element={<ProtectedRoute allowedRoles={['reception']}><RoleBasedLayout><ReceptionMeetings /></RoleBasedLayout></ProtectedRoute>} />
          <Route path="/reception/messages" element={<ProtectedRoute allowedRoles={['reception']}><RoleBasedLayout><Messages /></RoleBasedLayout></ProtectedRoute>} />

          {/* --- TEACHER --- */}
          <Route path="/teacher" element={<ProtectedRoute allowedRoles={['teacher']}><RoleBasedLayout><TeacherHome /></RoleBasedLayout></ProtectedRoute>} />
          <Route path="/teacher/dashboard" element={<ProtectedRoute allowedRoles={['teacher']}><RoleBasedLayout><TeacherDashboard /></RoleBasedLayout></ProtectedRoute>} />
          <Route path="/teacher/plans" element={<ProtectedRoute allowedRoles={['teacher']}><RoleBasedLayout><LessonPlans /></RoleBasedLayout></ProtectedRoute>} />
          <Route path="/teacher/schedule" element={<ProtectedRoute allowedRoles={['teacher']}><RoleBasedLayout><MySchedule /></RoleBasedLayout></ProtectedRoute>} />
          <Route path="/teacher/attendance" element={<ProtectedRoute allowedRoles={['teacher']}><RoleBasedLayout><TeacherAttendance /></RoleBasedLayout></ProtectedRoute>} />
          <Route path="/teacher/scores" element={<ProtectedRoute allowedRoles={['teacher']}><RoleBasedLayout><ScoreEntry /></RoleBasedLayout></ProtectedRoute>} />
          <Route path="/teacher/homework" element={<ProtectedRoute allowedRoles={['teacher']}><RoleBasedLayout><TeacherHomework /></RoleBasedLayout></ProtectedRoute>} />
          <Route path="/teacher/at-risk" element={<ProtectedRoute allowedRoles={['teacher']}><RoleBasedLayout><TeacherAtRiskStudents /></RoleBasedLayout></ProtectedRoute>} />
          <Route path="/teacher/reports" element={<ProtectedRoute allowedRoles={['teacher']}><RoleBasedLayout><TeacherReports /></RoleBasedLayout></ProtectedRoute>} />
          <Route path="/teacher/settings" element={<ProtectedRoute allowedRoles={['teacher']}><RoleBasedLayout><Settings /></RoleBasedLayout></ProtectedRoute>} />
          
          {/* ✅ TEACHER: Meetings & Messages */}
          <Route path="/teacher/meetings" element={<ProtectedRoute allowedRoles={['teacher']}><RoleBasedLayout><Meetings /></RoleBasedLayout></ProtectedRoute>} />
          <Route path="/teacher/messages" element={<ProtectedRoute allowedRoles={['teacher']}><RoleBasedLayout><Messages /></RoleBasedLayout></ProtectedRoute>} />

          {/* --- STUDENT --- */}
          <Route path="/student" element={<ProtectedRoute allowedRoles={['student']}><RoleBasedLayout><StudentHome /></RoleBasedLayout></ProtectedRoute>} />
          <Route path="/student/dashboard" element={<ProtectedRoute allowedRoles={['student']}><RoleBasedLayout><StudentDashboard /></RoleBasedLayout></ProtectedRoute>} />
          <Route path="/student/scores" element={<ProtectedRoute allowedRoles={['student']}><RoleBasedLayout><MyScores /></RoleBasedLayout></ProtectedRoute>} />
          <Route path="/student/attendance" element={<ProtectedRoute allowedRoles={['student']}><RoleBasedLayout><MyAttendance /></RoleBasedLayout></ProtectedRoute>} />
          <Route path="/student/homework" element={<ProtectedRoute allowedRoles={['student']}><RoleBasedLayout><StudentHomework /></RoleBasedLayout></ProtectedRoute>} />
          <Route path="/student/calendar" element={<ProtectedRoute allowedRoles={['student']}><RoleBasedLayout><StudentCalendar /></RoleBasedLayout></ProtectedRoute>} />
          <Route path="/student/gallery" element={<ProtectedRoute allowedRoles={['student']}><RoleBasedLayout><Gallery /></RoleBasedLayout></ProtectedRoute>} />
          <Route path="/student/reports" element={<ProtectedRoute allowedRoles={['student']}><RoleBasedLayout><StudentReports /></RoleBasedLayout></ProtectedRoute>} />
          <Route path="/student/settings" element={<ProtectedRoute allowedRoles={['student']}><RoleBasedLayout><Settings /></RoleBasedLayout></ProtectedRoute>} />

          {/* --- PARENT --- */}
          <Route path="/parent" element={<ProtectedRoute allowedRoles={['parent']}><RoleBasedLayout><ParentHome /></RoleBasedLayout></ProtectedRoute>} />
          <Route path="/parent/dashboard" element={<ProtectedRoute allowedRoles={['parent']}><RoleBasedLayout><ParentDashboard /></RoleBasedLayout></ProtectedRoute>} />
          <Route path="/parent/children" element={<ProtectedRoute allowedRoles={['parent']}><RoleBasedLayout><MyChildren /></RoleBasedLayout></ProtectedRoute>} />
          <Route path="/parent/scores" element={<ProtectedRoute allowedRoles={['parent']}><RoleBasedLayout><ParentScores /></RoleBasedLayout></ProtectedRoute>} />
          <Route path="/parent/attendance" element={<ProtectedRoute allowedRoles={['parent']}><RoleBasedLayout><ParentAttendance /></RoleBasedLayout></ProtectedRoute>} />
          <Route path="/parent/homework" element={<ProtectedRoute allowedRoles={['parent']}><RoleBasedLayout><ParentHomework /></RoleBasedLayout></ProtectedRoute>} />
          <Route path="/parent/fees" element={<ProtectedRoute allowedRoles={['parent']}><RoleBasedLayout><ParentFees /></RoleBasedLayout></ProtectedRoute>} />
          <Route path="/parent/reports" element={<ProtectedRoute allowedRoles={['parent']}><RoleBasedLayout><ParentReports /></RoleBasedLayout></ProtectedRoute>} />
          <Route path="/parent/events" element={<ProtectedRoute allowedRoles={['parent']}><RoleBasedLayout><ParentEvents /></RoleBasedLayout></ProtectedRoute>} />
          <Route path="/parent/settings" element={<ProtectedRoute allowedRoles={['parent']}><RoleBasedLayout><Settings /></RoleBasedLayout></ProtectedRoute>} />
          
          {/* ✅ ADDED: Parent Messages Route */}
          <Route path="/parent/messages" element={<ProtectedRoute allowedRoles={['parent']}><RoleBasedLayout><Messages /></RoleBasedLayout></ProtectedRoute>} />

          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </AuthProvider>
    </Router>
  );
}