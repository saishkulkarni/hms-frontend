import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import api from "../api/axios";
import "../styles/login.css";
import { roleRoutes } from "../utils/roleRoutes";

function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const [form, setForm] = useState({ email: "", password: "" });
  const [fieldErrors, setFieldErrors] = useState({});
  const [loading, setLoading] = useState(false);
  useEffect(() => {
    if (location.state?.registrationSuccess) {
      toast.success("Account created successfully! Please log in.");
      window.history.replaceState({}, document.title);
    }
  }, [location]);
  useEffect(() => {
    if (location.state?.resetSuccess) {
      toast.success("Password updated! Please sign in with your new password.");
      window.history.replaceState({}, document.title);
    }
  }, [location]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setFieldErrors({ ...fieldErrors, [e.target.name]: "" });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFieldErrors({});
    setLoading(true);

    try {
      const response = await api.post("/auth/login", form);
      const { token, user } = response.data;
      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify(user));
      const redirectPath = roleRoutes[user.role];
      navigate(redirectPath, { state: { loginSuccess: true }, replace: true });
    } catch (err) {
      const errorData = err.response?.data?.error;
      if (typeof errorData === "object") setFieldErrors(errorData);
      else toast.error(errorData || "Invalid credentials.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <ToastContainer position="top-right" theme="colored" />
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-12 col-sm-10 col-md-7 col-lg-5 col-xl-4">
            <div className="card login-card p-4 shadow-sm border-0">
              <div className="card-body">
                <div className="text-center mb-4">
                  <h3 className="brand-title mb-1">HMS System</h3>
                  <p className="text-muted small fw-bold text-uppercase">
                    Portal Access
                  </p>
                </div>
                <form onSubmit={handleSubmit} noValidate>
                  <div className="mb-3">
                    <label className="form-label text-uppercase small fw-bold">
                      Email
                    </label>
                    <input
                      type="email"
                      name="email"
                      className={`form-control shadow-none ${fieldErrors.email ? "is-invalid" : ""}`}
                      value={form.email}
                      onChange={handleChange}
                      placeholder="Enter email here"
                    />
                    {fieldErrors.email && (
                      <div className="invalid-feedback">
                        {fieldErrors.email}
                      </div>
                    )}
                  </div>
                  <div className="mb-3">
                    <div className="d-flex justify-content-between">
                      <label className="form-label text-uppercase small fw-bold">
                        Password
                      </label>
                      <Link
                        to="/forgot-password"
                        size="sm"
                        className="forgot-link small"
                      >
                        Forgot password?
                      </Link>
                    </div>
                    <input
                      type="password"
                      name="password"
                      className={`form-control shadow-none ${fieldErrors.password ? "is-invalid" : ""}`}
                      value={form.password}
                      onChange={handleChange}
                      placeholder="Enter password here"
                    />
                    {fieldErrors.password && (
                      <div className="invalid-feedback">
                        {fieldErrors.password}
                      </div>
                    )}
                  </div>
                  <button
                    type="submit"
                    className="btn btn-primary login-submit-btn w-100 mt-2"
                    disabled={loading}
                  >
                    {loading ? (
                      <span className="spinner-border spinner-border-sm"></span>
                    ) : (
                      "Sign In"
                    )}
                  </button>
                </form>
                <div className="divider-container">
                  <span className="divider-text">New Patient?</span>
                </div>
                <button
                  type="button"
                  className="btn register-outline-btn w-100"
                  onClick={() => navigate("/register")}
                >
                  Create Patient Account
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;
