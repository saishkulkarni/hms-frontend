import { useNavigate } from "react-router-dom";
import CommonNavbar from "../../components/CommonNavbar";

function AdminDashboard() {
  const navigate = useNavigate();

  return (
    <>
      <CommonNavbar />
      <div className="container mt-4">
        <h3>Admin Dashboard</h3>

        <div className="row mt-4">
          <div className="col-md-4">
            <button
              className="btn btn-primary w-100"
              onClick={() => navigate("/admin/enroll-doctor")}
            >
              Enroll Doctor
            </button>
          </div>

          <div className="col-md-4">
            <button
              className="btn btn-primary w-100"
              onClick={() => navigate("/admin/enroll-receptionist")}
            >
              Enroll Receptionist
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

export default AdminDashboard;
