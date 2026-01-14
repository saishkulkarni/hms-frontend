import { useEffect, useState } from "react";
import { blockUser, getReceptionists, unblockUser } from "../../api/adminApi";
import CommonNavbar from "../../components/CommonNavbar";

function ReceptionistList() {
  const [list, setList] = useState([]);

  const loadData = async () => {
    const res = await getReceptionists();
    setList(res.data.receptionists);
  };

  useEffect(() => {
    loadData();
  }, []);

  const toggleStatus = async (id, isActive) => {
    isActive ? await blockUser(id) : await unblockUser(id);
    loadData();
  };

  return (
    <>
      <CommonNavbar />
      <div className="container mt-4">
        <h4>Receptionists</h4>

        <table className="table table-bordered mt-3">
          <thead>
            <tr>
              <th>Name</th>
              <th>Mobile</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {list.map((r) => (
              <tr key={r.userId}>
                <td>{r.name}</td>
                <td>{r.phoneNumber}</td>
                <td>{r.isActive ? "Active" : "Blocked"}</td>
                <td>
                  <button
                    className={`btn btn-sm ${
                      r.isActive ? "btn-danger" : "btn-success"
                    }`}
                    onClick={() => toggleStatus(r.userId, r.isActive)}
                  >
                    {r.isActive ? "Block" : "Unblock"}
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

export default ReceptionistList;
