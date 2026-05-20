import axios from "axios";

const API_BASE_URL = "http://localhost:5000/api/records";

export const fetchRecords = async () => {
  const response = await axios.get(API_BASE_URL);
  return response.data;
};

export const createRecord = async (payload) => {
  const response = await axios.post(API_BASE_URL, payload);
  return response.data;
};

export const updateRecord = async (id, payload) => {
  const response = await axios.put(`${API_BASE_URL}/${id}`, payload);
  return response.data;
};

export const deleteRecord = async (id) => {
  const response = await axios.delete(`${API_BASE_URL}/${id}`);
  return response.data;
};
