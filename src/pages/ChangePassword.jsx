import { useState } from "react";
import { toast, ToastContainer } from "react-toastify";
import CommonNavbar from "../components/CommonNavbar";
import api from "../api/axios";

function UpdatePassword() {
  const [form, setForm] = useState({
    prevPassword: "",
    newPassword: "",
  });

  const [fieldErrors, setFieldErrors] = useState({});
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
    setLoading(true);

    try {
      const response = await api.patch("/auth/password", form);

      toast.success(response.data.message || "Password updated successfully!");

      setForm({
        prevPassword: "",
        newPassword: "",
      });
    } catch (err) {
      const errorData = err.response?.data?.error;

      if (typeof errorData === "object") {
        setFieldErrors(errorData);
      } else {
        toast.error(
          errorData || "Failed to update password. Please try again.",
        );
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-light min-vh-100">
      <CommonNavbar />
      <ToastContainer position="top-right" theme="colored" />

      <div className="container mt-5">
        <div className="row justify-content-center">
          <div className="col-12 col-md-6 col-lg-4">
            <div className="form-card border-0 shadow-sm">
              <div className="text-center mb-4">
                <div className="fs-1 mb-2">🔐</div>
                <h4 className="fw-bold text-primary mb-1">Update Password</h4>
                <p className="text-muted small">
                  Ensure your account remains secure
                </p>
              </div>

              <form onSubmit={handleSubmit} noValidate>
                {/* Previous Password */}
                <div className="mb-3">
                  <label className="form-label small fw-bold">
                    Current Password
                  </label>
                  <input
                    type="password"
                    name="prevPassword"
                    className={`form-control shadow-none ${
                      fieldErrors.prevPassword ? "is-invalid" : ""
                    }`}
                    placeholder="Enter current password"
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
                <div className="mb-4">
                  <label className="form-label small fw-bold">
                    New Password
                  </label>
                  <input
                    type="password"
                    name="newPassword"
                    className={`form-control shadow-none ${
                      fieldErrors.newPassword ? "is-invalid" : ""
                    }`}
                    placeholder="Enter new strong password"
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
                  className="btn btn-primary w-100 py-2 fw-bold shadow-sm"
                  disabled={loading}
                >
                  {loading ? (
                    <>
                      <span className="spinner-border spinner-border-sm me-2"></span>
                      Updating...
                    </>
                  ) : (
                    "Save Changes"
                  )}
                </button>
              </form>
            </div>

            <div className="text-center mt-4">
              <p className="text-muted extra-small">
                Last updated password ensures better security for your medical
                data.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default UpdatePassword;
