import CommonNavbar from "../../components/CommonNavbar";

function ReceptionistDashboard() {
  return (
    <>
      <CommonNavbar />
      <div className="container mt-4">
        <h3 className="page-title text-info">Receptionist Dashboard</h3>

        <div className="dashboard-card bg-info">
          <h5>Front Desk Management</h5>
          <p>Handle patient flow & appointments</p>
        </div>
      </div>
    </>
  );
}

export default ReceptionistDashboard;
