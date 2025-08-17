import React, { useState, useEffect } from 'react';
import axios from "axios";
import apiService from '../services/apiService';
import authService from '../services/authService';


const StudentDashboard = ({ activeTab = 'materials' }) => {
  // State management
  const [materials, setMaterials] = useState([]);
  const [summaries, setSummaries] = useState([]);
  const [tags, setTags] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [feedbackForm, setFeedbackForm] = useState({
  title: '',
  feedback: ''
});
  
  // Form states
  const [summaryForm, setSummaryForm] = useState({
    materialId: '',
    langCode: 'en'
  });
  const [uploadForm, setUploadForm] = useState({
    title: '',
    tagId: '',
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
      
      const [materialsData, summariesData, tagsData] = await Promise.all([
        apiService.getStudentMaterials(),
        apiService.getMySummaries(),
        apiService.getAllTags()
      ]);
      
      setMaterials(materialsData);
      setSummaries(summariesData);
      setTags(tagsData);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // ==================== SUMMARY GENERATION ====================
  
  // ==================== SUMMARY GENERATION ====================
 const handleGenerateSummary = async (materialId) => {
  if (!materialId) return;

  setLoading(true);
  setError('');
  setSuccess('');

  try {
    // use the ApiService method instead of .post()
    const res = await apiService.generateSummary(
      materialId,
      summaryForm.langCode || 'en' // default English if not set
    );

    if (res) {
      setSuccess(`Summary generated for "${res.title}"`);
      setSummaries((prev) => [...prev, res]);
    }
  } catch (err) {
    setError(err.message || 'Failed to generate summary');
  } finally {
    setLoading(false);
  }
};

const handleTranslateSummary = async (summaryId, targetLang) => {
  try {
    setLoading(true);

    // this was already using your ApiService method correctly
    await apiService.translateSummary(summaryId, targetLang);
    setSuccess('Summary translated successfully!');

    // Refresh summaries
    const updatedSummaries = await apiService.getMySummaries();
    setSummaries(updatedSummaries);
  } catch (err) {
    setError(err.message);
  } finally {
    setLoading(false);
  }
};

const handleDownloadSummary = async (summaryId) => {
  try {
    const token = localStorage.getItem("token"); // yaha tumhara JWT token

    const response = await axios.get(
      `http://localhost:8080/api/summary/download/${summaryId}`,
      {
        headers: {
          Authorization: `Bearer ${token}`
        },
        responseType: "blob" // binary data
      }
    );

    // Download trigger karna
    const url = window.URL.createObjectURL(new Blob([response.data]));
    const link = document.createElement("a");
    link.href = url;

    // Backend se jo filename set hua hai usko lena
    const contentDisposition = response.headers["content-disposition"];
    let fileName = "summary.txt";
    if (contentDisposition) {
      const match = contentDisposition.match(/filename="(.+)"/);
      if (match.length > 1) {
        fileName = match[1];
      }
    }

    link.setAttribute("download", fileName);
    document.body.appendChild(link);
    link.click();
    link.remove();
  } catch (err) {
    console.error("Error downloading summary:", err);
  }
};

  const handleDeleteSummary = async (summaryId) => {
    if (!window.confirm('Are you sure you want to delete this summary?')) return;
    
    try {
      await apiService.deleteSummary(summaryId);
      setSuccess('Summary deleted successfully!');
      
      // Refresh summaries
      const updatedSummaries = await apiService.getMySummaries();
      setSummaries(updatedSummaries);
    } catch (err) {
      setError(err.message);
    }
  };

  // ==================== MATERIAL UPLOAD ====================
  
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file && file.type === 'application/pdf') {
      setUploadForm({ ...uploadForm, file });
    } else {
      setError('Only PDF files are allowed');
      setUploadForm({ ...uploadForm, file: null });
    }
  };

  const handleUploadMaterial = async (e) => {
    e.preventDefault();
    const { title, tagId, file } = uploadForm;

    if (!title || !tagId || !file) {
      setError('Please fill in all fields');
      return;
    }

    try {
      setLoading(true);
      setError('');

      const formData = new FormData();
      formData.append('title', title);
      formData.append('tagName', tagId); // Backend expects tagName
      formData.append('file', file);

      await apiService.uploadStudentMaterial(formData);
      setSuccess('Material uploaded successfully!');
      setUploadForm({ title: '', tagId: '', file: null });

      // Refresh materials
      const updatedMaterials = await apiService.getStudentMaterials();
      setMaterials(updatedMaterials);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // ==================== FEEDBACK ====================
  
 const handleSubmitFeedback = async (e) => {
  e.preventDefault();
  setLoading(true);
  setError('');
  setSuccess('');

  try {
    // Use the service method, not .post()
    await apiService.submitFeedback(feedbackForm);

    setSuccess('Feedback submitted successfully!');
    setFeedbackForm({ title: '', feedback: '' });
  } catch (err) {
    setError(err.message || 'Failed to submit feedback');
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
  
  const getLanguageName = (code) => {
    const lang = languages.find(l => l.code === code);
    return lang ? lang.name : code;
  };

  const getTagName = (tagId) => {
    const tag = tags.find(t => t.id === tagId);
    return tag ? tag.tagName : 'Unknown';
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString();
  };

  // ==================== RENDER SECTIONS ====================
  
 

const renderMaterials = () => (
  <div className="dashboard-section">
    <div className="section-header">
      <h2>📚 Study Materials</h2>
      <p className="text-muted">View all available study materials from teachers</p>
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
                    {getTagName(material.tag?.id)}
                  </small>
                </p>
                <p className="card-text">
                  <small className="text-muted">
                    <i className="fas fa-user me-1"></i>
                    {material.uploadedBy?.name || 'Unknown'}
                  </small>
                </p>
                <p className="card-text">
                  <small className="text-muted">
                    <i className="fas fa-calendar me-1"></i>
                    {formatDate(material.uploadDate)}
                  </small>
                </p>
              </div>
              <div className="card-footer d-flex align-items-center">
                <select
                  className="form-select form-select-sm me-2"
                  style={{ width: 'auto' }}
                  value={summaryForm.langCode}
                  onChange={(e) => setSummaryForm({ ...summaryForm, langCode: e.target.value })}
                >
                  {languages.map(lang => (
                    <option key={lang.code} value={lang.code}>
                      {lang.name}
                    </option>
                  ))}
                </select>
                <button 
                  className="btn btn-primary btn-sm"
                  onClick={() => handleGenerateSummary(material.id)}
                >
                  <i className="fas fa-magic me-1"></i>
                  Generate Summary
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    )}
  </div>
);


 const renderSummaries = () => (
  <div className="dashboard-section">
    <div className="section-header">
      <h2>📝 My Summaries</h2>
      <p className="text-muted">View and manage your generated summaries</p>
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
        {summaries.map((summary) => (
          <div key={summary.id} className="col-md-6 col-lg-4 mb-4">
            <div className="card h-100">
              <div className="card-body">
                <h5 className="card-title">{summary.material?.title || 'Unknown Material'}</h5>
                <p className="card-text">
                  <strong>English Summary:</strong><br/>
                  {summary.summaryEn?.substring(0, 150)}...
                </p>
                {summary.summaryNl && (
                  <p className="card-text">
                    <strong>{getLanguageName(summary.nativeLanguage)} Summary:</strong><br/>
                    {summary.summaryNl.substring(0, 150)}...
                  </p>
                )}
                <p className="card-text">
                  <small className="text-muted">
                    <i className="fas fa-calendar me-1"></i>
                    {formatDate(summary.createdAt)}
                  </small>
                </p>
              </div>
              <div className="card-footer d-flex align-items-center">
               
               <button 
  className="btn btn-outline-success btn-sm me-2"
  onClick={() => handleDownloadSummary(summary.summaryId)}
>
  <i className="fas fa-download me-1"></i>
  Download
</button>


                <button 
                  className="btn btn-outline-danger btn-sm"
                  onClick={() => handleDeleteSummary(summary.summaryId)}
                >
                  <i className="fas fa-trash me-1"></i>
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    )}
  </div>
);

  const renderUploadForm = () => (
    <div className="dashboard-section">
      <div className="section-header">
        <h2>Select Own Material</h2>
        <p className="text-muted">Upload your own PDF material for summary generation</p>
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
                required
              />
            </div>
            
            <div className="mb-3">
              <label className="form-label">Tag</label>
              <select
                className="form-select"
                value={uploadForm.tagId}
                onChange={(e) => setUploadForm({ ...uploadForm, tagId: e.target.value })}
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

  const renderFeedbackForm = () => (
  <div className="dashboard-section">
    <div className="section-header">
      <h2>💬 Give Feedback</h2>
      <p className="text-muted">Share your thoughts about study materials</p>
    </div>
    
    {error && <div className="alert alert-danger">{error}</div>}
    {success && <div className="alert alert-success">{success}</div>}

    <div className="card">
      <div className="card-body">
        <form onSubmit={handleSubmitFeedback}>
          <div className="mb-3">
            <label className="form-label">Title</label>
            <input
              type="text"
              className="form-control"
              value={feedbackForm.title}
              onChange={(e) => setFeedbackForm({ ...feedbackForm, title: e.target.value })}
              placeholder="Enter feedback title"
              required
            />
          </div>
          
          <div className="mb-3">
            <label className="form-label">Feedback Message</label>
            <textarea
              className="form-control"
              rows="4"
              value={feedbackForm.feedback}
              onChange={(e) => setFeedbackForm({ ...feedbackForm, feedback: e.target.value })}
              placeholder="Share your thoughts about this material..."
              required
            />
          </div>
          
          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? (
              <>
                <span className="spinner-border spinner-border-sm me-2"></span>
                Submitting...
              </>
            ) : (
              <>
                <i className="fas fa-paper-plane me-2"></i>
                Submit Feedback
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
        <p className="text-muted">Update your account password</p>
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

  // ==================== MAIN RENDER ====================
  
  return (
    <div className="dashboard-content">
      <div className="container-fluid">
        <div className="row">
          <div className="col-12">
            <div className="dashboard-header">
              <h1>👨‍🎓 Student Dashboard</h1>
              <p className="text-muted">Welcome back, {authService.getUsername()}!</p>
            </div>
            
            {/* Navigation Tabs */}
            <ul className="nav nav-tabs mb-4" id="studentTabs" role="tablist">
              <li className="nav-item" role="presentation">
                <button
                  className={`nav-link ${activeTab === 'materials' ? 'active' : ''}`}
                  onClick={() => window.location.href = '/student/dashboard'}
                >
                  <i className="fas fa-book me-2"></i>
                  Study Materials
                </button>
              </li>
              <li className="nav-item" role="presentation">
                <button
                  className={`nav-link ${activeTab === 'summaries' ? 'active' : ''}`}
                  onClick={() => window.location.href = '/student/summaries'}
                >
                  <i className="fas fa-file-alt me-2"></i>
                  My Summaries
                </button>
              </li>
              
              <li className="nav-item" role="presentation">
                <button
                  className={`nav-link ${activeTab === 'feedback' ? 'active' : ''}`}
                  onClick={() => window.location.href = '/student/feedback'}
                >
                  <i className="fas fa-comment me-2"></i>
                  Give Feedback
                </button>
              </li>
              <li className="nav-item" role="presentation">
                <button
                  className={`nav-link ${activeTab === 'password' ? 'active' : ''}`}
                  onClick={() => window.location.href = '/student/password'}
                >
                  <i className="fas fa-key me-2"></i>
                  Change Password
                </button>
              </li>
            </ul>
            
            {/* Content based on active tab */}
            {activeTab === 'materials' && renderMaterials()}
            {activeTab === 'summaries' && renderSummaries()}
           
            {activeTab === 'feedback' && renderFeedbackForm()}
            {activeTab === 'password' && renderPasswordChange()}
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard; 