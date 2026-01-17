import { useEffect, useState } from "react";
import { toast, ToastContainer } from "react-toastify";
import { blockUser, getReceptionists, unblockUser } from "../../api/adminApi";
import CommonNavbar from "../../components/CommonNavbar";

function ReceptionistList() {
  const [list, setList] = useState([]);
  const [loading, setLoading] = useState(false);

  const loadData = async () => {
    setLoading(true);
    try {
      const res = await getReceptionists();
      setList(res.data.receptionists || []);
    } catch (err) {
      console.log(err);
      
      toast.error("Error retrieving receptionist staff list.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const toggleStatus = async (id, isActive) => {
    const action = isActive ? "block" : "unblock";
    if (
      !window.confirm(`Are you sure you want to ${action} this receptionist?`)
    )
      return;

    try {
      isActive ? await blockUser(id) : await unblockUser(id);
      toast.success(`Staff member successfully ${action}ed.`);
      loadData();
    } catch (err) {
      console.log(err);
      
      toast.error("Operation failed. Please check server connectivity.");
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
              <h4 className="page-title text-info mb-1">Receptionist Staff</h4>
              <p className="text-muted small mb-0">
                Manage front-desk personnel and system access permissions.
              </p>
            </div>
            <div className="text-end">
              <span className="badge bg-info bg-opacity-10 text-info rounded-pill px-3 py-2 border border-info border-opacity-25">
                Staff Count: {list.length}
              </span>
            </div>
          </div>

          {loading ? (
            <div className="text-center py-5">
              <div className="spinner-border text-info" role="status"></div>
              <div className="mt-2 text-muted fw-medium">
                Fetching Staff Records...
              </div>
            </div>
          ) : (
            <div className="table-responsive">
              <table className="table table-hover align-middle custom-table">
                <thead>
                  <tr>
                    <th className="ps-4">Staff Member</th>
                    <th>Contact Number</th>
                    <th>Account Status</th>
                    <th className="text-center pe-4">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {list.length === 0 ? (
                    <tr>
                      <td colSpan="4" className="text-center py-5 text-muted">
                        <div className="fs-2 mb-2">👥</div>
                        No receptionists found in the registry.
                      </td>
                    </tr>
                  ) : (
                    list.map((r) => (
                      <tr key={r.userId}>
                        <td className="ps-4">
                          <div className="d-flex align-items-center">
                            <div className="avatar-circle me-3 bg-info-gradient">
                              {r.name?.charAt(0).toUpperCase()}
                            </div>
                            <div>
                              <div className="fw-bold text-dark">{r.name}</div>
                              <div className="text-muted extra-small">
                                Staff ID: {r.userId}
                              </div>
                            </div>
                          </div>
                        </td>
                        <td>
                          <span className="text-secondary fw-medium">
                            {r.phoneNumber}
                          </span>
                        </td>
                        <td>
                          <span
                            className={
                              r.status ? "status-active" : "status-blocked"
                            }
                          >
                            {r.status ? "Active" : "Blocked"}
                          </span>
                        </td>
                        <td className="text-center pe-4">
                          <button
                            className={`btn btn-sm rounded-pill px-4 fw-bold transition-all ${
                              r.status
                                ? "btn-outline-danger"
                                : "btn-outline-success"
                            }`}
                            onClick={() => toggleStatus(r.userId, r.status)}
                          >
                            {r.status ? "Block" : "Unblock"}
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

export default ReceptionistList;

