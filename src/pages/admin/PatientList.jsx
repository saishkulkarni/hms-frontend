import { useEffect, useState } from "react";
import { getPatients } from "../../api/adminApi";
import CommonNavbar from "../../components/CommonNavbar";

function PatientList() {
  const [patients, setPatients] = useState([]);

  useEffect(() => {
    getPatients().then((res) => setPatients(res.data.patients));
  }, []);

  return (
    <>
      <CommonNavbar />
      <div className="container mt-4">
        <h4>Patients</h4>

        <table className="table table-bordered mt-3">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Mobile</th>
            </tr>
          </thead>
          <tbody>
            {patients.map((p) => (
              <tr key={p.userId}>
                <td>{p.name}</td>
                <td>{p.email}</td>
                <td>{p.mobile}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

export default PatientList;
