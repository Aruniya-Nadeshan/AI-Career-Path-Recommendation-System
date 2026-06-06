import { useState } from "react";
import { saveAssessment } from "../services/assessmentService";

function Assessment() {
  const [formData, setFormData] = useState({
    python: 5,
    java: 5,
    webDevelopment: 5,
    machineLearning: 5,
    networking: 5,
    uiux: 5,
    dataAnalysis: 5,
    problemSolving: 5,
    cloudComputing: 5,
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: Number(e.target.value),
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // This calls our updated service that sends your login token
      await saveAssessment(formData);
      alert("Assessment Saved Successfully! 🎉");
      console.log("Saved Data:", formData);
    } catch (error) {
      console.error("Assessment Saving Error:", error);
      alert(error.response?.data?.message || "Error Saving Assessment");
    }
  };

  return (
    <div className="container mt-5">
      <h2 className="mb-4">Skills Assessment</h2>
      <form onSubmit={handleSubmit} className="shadow p-4 bg-white rounded">
        {Object.keys(formData).map((skill) => (
          <div className="mb-3" key={skill}>
            <label className="form-label text-capitalize">
              {skill.replace(/([A-Z])/g, " $1")} (1-10)
            </label>
            <input
              type="number"
              name={skill}
              min="1"
              max="10"
              className="form-control"
              value={formData[skill]}
              onChange={handleChange}
            />
          </div>
        ))}
        <button type="submit" className="btn btn-primary w-100 mt-3">
          Submit Assessment
        </button>
      </form>
    </div>
  );
}

export default Assessment;