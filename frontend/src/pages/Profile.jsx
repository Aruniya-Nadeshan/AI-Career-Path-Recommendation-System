import { useState, useEffect } from "react";
import { saveProfile, getProfile } from "../services/profileService";

function Profile() {
  const [formData, setFormData] = useState({
    fullName: "",
    university: "",
    degreeProgram: "",
    yearOfStudy: "",
    gpa: "",
    careerInterest: "",
  });

  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    try {
      const profile = await getProfile();
      if (profile) {
        setFormData(profile);
        setIsEditing(false); // If profile exists, show the display card first
      } else {
        setIsEditing(true); // If no profile exists yet, show the empty form
      }
    } catch (error) {
      console.error("Error loading profile:", error);
      setIsEditing(true);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await saveProfile(formData);
      alert("Profile Saved Successfully! 🎉");
      setIsEditing(false); // Lock it back to view mode after saving
    } catch (error) {
      alert("Error Saving Profile");
    }
  };

  if (loading) {
    return (
      <div className="container mt-5">
        <h3>Loading Student Profile...</h3>
      </div>
    );
  }

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-8">
          
          {/* VIEW MODE: If not editing, display the data in a beautiful card */}
          {!isEditing ? (
            <div className="card shadow border-0 p-4 bg-white rounded">
              <div className="d-flex justify-content-between align-items-center mb-4">
                <h2 className="text-primary mb-0">Student Profile Summary</h2>
                <button 
                  className="btn btn-outline-secondary btn-sm"
                  onClick={() => setIsEditing(true)}
                >
                  ✏️ Edit Profile
                </button>
              </div>
              <hr />
              <div className="row g-3">
                <div className="col-sm-6">
                  <strong>Full Name:</strong> <p className="text-muted">{formData.fullName || "Not provided"}</p>
                </div>
                <div className="col-sm-6">
                  <strong>University:</strong> <p className="text-muted">{formData.university || "Not provided"}</p>
                </div>
                <div className="col-sm-6">
                  <strong>Degree Program:</strong> <p className="text-muted">{formData.degreeProgram || "Not provided"}</p>
                </div>
                <div className="col-sm-6">
                  <strong>Year of Study:</strong> <p className="text-muted">Year {formData.yearOfStudy || "N/A"}</p>
                </div>
                <div className="col-sm-6">
                  <strong>Current GPA:</strong> <p className="text-muted">{formData.gpa || "N/A"}</p>
                </div>
                <div className="col-sm-6">
                  <strong>Career Interest:</strong> <p className="bg-light p-2 rounded text-success fw-bold d-inline-block mt-1">{formData.careerInterest || "Not specified"}</p>
                </div>
              </div>
            </div>
          ) : (
            
            /* EDIT MODE: Show the input form fields */
            <div className="card shadow border-0 p-4 bg-white rounded">
              <div className="d-flex justify-content-between align-items-center mb-4">
                <h2 className="text-primary mb-0">Update Profile Details</h2>
                {formData.fullName && (
                  <button 
                    className="btn btn-sm btn-link text-decoration-none"
                    onClick={() => setIsEditing(false)}
                  >
                    Cancel
                  </button>
                )}
              </div>
              <form onSubmit={handleSubmit}>
                <label className="form-label fw-semibold">Full Name</label>
                <input
                  className="form-control mb-3"
                  name="fullName"
                  placeholder="e.g. Jane Doe"
                  value={formData.fullName}
                  onChange={handleChange}
                  required
                />

                <label className="form-label fw-semibold">University</label>
                <input
                  className="form-control mb-3"
                  name="university"
                  placeholder="University Name"
                  value={formData.university}
                  onChange={handleChange}
                />

                <label className="form-label fw-semibold">Degree Program</label>
                <input
                  className="form-control mb-3"
                  name="degreeProgram"
                  placeholder="e.g. BSc in Computer Science"
                  value={formData.degreeProgram}
                  onChange={handleChange}
                />

                <div className="row">
                  <div className="col-md-6">
                    <label className="form-label fw-semibold">Year of Study</label>
                    <input
                      className="form-control mb-3"
                      name="yearOfStudy"
                      type="number"
                      placeholder="e.g. 3"
                      value={formData.yearOfStudy}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label fw-semibold">GPA</label>
                    <input
                      className="form-control mb-3"
                      name="gpa"
                      type="number"
                      step="0.01"
                      placeholder="e.g. 3.85"
                      value={formData.gpa}
                      onChange={handleChange}
                    />
                  </div>
                </div>

                <label className="form-label fw-semibold">Career Interest</label>
                <input
                  className="form-control mb-3"
                  name="careerInterest"
                  placeholder="e.g. Machine Learning, Web Dev"
                  value={formData.careerInterest}
                  onChange={handleChange}
                />

                <button className="btn btn-primary w-100 mt-2 shadow-sm">
                  💾 Save Profile Details
                </button>
              </form>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}

export default Profile;