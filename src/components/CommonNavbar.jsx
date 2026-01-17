import { useNavigate } from "react-router-dom";

function CommonNavbar() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  const roleHome = {
    ADMIN: "/admin",
    DOCTOR: "/doctor",
    RECEPTIONIST: "/receptionist",
    PATIENT: "/patient",
  };

  const themeClass = {
    ADMIN: "nav-theme-admin",
    DOCTOR: "nav-theme-doctor",
    RECEPTIONIST: "nav-theme-staff",
    PATIENT: "nav-theme-patient",
  };

  const handleLogout = () => {
    localStorage.clear();
    // replace: true prevents the user from going back to the dashboard via back button
    navigate("/", { replace: true });
  };

  return (
    <nav
      className={`navbar navbar-expand-lg navbar-dark shadow-sm px-4 hms-navbar-main ${themeClass[user?.role] || "bg-dark"}`}
    >
      <div className="container-fluid">
        <div
          className="d-flex align-items-center"
          style={{ cursor: "pointer" }}
          onClick={() => navigate(roleHome[user?.role])}
        >
          <span className="navbar-brand fw-bold d-flex align-items-center m-0">
            <span className="me-2">🏥</span> HMS Portal
          </span>
          <span className="badge bg-white bg-opacity-25 text-white fw-light rounded-pill ms-2 px-3 small border border-white border-opacity-25">
            {user?.role}
          </span>
        </div>

        <div className="ms-auto d-flex align-items-center gap-3">
          <button
            className="nav-action-link"
            onClick={() => navigate("/change-password")}
          >
            Update Password
          </button>

          <div
            className="vr mx-2 text-white opacity-25 d-none d-md-block"
            style={{ height: "20px" }}
          ></div>

          <button
            className="btn btn-sm btn-logout-custom shadow-sm"
            onClick={handleLogout}
          >
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
}

export default CommonNavbar;
