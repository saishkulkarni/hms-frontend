import { useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import api from "../api/axios";

function VerifyOtp() {
  const navigate = useNavigate();
  const location = useLocation();
  const email = location.state?.email;
  const otpSent = location.state?.otpSent;
  const hasToasted = useRef(false);

  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);
  const [resending, setResending] = useState(false);

  useEffect(() => {
    if (!email) {
      navigate("/register");
    } else if (otpSent && !hasToasted.current) {
      toast.info("Verification code sent to your email.");
      hasToasted.current = true;
    }
  }, [email, otpSent, navigate]);

  const handleVerify = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      // Matches @PatchMapping("/otp")
      await api.patch("/auth/otp", { email, otp: Number(otp) });
      navigate("/", { state: { registrationSuccess: true } });
    } catch (err) {
      toast.error(err.response?.data?.error || "Invalid OTP.");
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    setResending(true);
    try {
      // Matches @PatchMapping("/otp/{email}")
      const res = await api.patch(`/auth/otp/${email}`);
      toast.success(res.data.message || "New OTP sent!");
    } catch (err) {
        console.log(err);
        
      toast.error("Failed to resend. Try again.");
    } finally {
      setResending(false);
    }
  };

  if (!email) return null;

  return (
    <div className="login-page">
      <ToastContainer position="top-right" theme="colored" />
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-md-5 col-lg-4">
            <div className="form-card text-center shadow-lg">
              <div className="fs-1 mb-3">📧</div>
              <h4 className="fw-bold">Email Verification</h4>
              <p className="text-muted small">
                We've sent a 6-digit code to <br />
                <strong>{email}</strong>
              </p>

              <form onSubmit={handleVerify} className="mt-4">
                <div className="mb-4">
                  <input
                    type="number"
                    className="form-control text-center fs-4 fw-bold shadow-none"
                    placeholder="000000"
                    value={otp}
                    onChange={(e) => setOtp(e.target.value)}
                    required
                  />
                </div>

                <button
                  className="btn btn-primary w-100 py-2 fw-bold rounded-pill mb-3"
                  disabled={loading}
                >
                  {loading ? (
                    <span className="spinner-border spinner-border-sm"></span>
                  ) : (
                    "VERIFY & REGISTER"
                  )}
                </button>

                <button
                  type="button"
                  className="btn btn-link text-decoration-none small fw-bold"
                  onClick={handleResend}
                  disabled={resending}
                >
                  {resending ? "Sending..." : "Resend OTP"}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default VerifyOtp;
