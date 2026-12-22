const API_BASE = '/api';

async function request(path, options = {}) {
  const res = await fetch(`${API_BASE}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {})
    },
    ...options
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error || `Request failed (${res.status})`);
  }
  return data;
}

export const api = {
  getHealth: () => request('/health'),
  getCatalog: () => request('/catalog'),
  getVehicles: () => request('/vehicles'),
  getRoutes: (q = '') => request(`/routes${q ? `?q=${encodeURIComponent(q)}` : ''}`),
  getPackages: (category = '') => request(`/packages${category ? `?category=${encodeURIComponent(category)}` : ''}`),
  estimateFare: (payload) =>
    request('/estimate-fare', { method: 'POST', body: JSON.stringify(payload) }),
  createBooking: (payload) =>
    request('/bookings', { method: 'POST', body: JSON.stringify(payload) }),
  createEnquiry: (payload) =>
    request('/enquiries', { method: 'POST', body: JSON.stringify(payload) }),
  getReviews: () => request('/reviews'),
  createReview: (payload) =>
    request('/reviews', { method: 'POST', body: JSON.stringify(payload) })
};
