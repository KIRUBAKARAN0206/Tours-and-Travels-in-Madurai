import {
  DEFAULT_CATALOG,
  computeFareLocal,
  createLocalBookingResponse,
  createLocalEnquiryResponse
} from '../data/catalogFallback';

const API_BASE = '/api';

async function request(path, options = {}) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 3500);
  try {
    const res = await fetch(`${API_BASE}${path}`, {
      headers: {
        'Content-Type': 'application/json',
        ...(options.headers || {})
      },
      signal: controller.signal,
      ...options
    });
    const contentType = res.headers.get('content-type') || '';
    if (!contentType.includes('application/json')) {
      throw new Error('Static environment');
    }
    const data = await res.json();
    if (!res.ok) {
      throw new Error(data.error || `Request failed (${res.status})`);
    }
    return data;
  } finally {
    clearTimeout(timer);
  }
}

export const api = {
  getCatalog: async () => {
    try {
      const data = await request('/catalog');
      return data?.vehicles?.length ? data : DEFAULT_CATALOG;
    } catch {
      return DEFAULT_CATALOG;
    }
  },
  estimateFare: async (payload) => {
    try {
      return await request('/estimate-fare', { method: 'POST', body: JSON.stringify(payload) });
    } catch {
      return computeFareLocal(payload);
    }
  },
  createBooking: async (payload) => {
    try {
      return await request('/bookings', { method: 'POST', body: JSON.stringify(payload) });
    } catch (err) {
      if (err.message && /required|valid/i.test(err.message)) {
        throw err;
      }
      return createLocalBookingResponse(payload);
    }
  },
  createEnquiry: async (payload) => {
    try {
      return await request('/enquiries', { method: 'POST', body: JSON.stringify(payload) });
    } catch (err) {
      if (err.message && /required|valid/i.test(err.message)) {
        throw err;
      }
      return createLocalEnquiryResponse(payload);
    }
  }
};
