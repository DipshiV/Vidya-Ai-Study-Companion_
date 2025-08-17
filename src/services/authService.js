import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080/api';

class AuthService {
  constructor() {
    this.token = localStorage.getItem('token');
    this.username = localStorage.getItem('username');
    this.role = localStorage.getItem('role');
    this.userId = localStorage.getItem('userId');
  }
async signup(name, email, username, password) {
  try {
    const response = await axios.post(`${API_BASE_URL}/auth/signup`, {
      name,
      email,
      username,
      password,
      role: 'STUDENT' // important!
    });
    return { success: true, data: response.data };
  } catch (error) {
    console.error('Signup error:', error);
    return { 
      success: false, 
      error: error.response?.data || 'Signup failed' 
    };
  }
}

  async login(username, password) {
    try {
      const response = await axios.post(`${API_BASE_URL}/auth/login`, {
        username,
        password
      });

      const { token, username: userUsername, role, userId } = response.data;
      
      this.setAuthData(token, userUsername, role, userId);
      return { success: true, role };
    } catch (error) {
      console.error('Login error:', error);
      return { 
        success: false, 
        error: error.response?.data?.message || 'Login failed' 
      };
    }
  }

  setAuthData(token, username, role, userId) {
    localStorage.setItem('token', token);
    localStorage.setItem('username', username);
    localStorage.setItem('role', role);
    localStorage.setItem('userId', userId);

    this.token = token;
    this.username = username;
    this.role = role;
    this.userId = userId;
  }

  logout() {
    localStorage.clear();
    this.token = null;
    this.username = null;
    this.role = null;
    this.userId = null;
  }

  isAuthenticated() {
    return !!this.token;
  }

  getToken() {
    return this.token;
  }

  getUsername() {
    return this.username;
  }

  getRole() {
    return this.role;
  }

  getUserId() {
    return this.userId;
  }
}

export default new AuthService();