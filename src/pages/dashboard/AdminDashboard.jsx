import { useEffect, useRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import CommonNavbar from "../../components/CommonNavbar";

function AdminDashboard() {
  const navigate = useNavigate();
  const location = useLocation();
  const user = JSON.parse(localStorage.getItem("user"));
  const hasToasted = useRef(false);

  useEffect(() => {
    // Handle the loginSuccess state passed from Login.jsx
    if (location.state?.loginSuccess && !hasToasted.current) {
      toast.success(
        `Welcome back, ${user?.name || "Administrator"}! Access Granted.`,
      );
      hasToasted.current = true;

      // Clean up navigation state to prevent toast repeating on refresh
      window.history.replaceState({}, document.title);
    }
  }, [location, user]);

  return (
    <>
      <CommonNavbar />
      <ToastContainer position="top-right" theme="colored" />

      <div className="container mt-4 pb-5">
        {/* Header Section with System Status */}
        <div className="d-flex justify-content-between align-items-center mb-4 pb-2 border-bottom">
          <div>
            <h3 className="page-title text-primary mb-1">
              System Control Center
            </h3>
            <p className="text-muted small mb-0 fw-medium">
              Overseeing Hospital Operations & Staff Management
            </p>
          </div>
        </div>

        {/* Core Management Cards */}
        <div className="row g-4">
          <div className="col-md-4">
            <div
              className="dashboard-card bg-primary"
              onClick={() => navigate("/admin/doctors")}
            >
              <div className="d-flex justify-content-between align-items-start">
                <div>
                  <h5 className="fw-bold">Medical Staff</h5>
                  <p className="small opacity-75 mb-0">
                    Manage & Enroll Doctors
                  </p>
                </div>
                <span className="fs-2 bg-white bg-opacity-25 rounded-circle p-2 px-3">
                  👨‍⚕️
                </span>
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div
              className="dashboard-card bg-info"
              onClick={() => navigate("/admin/receptionists")}
            >
              <div className="d-flex justify-content-between align-items-start">
                <div>
                  <h5 className="fw-bold">Reception Desk</h5>
                  <p className="small opacity-75 mb-0">
                    Staff Access & Duty Shifts
                  </p>
                </div>
                <span className="fs-2 bg-white bg-opacity-25 rounded-circle p-2 px-3">
                  📞
                </span>
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div
              className="dashboard-card bg-purple"
              onClick={() => navigate("/admin/patients")}
            >
              <div className="d-flex justify-content-between align-items-start">
                <div>
                  <h5 className="fw-bold">Patient Directory</h5>
                  <p className="small opacity-75 mb-0">
                    View Registered Records
                  </p>
                </div>
                <span className="fs-2 bg-white bg-opacity-25 rounded-circle p-2 px-3">
                  🤕
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Access Actions */}
        <div className="mt-5 pt-3">
          <h6 className="fw-bold text-muted mb-3 text-uppercase small letter-spacing-1">
            Administrative Shortcuts
          </h6>
          <div className="row g-3">
            <div className="col-md-6 col-lg-3">
              <button
                className="btn btn-white border w-100 py-3 shadow-sm bg-white fw-bold"
                onClick={() => navigate("/admin/enroll-doctor")}
              >
                <span className="text-primary me-2">＋</span> Enroll New Doctor
              </button>
            </div>
            <div className="col-md-6 col-lg-3">
              <button
                className="btn btn-white border w-100 py-3 shadow-sm bg-white fw-bold"
                onClick={() => navigate("/admin/enroll-receptionist")}
              >
                <span className="text-info me-2">＋</span> Enroll New Staff
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default AdminDashboard;
