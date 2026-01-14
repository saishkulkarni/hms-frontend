import { BrowserRouter, Route, Routes } from "react-router-dom";
import ChangePassword from "./pages/ChangePassword";
import Login from "./pages/Login";
import DoctorList from "./pages/admin/DoctorList";
import EnrollDoctor from "./pages/admin/EnrollDoctor";
import EnrollReceptionist from "./pages/admin/EnrollReceptionist";
import PatientList from "./pages/admin/PatientList";
import ReceptionistList from "./pages/admin/ReceptionistList";
import AdminDashboard from "./pages/dashboard/AdminDashboard";
import DoctorDashboard from "./pages/dashboard/DoctorDashboard";
import PatientDashboard from "./pages/dashboard/PatientDashoard";
import ReceptionistDashboard from "./pages/dashboard/ReceptionistDashboard";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />

        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/doctor" element={<DoctorDashboard />} />
        <Route path="/receptionist" element={<ReceptionistDashboard />} />
        <Route path="/patient" element={<PatientDashboard />} />
        <Route path="/change-password" element={<ChangePassword />} />
        <Route path="/admin/doctors" element={<DoctorList />} />
        <Route path="/admin/receptionists" element={<ReceptionistList />} />
        <Route path="/admin/patients" element={<PatientList />} />
        <Route path="/admin/enroll-doctor" element={<EnrollDoctor />} />
        <Route
          path="/admin/enroll-receptionist"
          element={<EnrollReceptionist />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
