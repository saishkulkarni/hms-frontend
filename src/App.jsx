import { BrowserRouter, Route, Routes } from "react-router-dom";
import DoctorList from "./pages/admin/DoctorList";
import EnrollDoctor from "./pages/admin/EnrollDoctor";
import EnrollReceptionist from "./pages/admin/EnrollReceptionist";
import PatientList from "./pages/admin/PatientList";
import ReceptionistList from "./pages/admin/ReceptionistList";
import ChangePassword from "./pages/ChangePassword";
import AdminDashboard from "./pages/dashboard/AdminDashboard";
import DoctorDashboard from "./pages/dashboard/DoctorDashboard";
import PatientDashboard from "./pages/dashboard/PatientDashoard";
import ReceptionistDashboard from "./pages/dashboard/ReceptionistDashboard";

import ForgotPassword from "./pages/ForgotPassword";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ResetPassword from "./pages/ResetPassword";
import VerifyOtp from "./pages/VerifyOtp";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/verify-otp" element={<VerifyOtp />} />
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/doctor" element={<DoctorDashboard />} />
        <Route path="/receptionist" element={<ReceptionistDashboard />} />
        <Route path="/patient" element={<PatientDashboard />} />
        <Route path="/change-password" element={<ChangePassword />} />
        <Route path="/admin/doctors" element={<DoctorList />} />
        <Route path="/admin/receptionists" element={<ReceptionistList />} />
        <Route path="/admin/patients" element={<PatientList />} />
        <Route path="/admin/enroll-doctor" element={<EnrollDoctor />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password" element={<ResetPassword />} />
        <Route
          path="/admin/enroll-receptionist"
          element={<EnrollReceptionist />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
