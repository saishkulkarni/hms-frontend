import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import api from "../api/axios";
import "../styles/login.css";

function ResetPassword() {
  const navigate = useNavigate();
  const location = useLocation();
  const email = location.state?.email;
  const otpSent = location.state?.otpSent;

  const [form, setForm] = useState({ otp: "", newPassword: "" });
  const [loading, setLoading] = useState(false);

  // Consistency: Handle the message arriving from ForgotPassword
  useEffect(() => {
    if (!email) {
      navigate("/forgot-password");
    } else if (otpSent) {
      toast.success("OTP sent to your email!");
      // Clean history to prevent repeated toasts
      window.history.replaceState({ email }, document.title);
    }
  }, [email, otpSent, navigate]);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const payload = {
        email,
        otp: Number(form.otp),
        newPassword: form.newPassword,
      };
      await api.patch("/auth/reset-password", payload);
      // Navigate immediately to Login
      navigate("/", { state: { resetSuccess: true }, replace: true });
    } catch (err) {
      toast.error(err.response?.data?.error || "Invalid OTP.");
    } finally {
      setLoading(false);
    }
  };

  if (!email) return null;

  return (
    <div className="login-page">
      <ToastContainer position="top-right" theme="colored" />
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-12 col-sm-10 col-md-7 col-lg-5 col-xl-4">
            <div className="card login-card p-4 shadow-sm border-0">
              <div className="card-body">
                <div className="text-center mb-4">
                  <div className="brand-icon mb-2">🔐</div>
                  <h3 className="brand-title mb-1">Verify OTP</h3>
                  <p className="text-muted small">
                    Sent to: <span className="text-dark fw-bold">{email}</span>
                  </p>
                </div>
                <form onSubmit={handleSubmit}>
                  <div className="mb-3">
                    <label className="form-label text-uppercase small fw-bold">
                      Enter OTP
                    </label>
                    <input
                      type="number"
                      name="otp"
                      className="form-control shadow-none"
                      value={form.otp}
                      onChange={handleChange}
                      placeholder="Enter OTP here"
                      required
                    />
                  </div>
                  <div className="mb-4">
                    <label className="form-label text-uppercase small fw-bold">
                      New Password
                    </label>
                    <input
                      type="password"
                      name="newPassword"
                      className="form-control shadow-none"
                      value={form.newPassword}
                      onChange={handleChange}
                      placeholder="Enter password here"
                      required
                    />
                  </div>
                  <button
                    className="btn btn-primary login-submit-btn w-100"
                    disabled={loading}
                  >
                    {loading ? (
                      <span className="spinner-border spinner-border-sm"></span>
                    ) : (
                      "UPDATE PASSWORD"
                    )}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ResetPassword;