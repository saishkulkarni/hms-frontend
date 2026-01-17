import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import api from "../api/axios";
import "../styles/login.css";

function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.patch(`/auth/forgot-password/${email}`);
      // Navigate immediately with 'otpSent' state
      navigate("/reset-password", {
        state: { email, otpSent: true },
        replace: true,
      });
    } catch (err) {
      toast.error(err.response?.data?.error || "Failed to send OTP.");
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
                  <div className="brand-icon mb-2">📩</div>
                  <h3 className="brand-title mb-1">Reset Password</h3>
                  <p className="text-muted small">Enter email to receive OTP</p>
                </div>
                <form onSubmit={handleSubmit}>
                  <div className="mb-4">
                    <label className="form-label text-uppercase small fw-bold">
                      Email Address
                    </label>
                    <input
                      type="email"
                      className="form-control shadow-none"
                      placeholder="Enter email here"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                  </div>
                  <button
                    type="submit"
                    className="btn btn-primary login-submit-btn w-100 mb-3"
                    disabled={loading}
                  >
                    {loading ? (
                      <span className="spinner-border spinner-border-sm"></span>
                    ) : (
                      "SEND OTP"
                    )}
                  </button>
                  <div className="text-center">
                    <Link
                      to="/"
                      className="forgot-link small fw-bold text-decoration-none"
                    >
                      ← BACK TO LOGIN
                    </Link>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ForgotPassword;
