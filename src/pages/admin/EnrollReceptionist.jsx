import { useState } from "react";
import { toast, ToastContainer } from "react-toastify";
import { enrollReceptionist } from "../../api/adminApi";
import CommonNavbar from "../../components/CommonNavbar";

function EnrollReceptionist() {
  const [form, setForm] = useState({});
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors({});
    setLoading(true);

    try {
      const res = await enrollReceptionist(form);
      toast.success(res.data.message || "Receptionist enrolled successfully!");
      setForm({});
    } catch (err) {
      const errorData = err.response?.data?.error;
      if (typeof errorData === "object") {
        setErrors(errorData);
      } else {
        toast.error(errorData || "Enrollment failed. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-light min-vh-100 pb-5">
      <CommonNavbar />
      <ToastContainer position="top-right" theme="colored" />

      <div className="container mt-5">
        <div className="row justify-content-center">
          <div className="col-lg-8 col-md-10">
            <div className="form-card border-0 shadow-sm">
              <header className="mb-4 border-bottom pb-3">
                <h4 className="fw-bold text-info m-0">
                  Staff Member Enrollment
                </h4>
                <p className="text-muted small">
                  Register a new receptionist for front-desk operations.
                </p>
              </header>

              <form onSubmit={handleSubmit} noValidate>
                {/* Section: Basic Info */}
                <div className="form-section mb-4">
                  <h6 className="section-title mb-3 text-info">
                    <span className="badge bg-info bg-opacity-10 text-info me-2">
                      1
                    </span>
                    Personal Information
                  </h6>
                  <div className="mb-3">
                    <label className="form-label">Full Name</label>
                    <input
                      type="text"
                      name="name"
                      className={`form-control shadow-none ${errors.name ? "is-invalid" : ""}`}
                      placeholder="e.g. Sarah Connor"
                      value={form.name || ""}
                      onChange={handleChange}
                    />
                    {errors.name && (
                      <div className="invalid-feedback">{errors.name}</div>
                    )}
                  </div>

                  <div className="mb-3">
                    <label className="form-label">Email Address</label>
                    <input
                      type="email"
                      name="email"
                      className={`form-control shadow-none ${errors.email ? "is-invalid" : ""}`}
                      placeholder="reception@hospital.com"
                      value={form.email || ""}
                      onChange={handleChange}
                    />
                    {errors.email && (
                      <div className="invalid-feedback">{errors.email}</div>
                    )}
                  </div>
                </div>

                {/* Section: Contact & Security */}
                <div className="form-section mb-4">
                  <h6 className="section-title mb-3 text-info">
                    <span className="badge bg-info bg-opacity-10 text-info me-2">
                      2
                    </span>
                    Contact & Access
                  </h6>
                  <div className="row g-3">
                    <div className="col-md-6">
                      <label className="form-label">Phone Number</label>
                      <input
                        type="number"
                        name="phoneNumber"
                        className={`form-control shadow-none ${errors.phoneNumber ? "is-invalid" : ""}`}
                        placeholder="Mobile number"
                        value={form.phoneNumber || ""}
                        onChange={handleChange}
                      />
                      {errors.phoneNumber && (
                        <div className="invalid-feedback">
                          {errors.phoneNumber}
                        </div>
                      )}
                    </div>
                    <div className="col-md-6">
                      <label className="form-label">Login Password</label>
                      <input
                        type="password"
                        name="password"
                        className={`form-control shadow-none ${errors.password ? "is-invalid" : ""}`}
                        placeholder="••••••••"
                        value={form.password || ""}
                        onChange={handleChange}
                      />
                      {errors.password && (
                        <div className="invalid-feedback">
                          {errors.password}
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Section: Address */}
                <div className="form-section mb-4">
                  <h6 className="section-title mb-3 text-info">
                    <span className="badge bg-info bg-opacity-10 text-info me-2">
                      3
                    </span>
                    Location Details
                  </h6>
                  <div className="mb-2">
                    <label className="form-label">Residential Address</label>
                    <textarea
                      name="address"
                      rows="2"
                      className={`form-control shadow-none ${errors.address ? "is-invalid" : ""}`}
                      placeholder="Street, Apartment, City"
                      value={form.address || ""}
                      onChange={handleChange}
                    ></textarea>
                    {errors.address && (
                      <div className="invalid-feedback">{errors.address}</div>
                    )}
                  </div>
                </div>

                <div className="text-end pt-2">
                  <button
                    type="submit"
                    className="btn btn-info px-5 py-2 fw-bold text-white rounded-pill shadow-sm transition-all"
                    disabled={loading}
                  >
                    {loading ? (
                      <>
                        <span className="spinner-border spinner-border-sm me-2"></span>
                        Enrolling...
                      </>
                    ) : (
                      "Enroll Staff Member"
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default EnrollReceptionist;