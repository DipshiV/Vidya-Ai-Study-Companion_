import React, { useState, useEffect } from 'react';
import apiService from '../services/apiService';
import authService from '../services/authService';

const TeacherDashboard = ({ activeTab = 'materials' }) => {
  // State management
  const [materials, setMaterials] = useState([]);
 
  const [feedbacks, setFeedbacks] = useState([]);
  const [tags, setTags] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  
  // Form states
  const [uploadForm, setUploadForm] = useState({
    title: '',
    tagName: '',
    file: null
  });
 
  const [passwordForm, setPasswordForm] = useState({
    oldPassword: '',
    newPassword: '',
    confirmPassword: ''
  });

  // Language options
  const languages = [
    { code: 'en', name: 'English' },
    { code: 'hi', name: 'Hindi' },
    { code: 'mr', name: 'Marathi' },
    { code: 'gu', name: 'Gujarati' }
  ];

  // Load initial data
  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      setLoading(true);
      setError('');
      
      const [materialsData, tagsData, feedbacksData] = await Promise.all([
        apiService.getMyMaterials(),
        apiService.getAllTags(),
        apiService.getStudentFeedbacks()
      ]);
      
      setMaterials(materialsData);
      setTags(tagsData);
      setFeedbacks(feedbacksData);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // ==================== MATERIAL UPLOAD ====================
  
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file && file.type === 'application/pdf') {
      setUploadForm({ ...uploadForm, file });
      setError('');
    } else {
      setError('Only PDF files are allowed');
      setUploadForm({ ...uploadForm, file: null });
    }
  };

  const handleUploadMaterial = async (e) => {
    e.preventDefault();
    const { title, tagName, file } = uploadForm;

    if (!title || !tagName || !file) {
      setError('Please fill in all fields');
      return;
    }

    try {
      setLoading(true);
      setError('');

      const formData = new FormData();
      formData.append('title', title);
      formData.append('tagName', tagName);
      formData.append('file', file);

      await apiService.uploadMaterial(formData);
      setSuccess('Material uploaded successfully!');
      setUploadForm({ title: '', tagName: '', file: null });

      // Refresh materials
      const updatedMaterials = await apiService.getMyMaterials();
      setMaterials(updatedMaterials);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // ==================== MATERIAL MANAGEMENT ====================
  
  const handleDeleteMaterial = async (materialId) => {
    if (!window.confirm('Are you sure you want to delete this material?')) return;
    
    try {
      setLoading(true);
      await apiService.deleteMaterial(materialId);
      setSuccess('Material deleted successfully!');
      
      // Refresh materials
      const updatedMaterials = await apiService.getMyMaterials();
      setMaterials(updatedMaterials);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };


  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString();
  };

  // ==================== RENDER SECTIONS ====================
  
  const renderMaterials = () => (
    <div className="dashboard-section">
      <div className="section-header">
        <h2>📚 My Materials</h2>
        <p className="text-muted">Manage your uploaded study materials</p>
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
        <div className="row">
          {materials.map((material) => (
            <div key={material.id} className="col-md-6 col-lg-4 mb-4">
              <div className="card h-100">
                <div className="card-body">
                  <h5 className="card-title">{material.title}</h5>
                  <p className="card-text">
                    <small className="text-muted">
                      <i className="fas fa-tag me-1"></i>
                      {material.tag?.tagName || 'No tag'}
                    </small>
                  </p>
                  <p className="card-text">
                    <small className="text-muted">
                      <i className="fas fa-calendar me-1"></i>
                      {formatDate(material.uploadDate)}
                    </small>
                  </p>
                  <p className="card-text">
                    <small className="text-muted">
                      <i className="fas fa-file-pdf me-1"></i>
                      {material.fileName}
                    </small>
                  </p>
                </div>
                <div className="card-footer">
                  <div className="btn-group" role="group">
                   
                    
                    <button 
                      className="btn btn-outline-danger btn-sm"
                      onClick={() => handleDeleteMaterial(material.id)}
                    >
                      <i className="fas fa-trash me-1"></i>
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
          
          {materials.length === 0 && (
            <div className="col-12">
              <div className="text-center">
                <i className="fas fa-book fa-3x text-muted mb-3"></i>
                <h4>No materials uploaded yet</h4>
                <p className="text-muted">Start by uploading your first study material</p>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );

  const renderUploadForm = () => (
    <div className="dashboard-section">
      <div className="section-header">
        <h2>📤 Upload Material</h2>
        <p className="text-muted">Upload PDF study materials for your students</p>
      </div>
      
      <div className="card">
        <div className="card-body">
          <form onSubmit={handleUploadMaterial}>
            <div className="mb-3">
              <label className="form-label">Title</label>
              <input
                type="text"
                className="form-control"
                value={uploadForm.title}
                onChange={(e) => setUploadForm({ ...uploadForm, title: e.target.value })}
                placeholder="Enter material title"
                required
              />
            </div>
            
            <div className="mb-3">
              <label className="form-label">Tag</label>
              <select
                className="form-select"
                value={uploadForm.tagName}
                onChange={(e) => setUploadForm({ ...uploadForm, tagName: e.target.value })}
                required
              >
                <option value="">Select a tag</option>
                {tags.map((tag) => (
                  <option key={tag.id} value={tag.tagName}>
                    {tag.tagName}
                  </option>
                ))}
              </select>
            </div>
            
            <div className="mb-3">
              <label className="form-label">PDF File</label>
              <input
                type="file"
                className="form-control"
                accept=".pdf"
                onChange={handleFileChange}
                required
              />
              <div className="form-text">Only PDF files are allowed</div>
            </div>
            
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? (
                <>
                  <span className="spinner-border spinner-border-sm me-2"></span>
                  Uploading...
                </>
              ) : (
                <>
                  <i className="fas fa-upload me-2"></i>
                  Upload Material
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
        <h2>💬 Student Feedback</h2>
        <p className="text-muted">View feedback from students on your materials</p>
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
                  <h6 className="card-title">
                    <i className="fas fa-user-graduate me-2 text-info"></i>
                    {feedback.user?.name || 'Unknown Student'}
                  </h6>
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
              </div>
            </div>
          ))}
          
          {feedbacks.length === 0 && (
            <div className="col-12">
              <div className="text-center">
                <i className="fas fa-comments fa-3x text-muted mb-3"></i>
                <h4>No feedback yet</h4>
                <p className="text-muted">Students will provide feedback on your materials</p>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );

 

  // ==================== MAIN RENDER ====================
  
  return (
    <div className="dashboard-content">
      <div className="container-fluid">
        <div className="row">
          <div className="col-12">
            <div className="dashboard-header">
              <h1>👩‍🏫 Teacher Dashboard</h1>
              <p className="text-muted">Welcome back, {authService.getUsername()}!</p>
            </div>
            
            {/* Navigation Tabs */}
            <ul className="nav nav-tabs mb-4" id="teacherTabs" role="tablist">
              <li className="nav-item" role="presentation">
                <button
                  className={`nav-link ${activeTab === 'materials' ? 'active' : ''}`}
                  onClick={() => window.location.href = '/teacher/dashboard'}
                >
                  <i className="fas fa-book me-2"></i>
                  My Materials
                </button>
              </li>
              <li className="nav-item" role="presentation">
                <button
                  className={`nav-link ${activeTab === 'upload' ? 'active' : ''}`}
                  onClick={() => window.location.href = '/teacher/upload'}
                >
                  <i className="fas fa-upload me-2"></i>
                  Upload Material
                </button>
              </li>
              <li className="nav-item" role="presentation">
                <button
                  className={`nav-link ${activeTab === 'feedback' ? 'active' : ''}`}
                  onClick={() => window.location.href = '/teacher/feedback'}
                >
                  <i className="fas fa-comments me-2"></i>
                  Student Feedback
                </button>
              </li>
              <li className="nav-item" role="presentation">
                <button
                  className={`nav-link ${activeTab === 'password' ? 'active' : ''}`}
                  onClick={() => window.location.href = '/teacher/password'}
                >
                  <i className="fas fa-key me-2"></i>
                  Change Password
                </button>
              </li>
            </ul>
            
            {/* Content based on active tab */}
            {activeTab === 'materials' && renderMaterials()}
            {activeTab === 'upload' && renderUploadForm()}
            {activeTab === 'feedback' && renderFeedback()}
          
          </div>
        </div>
      </div>
    </div>
  );
};

export default TeacherDashboard;
