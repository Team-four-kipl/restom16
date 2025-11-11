const API_BASE_URL = 'http://localhost:5000/api';

class ApiService {
  private getAuthHeaders() {
    const token = localStorage.getItem('token');
    return {
      'Content-Type': 'application/json',
      ...(token && { Authorization: `Bearer ${token}` }),
    };
  }

  async get(endpoint: string) {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      headers: this.getAuthHeaders(),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'API request failed');
    }

    return response.json();
  }

  async post(endpoint: string, data: any) {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      method: 'POST',
      headers: this.getAuthHeaders(),
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'API request failed');
    }

    return response.json();
  }

  async put(endpoint: string, data: any) {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      method: 'PUT',
      headers: this.getAuthHeaders(),
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'API request failed');
    }

    return response.json();
  }

  async delete(endpoint: string) {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      method: 'DELETE',
      headers: this.getAuthHeaders(),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'API request failed');
    }

    return response.json();
  }
}

export const apiService = new ApiService();

// Auth API
export const authApi = {
  sendOtp: (data: { phone: string; digits?: number }) => apiService.post('/auth/send-otp', data),
  verifyOtp: (data: { phone: string; otp: string }) => apiService.post('/auth/verify-otp', data),
  signup: (data: { name: string; email: string; phone: string; password: string }) => apiService.post('/auth/signup', data),
  login: (data: { email: string; password: string }) => apiService.post('/auth/login', data),
};

// Restaurants API
export const restaurantsApi = {
  getAll: () => apiService.get('/restaurants'),
  getById: (id: string) => apiService.get(`/restaurants/${id}`),
  create: (data: any) => apiService.post('/restaurants', data),
  update: (id: string, data: any) => apiService.put(`/restaurants/${id}`, data),
  delete: (id: string) => apiService.delete(`/restaurants/${id}`),
  lookup: (params: { domain?: string; id?: string }) => apiService.get(`/restaurants/lookup?${new URLSearchParams(params)}`),
};

// Menus API
export const menusApi = {
  getAll: (params?: any) => apiService.get(`/menus?${new URLSearchParams(params || {})}`),
  getById: (id: string) => apiService.get(`/menus/${id}`),
  create: (data: any) => apiService.post('/menus', data),
  update: (id: string, data: any) => apiService.put(`/menus/${id}`, data),
  delete: (id: string) => apiService.delete(`/menus/${id}`),
};

// Menu Items API
export const menuItemsApi = {
  getAll: (params?: any) => apiService.get(`/menus/items?${new URLSearchParams(params || {})}`),
  getById: (id: string) => apiService.get(`/menus/items/${id}`),
  create: (data: any) => apiService.post('/menus/items', data),
  update: (id: string, data: any) => apiService.put(`/menus/items/${id}`, data),
  delete: (id: string) => apiService.delete(`/menus/items/${id}`),
};

// Orders API
export const ordersApi = {
  getAll: (params?: any) => apiService.get(`/orders?${new URLSearchParams(params || {})}`),
  getById: (id: string) => apiService.get(`/orders/${id}`),
  create: (data: any) => apiService.post('/orders', data),
  update: (id: string, data: any) => apiService.put(`/orders/${id}`, data),
  delete: (id: string) => apiService.delete(`/orders/${id}`),
};

// Payments API
export const paymentsApi = {
  getAll: (params?: any) => apiService.get(`/payments?${new URLSearchParams(params || {})}`),
  getById: (id: string) => apiService.get(`/payments/${id}`),
  create: (data: any) => apiService.post('/payments/create', data),
  update: (id: string, data: any) => apiService.put(`/payments/${id}`, data),
  delete: (id: string) => apiService.delete(`/payments/${id}`),
};

// Tables API
export const tablesApi = {
  getAll: (params?: any) => apiService.get(`/tables?${new URLSearchParams(params || {})}`),
  getById: (id: string) => apiService.get(`/tables/${id}`),
  create: (data: any) => apiService.post('/tables', data),
  update: (id: string, data: any) => apiService.put(`/tables/${id}`, data),
  delete: (id: string) => apiService.delete(`/tables/${id}`),
};

// Users API
export const usersApi = {
  getAll: () => apiService.get('/users'),
  getById: (id: string) => apiService.get(`/users/${id}`),
  update: (id: string, data: any) => apiService.put(`/users/${id}`, data),
  delete: (id: string) => apiService.delete(`/users/${id}`),
};