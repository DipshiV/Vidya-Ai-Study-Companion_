import axios from 'axios';
import authService from './authService';

const API_BASE_URL = 'http://localhost:8080/api';

// Create axios instance with base configuration
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000, // 30 seconds for file uploads
});

// Request interceptor - Add JWT token to all requests
apiClient.interceptors.request.use(
  (config) => {
    const token = authService.getToken();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    
    // For file uploads, let browser set content-type
    if (config.data instanceof FormData) {
      delete config.headers['Content-Type'];
    }
    
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor - Handle authentication errors globally
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Token expired or invalid
      authService.logout();
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

class ApiService {
  // ==================== AUTHENTICATION ====================
  
  async login(username, password) {
    try {
      const response = await apiClient.post('/auth/login', { username, password });
      return { success: true, data: response.data };
    } catch (error) {
      return { 
        success: false, 
        error: error.response?.data || 'Login failed' 
      };
    }
  }

  async signup(name, email, username, password) {
    try {
      const response = await apiClient.post('/auth/signup', {
        name, email, username, password, role: 'STUDENT'
      });
      return { success: true, data: response.data };
    } catch (error) {
      return { 
        success: false, 
        error: error.response?.data || 'Registration failed' 
      };
    }
  }

  // ==================== TAGS ====================
  
  async getAllTags() {
    try {
      const response = await apiClient.get('/tags/all');
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data || 'Failed to fetch tags');
    }
  }

  // ==================== STUDY MATERIALS ====================
  
  // TEACHER: Upload material (only teachers can upload)
  async uploadMaterial(formData) {
    try {
      const response = await apiClient.post('/material/upload', formData);
      return response.data;
    } catch (error) {
      if (error.response?.status === 403) {
        throw new Error('Only teachers can upload materials');
      }
      throw new Error(error.response?.data || 'Failed to upload material');
    }
  }

  // TEACHER: Get my uploaded materials
  async getMyMaterials() {
    try {
      const response = await apiClient.get('/material/my-materials');
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data || 'Failed to fetch materials');
    }
  }

  // STUDENT: Get materials viewable by student (own + teacher uploads)
  async getStudentMaterials() {
    try {
      const response = await apiClient.get('/material/student/materials');
      return response.data;
    } catch (error) {
      if (error.response?.status === 403) {
        throw new Error('Access denied: Student role required');
      }
      throw new Error(error.response?.data || 'Failed to fetch materials');
    }
  }

  // ADMIN: Get all materials
  async getAllMaterials() {
    try {
      const response = await apiClient.get('/material/all');
      return response.data;
    } catch (error) {
      if (error.response?.status === 403) {
        throw new Error('Access denied: Admin role required');
      }
      throw new Error(error.response?.data || 'Failed to fetch materials');
    }
  }

  // Delete material (owner or admin)
  async deleteMaterial(materialId) {
    try {
      const response = await apiClient.delete(`/material/delete/${materialId}`);
      return response.data;
    } catch (error) {
      if (error.response?.status === 403) {
        throw new Error('Not authorized to delete this material');
      }
      throw new Error(error.response?.data || 'Failed to delete material');
    }
  }

  // ==================== SUMMARIES ====================
  
  // STUDENT: Get viewable materials for summary generation
  async getViewableMaterials() {
    try {
      const response = await apiClient.get('/summary/student/viewable-materials');
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data || 'Failed to fetch viewable materials');
    }
  }

  // STUDENT: Get my summaries
  async getMySummaries() {
    try {
      const response = await apiClient.get('/summary/student/summaries');
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data || 'Failed to fetch summaries');
    }
  }

  // Generate summary (students can generate for viewable materials)
  async generateSummary(materialId, langCode = 'en') {
    try {
      const formData = new FormData();
      formData.append('materialId', materialId);
      formData.append('langCode', langCode);
      
      const response = await apiClient.post('/summary/generate', formData);
      return response.data;
    } catch (error) {
      if (error.response?.status === 403) {
        throw new Error('You are not authorized to summarize this material');
      }
      throw new Error(error.response?.data || 'Failed to generate summary');
    }
  }

  // Translate existing summary
  async translateSummary(summaryId, langCode) {
    try {
      const formData = new FormData();
      formData.append('summaryId', summaryId);
      formData.append('langCode', langCode);
      
      const response = await apiClient.post('/summary/translate', formData);
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data || 'Failed to translate summary');
    }
  }

  // Get summary for specific student and material
  async getSummaryForStudent(studentId, materialId) {
    try {
      const response = await apiClient.get(`/summary/student/${studentId}/material/${materialId}`);
      return response.data;
    } catch (error) {
      if (error.response?.status === 404) {
        return null; // Summary not found
      }
      throw new Error(error.response?.data || 'Failed to fetch summary');
    }
  }

  // Delete summary
  async deleteSummary(summaryId) {
    try {
      const response = await apiClient.delete(`/summary/delete/${summaryId}`);
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data || 'Failed to delete summary');
    }
  }

  // ==================== FEEDBACK ====================
  
  // Submit feedback (any authenticated user)
  async submitFeedback(feedbackData) {
    try {
      const response = await apiClient.post('/feedback/submit', feedbackData);
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data || 'Failed to submit feedback');
    }
  }

  // Get my feedback
  async getMyFeedback() {
    try {
      const response = await apiClient.get('/feedback/my');
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data || 'Failed to fetch feedback');
    }
  }

  // ADMIN: Get all feedbacks
  async getAllFeedbacks() {
    try {
      const response = await apiClient.get('/feedback/all');
      return response.data;
    } catch (error) {
      if (error.response?.status === 403) {
        throw new Error('Only admin can view all feedbacks');
      }
      throw new Error(error.response?.data || 'Failed to fetch feedbacks');
    }
  }

  // TEACHER: Get all student feedbacks
  async getStudentFeedbacks() {
    try {
      const response = await apiClient.get('/feedback/students');
      return response.data;
    } catch (error) {
      if (error.response?.status === 403) {
        throw new Error('Only teachers can view student feedbacks');
      }
      throw new Error(error.response?.data || 'Failed to fetch student feedbacks');
    }
  }

  // Delete feedback (owner or admin)
  async deleteFeedback(feedbackId) {
    try {
      const response = await apiClient.delete(`/feedback/${feedbackId}`);
      return response.data;
    } catch (error) {
      if (error.response?.status === 403) {
        throw new Error('You are not authorized to delete this feedback');
      }
      throw new Error(error.response?.data || 'Failed to delete feedback');
    }
  }

  // ADMIN: Get feedbacks by user
  async getFeedbackByUser(userId) {
    try {
      const response = await apiClient.get(`/feedback/user/${userId}`);
      return response.data;
    } catch (error) {
      if (error.response?.status === 403) {
        throw new Error('Only admin can view user feedbacks');
      }
      throw new Error(error.response?.data || 'Failed to fetch user feedbacks');
    }
  }

  // ==================== ADMIN MANAGEMENT ====================
  
  // ADMIN: Get all users
  async getAllUsers() {
    try {
      const response = await apiClient.get('/admin/users');
      return response.data;
    } catch (error) {
      if (error.response?.status === 403) {
        throw new Error('Access denied: Admin role required');
      }
      throw new Error(error.response?.data || 'Failed to fetch users');
    }
  }

  // ADMIN: Get all teachers
  async getAllTeachers() {
    try {
      const response = await apiClient.get('/admin/teachers');
      return response.data;
    } catch (error) {
      if (error.response?.status === 403) {
        throw new Error('Access denied: Admin role required');
      }
      throw new Error(error.response?.data || 'Failed to fetch teachers');
    }
  }

  // ADMIN: Add teacher
  async addTeacher(teacherData) {
    try {
      const response = await apiClient.post('/admin/add-teacher', teacherData);
      return response.data;
    } catch (error) {
      if (error.response?.status === 403) {
        throw new Error('Access denied: Admin role required');
      }
      throw new Error(error.response?.data || 'Failed to add teacher');
    }
  }

  // ADMIN: Delete teacher
  async deleteTeacher(teacherId) {
    try {
      const response = await apiClient.delete(`/admin/delete-teacher/${teacherId}`);
      return response.data;
    } catch (error) {
      if (error.response?.status === 403) {
        throw new Error('Access denied: Admin role required');
      }
      throw new Error(error.response?.data || 'Failed to delete teacher');
    }
  }

  // ADMIN: Delete user
  async deleteUser(userId) {
    try {
      const response = await apiClient.delete(`/admin/user/${userId}`);
      return response.data;
    } catch (error) {
      if (error.response?.status === 403) {
        throw new Error('Access denied: Admin role required');
      }
      throw new Error(error.response?.data || 'Failed to delete user');
    }
  }

  // ADMIN: Change user password
  async changeUserPassword(userId, newPassword) {
    try {
      const formData = new FormData();
      formData.append('newPassword', newPassword);
      
      const response = await apiClient.put(`/admin/user/${userId}/change-password`, formData);
      return response.data;
    } catch (error) {
      if (error.response?.status === 403) {
        throw new Error('Access denied: Admin role required');
      }
      throw new Error(error.response?.data || 'Failed to change user password');
    }
  }

  // ==================== UTILITY METHODS ====================
  
  // Check if user has permission for an action
  hasPermission(userRole, requiredRole) {
    const roleHierarchy = {
      'STUDENT': 1,
      'TEACHER': 2,
      'ADMIN': 3
    };
    
    return roleHierarchy[userRole] >= roleHierarchy[requiredRole];
  }

  // Handle API errors with proper messaging
  handleError(error, defaultMessage) {
    if (error.response) {
      return new Error(error.response.data || defaultMessage);
    } else if (error.request) {
      return new Error('Network error - please check your connection');
    } else {
      return new Error(defaultMessage);
    }
  }
}

export default new ApiService();
