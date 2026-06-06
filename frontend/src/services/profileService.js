import axios from "axios";

const API_URL =
  "http://localhost:5000/api/profile";

export const saveProfile = async (
  profileData
) => {
  const token =
    localStorage.getItem("token");

  const response = await axios.post(
    API_URL,
    profileData,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return response.data;
};

export const getProfile = async () => {
  const token =
    localStorage.getItem("token");

  const response = await axios.get(
    API_URL,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return response.data;
};