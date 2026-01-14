import { useState } from "react";
import api from "../api/axios";

function ChangePassword() {
  const [form, setForm] = useState({
    prevPassword: "",
    newPassword: "",
  });

  const [fieldErrors, setFieldErrors] = useState({});
  const [globalError, setGlobalError] = useState("");
  const [successMsg, setSuccessMsg] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });

    setFieldErrors({
      ...fieldErrors,
      [e.target.name]: "",
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFieldErrors({});
    setGlobalError("");
    setSuccessMsg("");
    setLoading(true);

    try {
      const response = await api.patch("/auth/password", form);

      setSuccessMsg(response.data.message);

      // optional: clear form
      setForm({
        prevPassword: "",
        newPassword: "",
      });
    } catch (err) {
      const errorData = err.response?.data?.error;

      if (typeof errorData === "object") {
        setFieldErrors(errorData);
      } else if (typeof errorData === "string") {
        setGlobalError(errorData);
      } else {
        setGlobalError("Something went wrong. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-4">
          <div className="card shadow p-4">
            <h4 className="text-center text-primary mb-3">Change Password</h4>

            {globalError && (
              <div className="alert alert-danger">{globalError}</div>
            )}

            {successMsg && (
              <div className="alert alert-success">{successMsg}</div>
            )}

            <form onSubmit={handleSubmit} noValidate>
              {/* Previous Password */}
              <div className="mb-3">
                <label className="form-label">Previous Password</label>
                <input
                  type="password"
                  name="prevPassword"
                  className={`form-control ${
                    fieldErrors.prevPassword ? "is-invalid" : ""
                  }`}
                  value={form.prevPassword}
                  onChange={handleChange}
                />
                {fieldErrors.prevPassword && (
                  <div className="invalid-feedback">
                    {fieldErrors.prevPassword}
                  </div>
                )}
              </div>

              {/* New Password */}
              <div className="mb-3">
                <label className="form-label">New Password</label>
                <input
                  type="password"
                  name="newPassword"
                  className={`form-control ${
                    fieldErrors.newPassword ? "is-invalid" : ""
                  }`}
                  value={form.newPassword}
                  onChange={handleChange}
                />
                {fieldErrors.newPassword && (
                  <div className="invalid-feedback">
                    {fieldErrors.newPassword}
                  </div>
                )}
              </div>

              <button
                type="submit"
                className="btn btn-primary w-100"
                disabled={loading}
              >
                {loading ? "Updating..." : "Update Password"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ChangePassword;
