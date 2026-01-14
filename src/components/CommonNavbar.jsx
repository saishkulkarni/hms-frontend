import { useNavigate } from "react-router-dom";

function CommonNavbar() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  const handleLogout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-primary px-3">
      <span className="navbar-brand">HMS {user?.role}</span>

      {user?.role === "ADMIN" && (
        <div className="navbar-nav ms-4">
          <button
            className="btn btn-link text-white"
            onClick={() => navigate("/admin/doctors")}
          >
            Doctors
          </button>
          <button
            className="btn btn-link text-white"
            onClick={() => navigate("/admin/receptionists")}
          >
            Receptionists
          </button>
          <button
            className="btn btn-link text-white"
            onClick={() => navigate("/admin/patients")}
          >
            Patients
          </button>
        </div>
      )}

      <div className="ms-auto">
        <button
          className="btn btn-outline-light me-2"
          onClick={() => navigate("/change-password")}
        >
          Change Password
        </button>
        <button className="btn btn-outline-light" onClick={handleLogout}>
          Logout
        </button>
      </div>
    </nav>
  );
}

export default CommonNavbar;
