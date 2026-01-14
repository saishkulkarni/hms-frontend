import { useState } from "react";
import { enrollDoctor } from "../../api/adminApi";
import CommonNavbar from "../../components/CommonNavbar";

function EnrollDoctor() {
  const [form, setForm] = useState({});
  const [errors, setErrors] = useState({});
  const [msg, setMsg] = useState("");

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors({});
    setMsg("");

    try {
      const res = await enrollDoctor(form);
      setMsg(res.data.message);
    } catch (err) {
      setErrors(err.response?.data?.error || {});
    }
  };

  return (
    <>
      <CommonNavbar />
      <div className="container mt-4">
        <h4>Enroll Doctor</h4>

        {msg && <div className="alert alert-success">{msg}</div>}

        <form onSubmit={handleSubmit}>
          {[
            "name",
            "email",
            "password",
            "phoneNumber",
            "specialization",
            "experience",
            "licenceNumber",
            "address",
          ].map((f) => (
            <div className="mb-2" key={f}>
              <input
                className={`form-control ${errors[f] ? "is-invalid" : ""}`}
                placeholder={f}
                name={f}
                onChange={handleChange}
              />
              {errors[f] && <div className="invalid-feedback">{errors[f]}</div>}
            </div>
          ))}
          <button className="btn btn-primary mt-2">Enroll</button>
        </form>
      </div>
    </>
  );
}

export default EnrollDoctor;
