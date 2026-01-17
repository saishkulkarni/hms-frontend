import { useEffect, useState } from "react";
import { toast, ToastContainer } from "react-toastify";
import { getPatients } from "../../api/adminApi";
import CommonNavbar from "../../components/CommonNavbar";

function PatientList() {
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(false);

  const loadPatients = async () => {
    setLoading(true);
    try {
      const res = await getPatients();
      setPatients(res.data.patients || []);
    } catch (err) {
      console.log(err);
      
      toast.error("Failed to load patient records.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadPatients();
  }, []);

  return (
    <div className="bg-light min-vh-100">
      <CommonNavbar />
      <ToastContainer position="top-right" theme="colored" />

      <div className="container mt-5">
        <div className="table-card shadow-sm border-0">
          {/* Header Section */}
          <div className="d-flex justify-content-between align-items-center mb-4 px-2">
            <div>
              <h4 className="page-title text-purple mb-1">Patient Directory</h4>
              <p className="text-muted small mb-0">
                Browse and manage registered hospital patients.
              </p>
            </div>
            <div className="text-end">
              <span className="badge bg-purple bg-opacity-10 text-purple rounded-pill px-3 py-2 border border-purple border-opacity-25">
                Total Patients: {patients.length}
              </span>
            </div>
          </div>

          {loading ? (
            <div className="text-center py-5">
              <div className="spinner-border text-purple" role="status"></div>
              <div className="mt-2 text-muted fw-medium">
                Accessing Database...
              </div>
            </div>
          ) : (
            <div className="table-responsive">
              <table className="table table-hover align-middle custom-table">
                <thead>
                  <tr>
                    <th className="ps-4">Patient Name</th>
                    <th>Email Address</th>
                    <th>Contact Number</th>
                    <th className="text-center pe-4">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {patients.length === 0 ? (
                    <tr>
                      <td colSpan="4" className="text-center py-5 text-muted">
                        <div className="fs-2 mb-2">📋</div>
                        No patient records available.
                      </td>
                    </tr>
                  ) : (
                    patients.map((p) => (
                      <tr key={p.userId}>
                        <td className="ps-4">
                          <div className="d-flex align-items-center">
                            <div className="avatar-circle bg-purple-gradient me-3">
                              {p.name?.charAt(0).toUpperCase()}
                            </div>
                            <div>
                              <div className="fw-bold text-dark">{p.name}</div>
                              <div className="text-muted extra-small">
                                PID: {p.userId}
                              </div>
                            </div>
                          </div>
                        </td>
                        <td>
                          <span className="text-muted">{p.email}</span>
                        </td>
                        <td>
                          <span className="fw-medium text-secondary">
                            {p.mobile}
                          </span>
                        </td>
                        <td className="text-center pe-4">
                          <span className="badge bg-success bg-opacity-10 text-success border border-success border-opacity-25 px-3">
                            Registered
                          </span>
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

export default PatientList;
