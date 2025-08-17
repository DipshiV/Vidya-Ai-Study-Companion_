import React, { useState, useEffect } from 'react';
import apiService from '../services/apiService';
import authService from '../services/authService';

const AdminDashboard = ({ activeTab = 'users' }) => {
  // State management
  const [users, setUsers] = useState([]);
  const [teachers, setTeachers] = useState([]);
  const [feedbacks, setFeedbacks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  
  // Form states
  const [addTeacherForm, setAddTeacherForm] = useState({
    name: '',
    email: '',
    username: '',
    password: ''
  });
  const [passwordForm, setPasswordForm] = useState({
    oldPassword: '',
    newPassword: '',
    confirmPassword: ''
  });
  const [changeUserPasswordForm, setChangeUserPasswordForm] = useState({
    userId: '',
    newPassword: ''
  });

  // Load initial data
  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      setLoading(true);
      setError('');
      
      const [usersData, teachersData, feedbacksData] = await Promise.all([
        apiService.getAllUsers(),
        apiService.getAllTeachers(),
        apiService.getAllFeedbacks()
      ]);
      
      setUsers(usersData);
      setTeachers(teachersData);
      setFeedbacks(feedbacksData);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // ==================== USER MANAGEMENT ====================
  
  const handleAddTeacher = async (e) => {
    e.preventDefault();
    const { name, email, username, password } = addTeacherForm;

    if (!name || !email || !username || !password) {
      setError('Please fill in all fields');
      return;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    try {
      setLoading(true);
      setError('');

      await apiService.addTeacher({ name, email, username, password });
      setSuccess('Teacher added successfully!');
      setAddTeacherForm({ name: '', email: '', username: '', password: '' });

      // Refresh data
      const [updatedUsers, updatedTeachers] = await Promise.all([
        apiService.getAllUsers(),
        apiService.getAllTeachers()
      ]);
      setUsers(updatedUsers);
      setTeachers(updatedTeachers);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteUser = async (userId, userType = 'user') => {
    const confirmMessage = userType === 'teacher' 
      ? 'Are you sure you want to delete this teacher?' 
      : 'Are you sure you want to delete this user?';
    
    if (!window.confirm(confirmMessage)) return;
    
    try {
      setLoading(true);
      
      if (userType === 'teacher') {
        await apiService.deleteTeacher(userId);
      } else {
        await apiService.deleteUser(userId);
      }
      
      setSuccess(`${userType === 'teacher' ? 'Teacher' : 'User'} deleted successfully!`);
      
      // Refresh data
      const [updatedUsers, updatedTeachers] = await Promise.all([
        apiService.getAllUsers(),
        apiService.getAllTeachers()
      ]);
      setUsers(updatedUsers);
      setTeachers(updatedTeachers);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleChangeUserPassword = async (e) => {
    e.preventDefault();
    const { userId, newPassword } = changeUserPasswordForm;

    if (!userId || !newPassword) {
      setError('Please fill in all fields');
      return;
    }

    if (newPassword.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    try {
      setLoading(true);
      setError('');

      await apiService.changeUserPassword(userId, newPassword);
      setSuccess('User password changed successfully!');
      setChangeUserPasswordForm({ userId: '', newPassword: '' });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // ==================== PASSWORD CHANGE ====================
  
  const handleChangePassword = async (e) => {
    e.preventDefault();
    const { oldPassword, newPassword, confirmPassword } = passwordForm;

    if (!oldPassword || !newPassword || !confirmPassword) {
      setError('Please fill in all fields');
      return;
    }

    if (newPassword !== confirmPassword) {
      setError('New passwords do not match');
      return;
    }

    if (newPassword.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    try {
      setLoading(true);
      setError('');

      await apiService.changePassword(oldPassword, newPassword);
      setSuccess('Password changed successfully!');
      setPasswordForm({ oldPassword: '', newPassword: '', confirmPassword: '' });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // ==================== UTILITY FUNCTIONS ====================
  
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString();
  };

  const getRoleBadge = (role) => {
    const badges = {
      'STUDENT': 'badge bg-info',
      'TEACHER': 'badge bg-warning',
      'ADMIN': 'badge bg-danger'
    };
    return badges[role] || 'badge bg-secondary';
  };

  // ==================== RENDER SECTIONS ====================
  
  const renderUserManagement = () => (
    <div className="dashboard-section">
      <div className="section-header">
        <h2>👥 User Management</h2>
        <p className="text-muted">Manage all users in the system</p>
      </div>
      
      {error && <div className="alert alert-danger">{error}</div>}
      {success && <div className="alert alert-success">{success}</div>}
      
      {loading ? (
        <div className="text-center">
          <div className="spinner-border" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      ) : (
        <div className="card">
          <div className="card-header">
            <h5 className="mb-0">All Users ({users.length})</h5>
          </div>
          <div className="card-body">
            <div className="table-responsive">
              <table className="table table-hover">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Username</th>
                    <th>Email</th>
                    <th>Role</th>
                   
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((user) => (
                    <tr key={user.id}>
                      <td>{user.name}</td>
                      <td>{user.username}</td>
                      <td>{user.email}</td>
                      <td>
                        <span className={getRoleBadge(user.role)}>
                          {user.role}
                        </span>
                      </td>
                      
                      <td>
                        <div className="btn-group" role="group">
                          <button
                            className="btn btn-outline-primary btn-sm"
                            onClick={() => setChangeUserPasswordForm({ 
                              ...changeUserPasswordForm, 
                              userId: user.id 
                            })}
                            title="Change Password"
                          >
                            <i className="fas fa-key"></i>
                          </button>
                          {user.role !== 'ADMIN' && (
                            <button
                              className="btn btn-outline-danger btn-sm"
                              onClick={() => handleDeleteUser(user.id, user.role === 'TEACHER' ? 'teacher' : 'user')}
                              title="Delete User"
                            >
                              <i className="fas fa-trash"></i>
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );

  const renderAddTeacher = () => (
    <div className="dashboard-section">
      <div className="section-header">
        <h2>👩‍🏫 Add Teacher</h2>
        <p className="text-muted">Create new teacher accounts</p>
      </div>
      
      <div className="card">
        <div className="card-body">
          <form onSubmit={handleAddTeacher}>
            <div className="row">
              <div className="col-md-6">
                <div className="mb-3">
                  <label className="form-label">Full Name</label>
                  <input
                    type="text"
                    className="form-control"
                    value={addTeacherForm.name}
                    onChange={(e) => setAddTeacherForm({ ...addTeacherForm, name: e.target.value })}
                    required
                  />
                </div>
              </div>
              <div className="col-md-6">
                <div className="mb-3">
                  <label className="form-label">Email</label>
                  <input
                    type="email"
                    className="form-control"
                    value={addTeacherForm.email}
                    onChange={(e) => setAddTeacherForm({ ...addTeacherForm, email: e.target.value })}
                    required
                  />
                </div>
              </div>
            </div>
            
            <div className="row">
              <div className="col-md-6">
                <div className="mb-3">
                  <label className="form-label">Username</label>
                  <input
                    type="text"
                    className="form-control"
                    value={addTeacherForm.username}
                    onChange={(e) => setAddTeacherForm({ ...addTeacherForm, username: e.target.value })}
                    required
                  />
                </div>
              </div>
              <div className="col-md-6">
                <div className="mb-3">
                  <label className="form-label">Password</label>
                  <input
                    type="password"
                    className="form-control"
                    value={addTeacherForm.password}
                    onChange={(e) => setAddTeacherForm({ ...addTeacherForm, password: e.target.value })}
                    required
                  />
                </div>
              </div>
            </div>
            
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? (
                <>
                  <span className="spinner-border spinner-border-sm me-2"></span>
                  Adding Teacher...
                </>
              ) : (
                <>
                  <i className="fas fa-plus me-2"></i>
                  Add Teacher
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );

  const renderFeedback = () => (
    <div className="dashboard-section">
      <div className="section-header">
        <h2>💬 System Feedback</h2>
        <p className="text-muted">View all feedback from students and teachers</p>
      </div>
      
      {loading ? (
        <div className="text-center">
          <div className="spinner-border" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      ) : (
        <div className="row">
          {feedbacks.map((feedback) => (
            <div key={feedback.id} className="col-md-6 col-lg-4 mb-4">
              <div className="card h-100">
                <div className="card-body">
                  <div className="d-flex justify-content-between align-items-start mb-2">
                    <h6 className="card-title mb-0">
                      <i className={`fas ${feedback.user?.role === 'STUDENT' ? 'fa-user-graduate' : 'fa-chalkboard-teacher'} me-2 text-info`}></i>
                      {feedback.user?.name || 'Unknown User'}
                    </h6>
                    <span className={getRoleBadge(feedback.user?.role)}>
                      {feedback.user?.role}
                    </span>
                  </div>
                  <p className="card-text">{feedback.feedback}</p>
                  <p className="card-text">
                    <small className="text-muted">
                      <i className="fas fa-calendar me-1"></i>
                      {formatDate(feedback.createdAt)}
                    </small>
                  </p>
                  {feedback.material && (
                    <p className="card-text">
                      <small className="text-muted">
                        <i className="fas fa-book me-1"></i>
                        {feedback.material.title}
                      </small>
                    </p>
                  )}
                </div>
                <div className="card-footer">
                  <button
                    className="btn btn-outline-danger btn-sm"
                    onClick={() => {
                      if (window.confirm('Delete this feedback?')) {
                        // Handle delete feedback
                      }
                    }}
                  >
                    <i className="fas fa-trash me-1"></i>
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
          
          {feedbacks.length === 0 && (
            <div className="col-12">
              <div className="text-center">
                <i className="fas fa-comments fa-3x text-muted mb-3"></i>
                <h4>No feedback yet</h4>
                <p className="text-muted">Users will provide feedback on the system</p>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );

  const renderChangeUserPassword = () => (
    <div className="dashboard-section">
      <div className="section-header">
        <h2>🔑 Change User Password</h2>
        <p className="text-muted">Reset passwords for any user</p>
      </div>
      
      <div className="card">
        <div className="card-body">
          <form onSubmit={handleChangeUserPassword}>
            <div className="mb-3">
              <label className="form-label">Select User</label>
              <select
                className="form-select"
                value={changeUserPasswordForm.userId}
                onChange={(e) => setChangeUserPasswordForm({ 
                  ...changeUserPasswordForm, 
                  userId: e.target.value 
                })}
                required
              >
                <option value="">Choose a user</option>
                {users.map((user) => (
                  <option key={user.id} value={user.id}>
                    {user.name} ({user.username}) - {user.role}
                  </option>
                ))}
              </select>
            </div>
            
            <div className="mb-3">
              <label className="form-label">New Password</label>
              <input
                type="password"
                className="form-control"
                value={changeUserPasswordForm.newPassword}
                onChange={(e) => setChangeUserPasswordForm({ 
                  ...changeUserPasswordForm, 
                  newPassword: e.target.value 
                })}
                required
              />
            </div>
            
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? (
                <>
                  <span className="spinner-border spinner-border-sm me-2"></span>
                  Changing...
                </>
              ) : (
                <>
                  <i className="fas fa-key me-2"></i>
                  Change User Password
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );

  const renderPasswordChange = () => (
    <div className="dashboard-section">
      <div className="section-header">
        <h2>🔐 Change Password</h2>
        <p className="text-muted">Update your admin account password</p>
      </div>
      
      <div className="card">
        <div className="card-body">
          <form onSubmit={handleChangePassword}>
            <div className="mb-3">
              <label className="form-label">Current Password</label>
              <input
                type="password"
                className="form-control"
                value={passwordForm.oldPassword}
                onChange={(e) => setPasswordForm({ ...passwordForm, oldPassword: e.target.value })}
                required
              />
            </div>
            
            <div className="mb-3">
              <label className="form-label">New Password</label>
              <input
                type="password"
                className="form-control"
                value={passwordForm.newPassword}
                onChange={(e) => setPasswordForm({ ...passwordForm, newPassword: e.target.value })}
                required
              />
            </div>
            
            <div className="mb-3">
              <label className="form-label">Confirm New Password</label>
              <input
                type="password"
                className="form-control"
                value={passwordForm.confirmPassword}
                onChange={(e) => setPasswordForm({ ...passwordForm, confirmPassword: e.target.value })}
                required
              />
            </div>
            
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? (
                <>
                  <span className="spinner-border spinner-border-sm me-2"></span>
                  Changing...
                </>
              ) : (
                <>
                  <i className="fas fa-key me-2"></i>
                  Change Password
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );

  const renderSystemInfo = () => (
    <div className="dashboard-section">
      <div className="section-header">
        <h2>⚙️ System Information</h2>
        <p className="text-muted">Overview of the Vidya AI Study Companion system</p>
      </div>
      
      <div className="row">
        <div className="col-md-6 col-lg-3 mb-4">
          <div className="card text-center">
            <div className="card-body">
              <i className="fas fa-users fa-3x text-primary mb-3"></i>
              <h4>{users.length}</h4>
              <p className="card-text">Total Users</p>
            </div>
          </div>
        </div>
        
        <div className="col-md-6 col-lg-3 mb-4">
          <div className="card text-center">
            <div className="card-body">
              <i className="fas fa-chalkboard-teacher fa-3x text-warning mb-3"></i>
              <h4>{teachers.length}</h4>
              <p className="card-text">Teachers</p>
            </div>
          </div>
        </div>
        
        <div className="col-md-6 col-lg-3 mb-4">
          <div className="card text-center">
            <div className="card-body">
              <i className="fas fa-user-graduate fa-3x text-info mb-3"></i>
              <h4>{users.filter(u => u.role === 'STUDENT').length}</h4>
              <p className="card-text">Students</p>
            </div>
          </div>
        </div>
        
        <div className="col-md-6 col-lg-3 mb-4">
          <div className="card text-center">
            <div className="card-body">
              <i className="fas fa-comments fa-3x text-success mb-3"></i>
              <h4>{feedbacks.length}</h4>
              <p className="card-text">Feedbacks</p>
            </div>
          </div>
        </div>
      </div>
      
      <div className="row">
        <div className="col-md-6 mb-4">
          <div className="card">
            <div className="card-body">
              <h5 className="card-title">
                <i className="fas fa-server text-primary me-2"></i>
                Backend Status
              </h5>
              <p className="text-success">
                <i className="fas fa-check-circle me-2"></i>
                Connected to Spring Boot Backend
              </p>
              <small className="text-muted">Port: 8080</small>
            </div>
          </div>
        </div>
        
        <div className="col-md-6 mb-4">
          <div className="card">
            <div className="card-body">
              <h5 className="card-title">
                <i className="fas fa-database text-info me-2"></i>
                Database
              </h5>
              <p className="text-success">
                <i className="fas fa-check-circle me-2"></i>
                MySQL Connected
              </p>
              <small className="text-muted">vidyastudydb</small>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  // ==================== MAIN RENDER ====================
  
  return (
    <div className="dashboard-content">
      <div className="container-fluid">
        <div className="row">
          <div className="col-12">
            <div className="dashboard-header">
              <h1>👨‍💼 Admin Dashboard</h1>
              <p className="text-muted">Welcome back, {authService.getUsername()}!</p>
            </div>
            
            {/* Navigation Tabs */}
            <ul className="nav nav-tabs mb-4" id="adminTabs" role="tablist">
              <li className="nav-item" role="presentation">
                <button
                  className={`nav-link ${activeTab === 'users' ? 'active' : ''}`}
                  onClick={() => window.location.href = '/admin/dashboard'}
                >
                  <i className="fas fa-users me-2"></i>
                  User Management
                </button>
              </li>
              <li className="nav-item" role="presentation">
                <button
                  className={`nav-link ${activeTab === 'add-teacher' ? 'active' : ''}`}
                  onClick={() => window.location.href = '/admin/add-teacher'}
                >
                  <i className="fas fa-plus me-2"></i>
                  Add Teacher
                </button>
              </li>
              <li className="nav-item" role="presentation">
                <button
                  className={`nav-link ${activeTab === 'feedback' ? 'active' : ''}`}
                  onClick={() => window.location.href = '/admin/feedback'}
                >
                  <i className="fas fa-comments me-2"></i>
                  System Feedback
                </button>
              </li>
              <li className="nav-item" role="presentation">
                <button
                  className={`nav-link ${activeTab === 'change-password' ? 'active' : ''}`}
                  onClick={() => window.location.href = '/admin/change-password'}
                >
                  <i className="fas fa-key me-2"></i>
                  Change Password
                </button>
              </li>
              <li className="nav-item" role="presentation">
                <button
                  className={`nav-link ${activeTab === 'system' ? 'active' : ''}`}
                  onClick={() => window.location.href = '/admin/system'}
                >
                  <i className="fas fa-cogs me-2"></i>
                  System Info
                </button>
              </li>
            </ul>
            
            {/* Content based on active tab */}
            {activeTab === 'users' && renderUserManagement()}
            {activeTab === 'add-teacher' && renderAddTeacher()}
            {activeTab === 'feedback' && renderFeedback()}
            {activeTab === 'change-password' && renderPasswordChange()}
            {activeTab === 'system' && renderSystemInfo()}
            
            {/* Change User Password Modal/Form */}
            {changeUserPasswordForm.userId && renderChangeUserPassword()}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard; 