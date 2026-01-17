import { useEffect, useState } from "react";
import { toast, ToastContainer } from "react-toastify";
import { blockUser, getDoctors, unblockUser } from "../../api/adminApi";
import CommonNavbar from "../../components/CommonNavbar";

function DoctorList() {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(false);

  const loadDoctors = async () => {
    setLoading(true);
    try {
      const res = await getDoctors();
      setDoctors(res.data.doctors || []);
    } catch (err) {
      console.log();
      (err);
      toast.error("Failed to fetch medical registry.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDoctors();
  }, []);

  const toggleStatus = async (id, isActive) => {
    const action = isActive ? "block" : "unblock";

    // Using a subtle confirmation is fine, but we'll style the execution
    if (
      !window.confirm(`Are you sure you want to ${action} this practitioner?`)
    )
      return;

    try {
      isActive ? await blockUser(id) : await unblockUser(id);
      toast.success(`Account successfully ${action}ed.`);
      loadDoctors();
    } catch (err) {
      console.log(err);
      toast.error("Status update failed. Please try again.");
    }
  };

  return (
    <div className="bg-light min-vh-100">
      <CommonNavbar />
      <ToastContainer position="top-right" theme="colored" />

      <div className="container mt-5">
        <div className="table-card shadow-sm border-0">
          {/* Header Section */}
          <div className="d-flex justify-content-between align-items-center mb-4 px-2">
            <div>
              <h4 className="page-title text-primary mb-1">Doctor Registry</h4>
              <p className="text-muted small mb-0">
                Manage active medical practitioners and account status.
              </p>
            </div>
            <div className="text-end">
              <span className="badge bg-primary-subtle text-primary rounded-pill px-3 py-2">
                Total Records: {doctors.length}
              </span>
            </div>
          </div>

          {loading ? (
            <div className="text-center py-5">
              <div className="spinner-border text-primary" role="status"></div>
              <div className="mt-2 text-muted fw-medium">
                Synchronizing Data...
              </div>
            </div>
          ) : (
            <div className="table-responsive">
              <table className="table table-hover align-middle custom-table">
                <thead>
                  <tr>
                    <th className="ps-4">Practitioner Details</th>
                    <th>Specialization</th>
                    <th>Experience</th>
                    <th>Account Status</th>
                    <th className="text-center pe-4">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {doctors.length === 0 ? (
                    <tr>
                      <td colSpan="5" className="text-center py-5 text-muted">
                        <div className="fs-2 mb-2">📁</div>
                        No doctors currently registered in the system.
                      </td>
                    </tr>
                  ) : (
                    doctors.map((d) => (
                      <tr key={d.userId}>
                        <td className="ps-4">
                          <div className="d-flex align-items-center">
                            <div className="avatar-circle me-3">
                              {d.name?.charAt(0).toUpperCase()}
                            </div>
                            <div>
                              <div className="fw-bold text-dark">{d.name}</div>
                              <div className="text-muted extra-small">
                                ID: #{d.userId}
                              </div>
                            </div>
                          </div>
                        </td>
                        <td>
                          <span className="text-secondary">
                            {d.specialization}
                          </span>
                        </td>
                        <td>
                          <span className="fw-medium">
                            {d.experience} Years
                          </span>
                        </td>
                        <td>
                          <span
                            className={
                              d.status ? "status-active" : "status-blocked"
                            }
                          >
                            {d.status ? "Active" : "Blocked"}
                          </span>
                        </td>
                        <td className="text-center pe-4">
                          <button
                            className={`btn btn-sm rounded-pill px-4 fw-bold transition-all ${
                              d.status
                                ? "btn-outline-danger"
                                : "btn-outline-success"
                            }`}
                            onClick={() => toggleStatus(d.userId, d.status)}
                          >
                            {d.status ? "Block" : "Unblock"}
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default DoctorList;
