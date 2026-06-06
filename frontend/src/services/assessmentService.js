import axios from "axios";

const API_URL = "http://localhost:5000/api/assessments";

export const saveAssessment = async (assessmentData) => {
  const token = localStorage.getItem("token");
  
  const response = await axios.post(API_URL, assessmentData, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return response.data;
};