import { useState } from "react";
import { toast, ToastContainer } from "react-toastify";
import { enrollDoctor } from "../../api/adminApi";
import CommonNavbar from "../../components/CommonNavbar";

function EnrollDoctor() {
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
      const res = await enrollDoctor(form);
      toast.success(res.data.message || "Doctor enrolled successfully!");
      setForm({});
    } catch (err) {
      const errorData = err.response?.data?.error;
      if (typeof errorData === "object") {
        setErrors(errorData);
      } else {
        toast.error(
          errorData || "Enrollment failed. Please check the details.",
        );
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
          <div className="col-lg-9">
            <div className="form-card border-0 shadow-sm">
              <header className="mb-4 border-bottom pb-3">
                <h4 className="fw-bold text-primary m-0">
                  Medical Practitioner Enrollment
                </h4>
                <p className="text-muted small">
                  Register a new doctor to the hospital management system.
                </p>
              </header>

              <form onSubmit={handleSubmit} noValidate>
                {/* Section: Basic Information */}
                <div className="form-section mb-4">
                  <h6 className="section-title mb-3">
                    <span className="badge bg-primary-subtle text-primary me-2">
                      1
                    </span>
                    Basic Information
                  </h6>
                  <div className="row g-3">
                    <div className="col-md-6">
                      <label className="form-label">Full Name</label>
                      <input
                        type="text"
                        name="name"
                        className={`form-control ${errors.name ? "is-invalid" : ""}`}
                        placeholder="Dr. John Doe"
                        value={form.name || ""}
                        onChange={handleChange}
                      />
                      {errors.name && (
                        <div className="invalid-feedback">{errors.name}</div>
                      )}
                    </div>
                    <div className="col-md-6">
                      <label className="form-label">Email Address</label>
                      <input
                        type="email"
                        name="email"
                        className={`form-control ${errors.email ? "is-invalid" : ""}`}
                        placeholder="doctor@hospital.com"
                        value={form.email || ""}
                        onChange={handleChange}
                      />
                      {errors.email && (
                        <div className="invalid-feedback">{errors.email}</div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Section: Contact & Security */}
                <div className="form-section mb-4">
                  <h6 className="section-title mb-3">
                    <span className="badge bg-primary-subtle text-primary me-2">
                      2
                    </span>
                    Contact & Security
                  </h6>
                  <div className="row g-3">
                    <div className="col-md-6">
                      <label className="form-label">Phone Number</label>
                      <input
                        type="number"
                        name="phoneNumber"
                        className={`form-control ${errors.phoneNumber ? "is-invalid" : ""}`}
                        placeholder="9876543210"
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
                      <label className="form-label">Access Password</label>
                      <input
                        type="password"
                        name="password"
                        className={`form-control ${errors.password ? "is-invalid" : ""}`}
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

                {/* Section: Professional Details */}
                <div className="form-section mb-4">
                  <h6 className="section-title mb-3">
                    <span className="badge bg-primary-subtle text-primary me-2">
                      3
                    </span>
                    Professional Details
                  </h6>
                  <div className="row g-3 mb-3">
                    <div className="col-md-6">
                      <label className="form-label">Specialization</label>
                      <input
                        type="text"
                        name="specialization"
                        className={`form-control ${errors.specialization ? "is-invalid" : ""}`}
                        placeholder="Cardiology, Neurology, etc."
                        value={form.specialization || ""}
                        onChange={handleChange}
                      />
                      {errors.specialization && (
                        <div className="invalid-feedback">
                          {errors.specialization}
                        </div>
                      )}
                    </div>
                    <div className="col-md-6">
                      <label className="form-label">Experience (Years)</label>
                      <input
                        type="number"
                        name="experience"
                        className={`form-control ${errors.experience ? "is-invalid" : ""}`}
                        placeholder="e.g. 5"
                        value={form.experience || ""}
                        onChange={handleChange}
                      />
                      {errors.experience && (
                        <div className="invalid-feedback">
                          {errors.experience}
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="row g-3">
                    <div className="col-md-6">
                      <label className="form-label">License Number</label>
                      <input
                        type="text"
                        name="licenceNumber"
                        className={`form-control ${errors.licenceNumber ? "is-invalid" : ""}`}
                        placeholder="MED-123456"
                        value={form.licenceNumber || ""}
                        onChange={handleChange}
                      />
                      {errors.licenceNumber && (
                        <div className="invalid-feedback">
                          {errors.licenceNumber}
                        </div>
                      )}
                    </div>
                    <div className="col-md-6">
                      <label className="form-label">Clinic/Home Address</label>
                      <input
                        type="text"
                        name="address"
                        className={`form-control ${errors.address ? "is-invalid" : ""}`}
                        placeholder="Street, City, State"
                        value={form.address || ""}
                        onChange={handleChange}
                      />
                      {errors.address && (
                        <div className="invalid-feedback">{errors.address}</div>
                      )}
                    </div>
                  </div>
                </div>

                <div className="text-end pt-3">
                  <button
                    type="submit"
                    className="btn btn-primary px-5 py-2 fw-bold rounded-pill shadow-sm"
                    disabled={loading}
                  >
                    {loading ? (
                      <>
                        <span className="spinner-border spinner-border-sm me-2"></span>
                        Processing...
                      </>
                    ) : (
                      "Enroll Practitioner"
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

export default EnrollDoctor;
