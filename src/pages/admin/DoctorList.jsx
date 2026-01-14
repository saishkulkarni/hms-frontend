import { useEffect, useState } from "react";
import { blockUser, getDoctors, unblockUser } from "../../api/adminApi";
import CommonNavbar from "../../components/CommonNavbar";

function DoctorList() {
  const [doctors, setDoctors] = useState([]);

  const loadDoctors = async () => {
    const res = await getDoctors();
    setDoctors(res.data.doctors);
  };

  useEffect(() => {
    loadDoctors();
  }, []);

  const toggleStatus = async (id, isActive) => {
    isActive ? await blockUser(id) : await unblockUser(id);
    loadDoctors();
  };

  return (
    <>
      <CommonNavbar />
      <div className="container mt-4">
        <h4>Doctors</h4>

        <table className="table table-bordered mt-3">
          <thead>
            <tr>
              <th>Name</th>
              <th>Specialization</th>
              <th>Experience</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {doctors.map((d) => (
              <tr key={d.userId}>
                <td>{d.name}</td>
                <td>{d.specialization}</td>
                <td>{d.experience}</td>
                <td>{d.isActive ? "Active" : "Blocked"}</td>
                <td>
                  <button
                    className={`btn btn-sm ${
                      d.isActive ? "btn-danger" : "btn-success"
                    }`}
                    onClick={() => toggleStatus(d.userId, d.isActive)}
                  >
                    {d.isActive ? "Block" : "Unblock"}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

export default DoctorList;
