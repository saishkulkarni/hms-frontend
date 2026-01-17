import CommonNavbar from "../../components/CommonNavbar";

function PatientDashboard() {
  return (
    <>
      <CommonNavbar />
      <div className="container mt-4">
        <h3 className="page-title text-purple">Patient Dashboard</h3>

        <div className="dashboard-card bg-purple">
          <h5>Welcome to HMS</h5>
          <p>Your health, our priority ❤️</p>
        </div>
      </div>
    </>
  );
}

export default PatientDashboard;
