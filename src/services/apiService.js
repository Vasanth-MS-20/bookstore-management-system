import { getAuthHeaders } from './authService';

const API_URL = 'http://localhost:3000';

export const booksAPI = {
  getAll: async (params = {}) => {
    const { page = 1, limit = 10, search = '', genre = '' } = params;
    
    let url = `${API_URL}/books?_page=${page}&_limit=${limit}`;
    
    if (search) {
      url += `&q=${search}`;
    }
    
    if (genre) {
      url += `&genre=${genre}`;
    }

    const response = await fetch(url);
    const books = await response.json();
    const total = response.headers.get('X-Total-Count');
    
    return { books, total: parseInt(total) || books.length };
  },

  getAllBooks: async () => {
    const response = await fetch(`${API_URL}/books`);
    if (!response.ok) {
      throw new Error('Book not found');
    }
    const books = await response.json();
    return books;
  },

  getById: async (id) => {
    const response = await fetch(`${API_URL}/books/${id}`);
    if (!response.ok) {
      throw new Error('Book not found');
    }
    return response.json();
  },

  create: async (bookData) => {
    const response = await fetch(`${API_URL}/books`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify({
        ...bookData,
        createdAt: new Date().toISOString()
      })
    });
    
    if (!response.ok) {
      throw new Error('Failed to create book');
    }
    
    return response.json();
  },

  update: async (id, bookData) => {
    const response = await fetch(`${API_URL}/books/${id}`, {
      method: 'PUT',
      headers: getAuthHeaders(),
      body: JSON.stringify({
        ...bookData,
        updatedAt: new Date().toISOString()
      })
    });
    
    if (!response.ok) {
      throw new Error('Failed to update book');
    }
    
    return response.json();
  },

  delete: async (id) => {
    const response = await fetch(`${API_URL}/books/${id}`, {
      method: 'DELETE',
      headers: getAuthHeaders()
    });
    
    if (!response.ok) {
      throw new Error('Failed to delete book');
    }
    
    return true;
  },

  search: async (query) => {
    const response = await fetch(`${API_URL}/books?q=${query}`);
    return response.json();
  },

  getByGenre: async (genre) => {
    const response = await fetch(`${API_URL}/books?genre=${genre}`);
    return response.json();
  }
};

export const ordersAPI = {
  getAll: async (params = {}) => {
    const { page = 1, limit = 10, status = '' } = params;
    
    let url = `${API_URL}/orders?_page=${page}&_limit=${limit}&_sort=createdAt&_order=desc`;
    
    if (status) {
      url += `&status=${status}`;
    }

    const response = await fetch(url, {
      headers: getAuthHeaders()
    });
    
    const orders = await response.json();
    const total = response.headers.get('X-Total-Count');
    
    return { orders, total: parseInt(total) || orders.length };
  },

  getAllOrders: async () => {
    const response = await fetch(`${API_URL}/orders`);
    if (!response.ok) {
      throw new Error('Book not found');
    }
    const orders = await response.json();
    return orders;
  },

  getById: async (id) => {
    const response = await fetch(`${API_URL}/orders/${id}`, {
      headers: getAuthHeaders()
    });
    
    if (!response.ok) {
      throw new Error('Order not found');
    }
    
    return response.json();
  },

  getByUserId: async (userId) => {
    const response = await fetch(`${API_URL}/orders?userId=${userId}`, {
      headers: getAuthHeaders()
    });
    
    return response.json();
  },

  create: async (orderData) => {
    const response = await fetch(`${API_URL}/orders`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify({
        ...orderData,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      })
    });
    
    if (!response.ok) {
      throw new Error('Failed to create order');
    }
    
    return response.json();
  },

  updateStatus: async (id, status) => {
    const order = await ordersAPI.getById(id);
    
    const response = await fetch(`${API_URL}/orders/${id}`, {
      method: 'PUT',
      headers: getAuthHeaders(),
      body: JSON.stringify({
        ...order,
        status,
        updatedAt: new Date().toISOString()
      })
    });
    
    if (!response.ok) {
      throw new Error('Failed to update order status');
    }
    
    return response.json();
  },

  cancel: async (id) => {
    return ordersAPI.updateStatus(id, 'cancelled');
  }
};

export const usersAPI = {
  getById: async (id) => {
    const response = await fetch(`${API_URL}/users/${id}`, {
      headers: getAuthHeaders()
    });
    
    if (!response.ok) {
      throw new Error('User not found');
    }
    
    return response.json();
  },

  getAllUsers: async () => {
    const response = await fetch(`${API_URL}/users`);
    if (!response.ok) {
      throw new Error('Book not found');
    }
    const users = await response.json();
    return users;
  },

  update: async (id, userData) => {
    const response = await fetch(`${API_URL}/users/${id}`, {
      method: 'PATCH',
      headers: getAuthHeaders(),
      body: JSON.stringify(userData)
    });
    
    if (!response.ok) {
      throw new Error('Failed to update profile');
    }
    
    return response.json();
  }
};