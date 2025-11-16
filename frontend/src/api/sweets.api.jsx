import apiClient from './apiClient.jsx';

export const getAllSweets = async () => {
  const response = await apiClient.get('/sweets');
  return response.data;
};

export const searchSweets = async (params) => {
  const response = await apiClient.get('/sweets/search', { params });
  return response.data;
};

export const getSweetById = async (id) => {
  const response = await apiClient.get(`/sweets/${id}`);
  return response.data;
};

export const createSweet = async (sweetData) => {
  const response = await apiClient.post('/sweets', sweetData);
  return response.data;
};

export const updateSweet = async (id, sweetData) => {
  const response = await apiClient.put(`/sweets/${id}`, sweetData);
  return response.data;
};

export const deleteSweet = async (id) => {
  const response = await apiClient.delete(`/sweets/${id}`);
  return response.data;
};

export const purchaseSweet = async (id, quantity) => {
  const response = await apiClient.post(`/sweets/${id}/purchase`, { quantity });
  return response.data;
};

export const restockSweet = async (id, quantity) => {
  const response = await apiClient.post(`/sweets/${id}/restock`, { quantity });
  return response.data;
};

