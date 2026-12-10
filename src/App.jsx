import { Toaster } from "@/components/ui/toaster"
import { QueryClientProvider } from '@tanstack/react-query'
import { queryClientInstance } from '@/lib/query-client'
import { BrowserRouter as Router, Route, Routes, Navigate } from 'react-router-dom';
import PageNotFound from './lib/PageNotFound';
import { AuthProvider, useAuth } from '@/lib/AuthContext';
import UserNotRegisteredError from '@/components/UserNotRegisteredError';
import ScrollToTop from './components/ScrollToTop';
import { RoleAuthProvider } from '@/lib/RoleAuthContext';
import RoleProtectedRoute from '@/components/RoleProtectedRoute';
import AppShell from '@/components/app/AppShell';
import Landing from '@/pages/Landing';
import Login from '@/pages/Login';
import Register from '@/pages/Register';
import ForgotPassword from '@/pages/ForgotPassword';
import ResetPassword from '@/pages/ResetPassword';
import DoctorDashboard from '@/pages/doctor/DoctorDashboard';
import DoctorPatients from '@/pages/doctor/DoctorPatients';
import PatientProfile from '@/pages/doctor/PatientProfile';
import DoctorMonitoring from '@/pages/doctor/DoctorMonitoring';
import DoctorAlerts from '@/pages/doctor/DoctorAlerts';
import DoctorAppointments from '@/pages/doctor/DoctorAppointments';
import DoctorMessages from '@/pages/doctor/DoctorMessages';
import DoctorMedicalRecords from '@/pages/doctor/DoctorMedicalRecords';
import DoctorDevices from '@/pages/doctor/DoctorDevices';
import PatientDashboard from '@/pages/patient/PatientDashboard';
import PatientVitals from '@/pages/patient/PatientVitals';
import PatientAppointments from '@/pages/patient/PatientAppointments';
import PatientMedicalRecords from '@/pages/patient/PatientMedicalRecords';
import PatientMessages from '@/pages/patient/PatientMessages';
import PatientDevices from '@/pages/patient/PatientDevices';
import PatientProfilePage from '@/pages/patient/PatientProfile';
import AdminDashboard from '@/pages/admin/AdminDashboard';
import AdminPatients from '@/pages/admin/AdminPatients';
import AdminDoctors from '@/pages/admin/AdminDoctors';
import AdminDevices from '@/pages/admin/AdminDevices';
import AdminAlerts from '@/pages/admin/AdminAlerts';
import AdminAuditLogs from '@/pages/admin/AdminAuditLogs';
import AdminSettings from '@/pages/admin/AdminSettings';

const AuthenticatedApp = () => {
  const { isLoadingAuth, isLoadingPublicSettings, authError, navigateToLogin } = useAuth();

  // Show loading spinner while checking app public settings or auth
  if (isLoadingPublicSettings || isLoadingAuth) {
    return (
      <div className="fixed inset-0 flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-slate-200 border-t-slate-800 rounded-full animate-spin"></div>
      </div>
    );
  }

  // Handle authentication errors
  if (authError) {
    if (authError.type === 'user_not_registered') {
      return <UserNotRegisteredError />;
    } else if (authError.type === 'auth_required') {
      // Redirect to login automatically
      navigateToLogin();
      return null;
    }
  }

  // Render the main app
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/reset-password" element={<ResetPassword />} />

      <Route element={<RoleProtectedRoute roles={["doctor"]} />}>
        <Route element={<AppShell />}>
          <Route path="/doctor" element={<Navigate to="/doctor/dashboard" replace />} />
          <Route path="/doctor/dashboard" element={<DoctorDashboard />} />
          <Route path="/doctor/patients" element={<DoctorPatients />} />
          <Route path="/doctor/patients/:id" element={<PatientProfile />} />
          <Route path="/doctor/monitoring" element={<DoctorMonitoring />} />
          <Route path="/doctor/alerts" element={<DoctorAlerts />} />
          <Route path="/doctor/appointments" element={<DoctorAppointments />} />
          <Route path="/doctor/messages" element={<DoctorMessages />} />
          <Route path="/doctor/medical-records" element={<DoctorMedicalRecords />} />
          <Route path="/doctor/devices" element={<DoctorDevices />} />
        </Route>
      </Route>

      <Route element={<RoleProtectedRoute roles={["patient"]} />}>
        <Route element={<AppShell />}>
          <Route path="/patient" element={<Navigate to="/patient/dashboard" replace />} />
          <Route path="/patient/dashboard" element={<PatientDashboard />} />
          <Route path="/patient/vitals" element={<PatientVitals />} />
          <Route path="/patient/appointments" element={<PatientAppointments />} />
          <Route path="/patient/medical-records" element={<PatientMedicalRecords />} />
          <Route path="/patient/messages" element={<PatientMessages />} />
          <Route path="/patient/devices" element={<PatientDevices />} />
          <Route path="/patient/profile" element={<PatientProfilePage />} />
        </Route>
      </Route>

      <Route element={<RoleProtectedRoute roles={["admin"]} />}>
        <Route element={<AppShell />}>
          <Route path="/admin" element={<Navigate to="/admin/dashboard" replace />} />
          <Route path="/admin/dashboard" element={<AdminDashboard />} />
          <Route path="/admin/patients" element={<AdminPatients />} />
          <Route path="/admin/doctors" element={<AdminDoctors />} />
          <Route path="/admin/devices" element={<AdminDevices />} />
          <Route path="/admin/alerts" element={<AdminAlerts />} />
          <Route path="/admin/audit-logs" element={<AdminAuditLogs />} />
          <Route path="/admin/settings" element={<AdminSettings />} />
        </Route>
      </Route>

      <Route path="*" element={<PageNotFound />} />
    </Routes>
  );
};


function App() {

  return (
    <AuthProvider>
      <QueryClientProvider client={queryClientInstance}>
        <Router>
          <ScrollToTop />
          <RoleAuthProvider>
            <AuthenticatedApp />
          </RoleAuthProvider>
        </Router>
        <Toaster />
      </QueryClientProvider>
    </AuthProvider>
  )
}

export default App