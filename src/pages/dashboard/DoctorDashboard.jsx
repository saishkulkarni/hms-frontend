import CommonNavbar from "../../components/CommonNavbar";

function DoctorDashboard() {
  return (
    <>
      <CommonNavbar />
      <div className="container mt-4">
        <h3 className="page-title text-success">Doctor Dashboard</h3>

        <div className="dashboard-card bg-success">
          <h5>Welcome Doctor</h5>
          <p>Manage appointments & patients</p>
        </div>
      </div>
    </>
  );
}

export default DoctorDashboard;
