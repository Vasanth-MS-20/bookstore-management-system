import { authService } from "../../services/authService";

  const getAuthHeaders = () => {
    const token = authService.getToken();
    return {
      "Content-Type": "application/json",
      Authorization: token ? `Bearer ${token}` : "",
    };
  };

const API_URL = 'http://localhost:3000';

  export const getAll = async (params = {}) => {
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
  }

  export const getById = async (id) => {
    const response = await fetch(`${API_URL}/books/${id}`);
    if (!response.ok) {
      throw new Error('Book not found');
    }
    return response.json();
  }

  // Create new book (Admin only)
  export const create = async (bookData) => {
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
  }

    // Update book (Admin only)
  export const update = async (id, bookData) => {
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
    }
  
    // Delete book (Admin only)
    export const deleteBook = async (id) => {
      const response = await fetch(`${API_URL}/books/${id}`, {
        method: 'DELETE',
        headers: getAuthHeaders()
      });
      
      if (!response.ok) {
        throw new Error('Failed to delete book');
      }
      
      return true;
    }
  
    // Search books
    export const search = async (query) => {
      const response = await fetch(`${API_URL}/books?q=${query}`);
      return response.json();
    }
  
    // Get books by genre
    export const getByGenre = async (genre) => {
      const response = await fetch(`${API_URL}/books?genre=${genre}`);
      return response.json();
    }