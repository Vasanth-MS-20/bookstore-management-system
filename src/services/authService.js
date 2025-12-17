const API_URL = "http://localhost:3000";

const generateMockToken = (user) => {
  const payload = {
    id: user.id,
    email: user.email,
    role: user.role,
    name: user.name,
    exp: Date.now() + 24 * 60 * 60 * 1000, // 24 hours
  };

  return btoa(JSON.stringify(payload));
};

const decodeMockToken = (token) => {
  try {
    return JSON.parse(atob(token));
  } catch {
    return null;
  }
};

const isTokenExpired = (token) => {
  const decoded = decodeMockToken(token);
  if (!decoded || !decoded.exp) return true;
  return Date.now() > decoded.exp;
};

export const authService = {

  register: async (userData) => {
    const response = await fetch(`${API_URL}/users?email=${userData.email}`);
    const existingUsers = await response.json();

    if (existingUsers.length > 0) {
      throw new Error("User with this email already exists");
    }

    const newUser = {
      ...userData,
      role: "user",
      createdAt: new Date().toISOString(),
    };

    const createResponse = await fetch(`${API_URL}/users`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newUser),
    });

    const user = await createResponse.json();

    const token = generateMockToken(user);

    localStorage.setItem("token", token);
    localStorage.setItem(
      "user",
      JSON.stringify({
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
      })
    );

    return { user, token };
  },

 
  login: async (email) => {     
    const response = await fetch(`${API_URL}/users?email=${email}`);
    const users = await response.json();

    // if (users.password !== password) {
    //   throw new Error("Invalid email or password");
    // }

    if (users.length === 0) {
        throw new Error('Invalid email or password');
    }

    const user = users[0];

    const token = generateMockToken(user);

    localStorage.setItem("token", token);
    localStorage.setItem(
      "user",
      JSON.stringify({
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
      })
    );

    return { user, token };
  },

  logout: () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    localStorage.removeItem("cart");
    localStorage.removeItem('bookPageNo')
  },

  getCurrentUser: () => {
    const userStr = localStorage.getItem("user");
    if (userStr) {
      return JSON.parse(userStr);
    }
    return null;
  },

  getToken: () => {
    return localStorage.getItem("token");
  },

  isAuthenticated: () => {
    const token = localStorage.getItem("token");
    if (!token) return false;

    if (isTokenExpired(token)) {
      authService.logout();
      return false;
    }

    return true;
  },

  hasRole: (role) => {
    const user = authService.getCurrentUser();
    return user && user.role === role;
  },

  isAdmin: () => {
    return authService.hasRole("admin");
  },

  updateProfile: async (userId, userData) => {
    const response = await fetch(`${API_URL}/users/${userId}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${authService.getToken()}`,
      },
      body: JSON.stringify(userData),
    });

    const updatedUser = await response.json();

    localStorage.setItem(
      "user",
      JSON.stringify({
        id: updatedUser.id,
        name: updatedUser.name,
        email: updatedUser.email,
        role: updatedUser.role,
      })
    );

    return updatedUser;
  },
};

export const getAuthHeaders = () => {
  const token = authService.getToken();
  return {
    "Content-Type": "application/json",
    Authorization: token ? `Bearer ${token}` : "",
  };
};
