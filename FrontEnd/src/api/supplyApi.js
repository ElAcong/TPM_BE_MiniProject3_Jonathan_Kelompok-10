const API_BASE_URL = 'http://localhost:3000/api';

const request = async (endpoint, options = {}) => {
  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  });

  // Khusus DELETE yang mengembalikan 204 No Content (body kosong)
  if (response.status === 204) {
    return null;
  }

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || 'Terjadi kesalahan pada server.');
  }

  return result.data;
};

export const fetchCategories = () => request('/categories');

export const fetchOrders = () => request('/orders');

export const createOrder = (payload) =>
  request('/orders', {
    method: 'POST',
    body: JSON.stringify(payload),
  });

export const updateOrder = (id, payload) =>
  request(`/orders/${id}`, {
    method: 'PUT',
    body: JSON.stringify(payload),
  });

export const deleteOrder = (id) =>
  request(`/orders/${id}`, {
    method: 'DELETE',
  });