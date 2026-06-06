import { useEffect, useState } from "react";
import { getRecommendations } from "../services/recommendationService";

function Recommendations() {
  // 1. Changed initial state to an empty string since the backend returns a single career string
  const [recommendation, setRecommendation] = useState("");
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const data = await getRecommendations();
      
      // 2. Safely extract the string from the backend object response
      if (data && data.recommendedCareer) {
        setRecommendation(data.recommendedCareer);
      } else if (typeof data === "string") {
        setRecommendation(data); // Fallback in case it sends just a raw string
      } else {
        setErrorMsg("No recommendation data found.");
      }
    } catch (error) {
      console.error("Frontend Error Catch:", error);
      setErrorMsg(error.response?.data?.message || "Failed to load recommendations");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="container mt-5">
        <h3>Loading AI Career Insights...</h3>
      </div>
    );
  }

  if (errorMsg) {
    return (
      <div className="container mt-5">
        <div className="alert alert-danger">⚠️ {errorMsg}</div>
      </div>
    );
  }

  return (
    <div className="container mt-5">
      <h2 className="mb-4">Your AI Career Recommendation</h2>
      <div className="row justify-content-center">
        <div className="col-md-6">
          {recommendation ? (
            // 3. Removed .map() and rendered the single recommendation string directly
            <div className="card shadow p-4 mb-4 border-success text-center">
              <p className="text-muted mb-1">Based on your skills, our AI recommends:</p>
              <h2 className="text-success display-6 fw-bold">{recommendation}</h2>
            </div>
          ) : (
            <div className="alert alert-warning">No recommendations found. Please take the assessment first.</div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Recommendations;