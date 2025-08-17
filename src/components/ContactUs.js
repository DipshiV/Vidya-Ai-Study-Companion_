import React, { useState } from 'react';

const ContactUs = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    // Simulate form submission
    setTimeout(() => {
      setSuccess(true);
      setLoading(false);
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 2000);
  };

  return (
    <div className="contact-page">
      <div className="hero-section">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-8 text-center">
              <h1 className="display-4 text-white mb-4">
                <i className="fas fa-envelope me-3"></i>
                Contact Us
              </h1>
              <p className="lead text-white">
                Have questions or feedback? We'd love to hear from you!
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="container my-5">
        <div className="row">
          <div className="col-lg-8 mx-auto">
            <div className="card shadow-lg border-0">
              <div className="card-body p-5">
                {success ? (
                  <div className="text-center">
                    <i className="fas fa-check-circle fa-4x text-success mb-4"></i>
                    <h3 className="text-success mb-3">Message Sent Successfully!</h3>
                    <p className="text-muted mb-4">
                      Thank you for contacting us. We'll get back to you soon.
                    </p>
                    <button
                      className="btn btn-primary"
                      onClick={() => setSuccess(false)}
                    >
                      Send Another Message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit}>
                    <div className="row">
                      <div className="col-md-6">
                        <div className="mb-4">
                          <label className="form-label fw-bold">
                            <i className="fas fa-user me-2 text-primary"></i>
                            Full Name
                          </label>
                          <input
                            type="text"
                            className="form-control form-control-lg"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            required
                          />
                        </div>
                      </div>
                      <div className="col-md-6">
                        <div className="mb-4">
                          <label className="form-label fw-bold">
                            <i className="fas fa-envelope me-2 text-primary"></i>
                            Email Address
                          </label>
                          <input
                            type="email"
                            className="form-control form-control-lg"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                          />
                        </div>
                      </div>
                    </div>

                    <div className="mb-4">
                      <label className="form-label fw-bold">
                        <i className="fas fa-tag me-2 text-primary"></i>
                        Subject
                      </label>
                      <input
                        type="text"
                        className="form-control form-control-lg"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        required
                      />
                    </div>

                    <div className="mb-4">
                      <label className="form-label fw-bold">
                        <i className="fas fa-comment me-2 text-primary"></i>
                        Message
                      </label>
                      <textarea
                        className="form-control form-control-lg"
                        rows="6"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Tell us how we can help you..."
                        required
                      ></textarea>
                    </div>

                    <div className="text-center">
                      <button
                        type="submit"
                        className="btn btn-primary btn-lg px-5"
                        disabled={loading}
                      >
                        {loading ? (
                          <>
                            <span className="spinner-border spinner-border-sm me-2"></span>
                            Sending...
                          </>
                        ) : (
                          <>
                            <i className="fas fa-paper-plane me-2"></i>
                            Send Message
                          </>
                        )}
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Contact Information */}
        <div className="row mt-5">
          <div className="col-lg-4 mb-4">
            <div className="card text-center h-100 border-0 shadow-sm">
              <div className="card-body p-4">
                <i className="fas fa-map-marker-alt fa-3x text-primary mb-3"></i>
                <h5>Our Location</h5>
                <p className="text-muted mb-0">
                  123 Education Street<br />
                  Learning City, LC 12345
                </p>
              </div>
            </div>
          </div>
          
          <div className="col-lg-4 mb-4">
            <div className="card text-center h-100 border-0 shadow-sm">
              <div className="card-body p-4">
                <i className="fas fa-phone fa-3x text-primary mb-3"></i>
                <h5>Phone Number</h5>
                <p className="text-muted mb-0">
                  +1 (555) 123-4567<br />
                  Mon-Fri 9AM-6PM
                </p>
              </div>
            </div>
          </div>
          
          <div className="col-lg-4 mb-4">
            <div className="card text-center h-100 border-0 shadow-sm">
              <div className="card-body p-4">
                <i className="fas fa-envelope fa-3x text-primary mb-3"></i>
                <h5>Email Address</h5>
                <p className="text-muted mb-0">
                  support@vidyaai.com<br />
                  info@vidyaai.com
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .contact-page {
          min-height: 100vh;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        }
        
        .hero-section {
          background: rgba(0, 0, 0, 0.3);
          padding: 80px 0;
          margin-bottom: 0;
        }
        
        .card {
          border-radius: 15px;
          overflow: hidden;
        }
        
        .form-control {
          border-radius: 10px;
          border: 2px solid #e9ecef;
          transition: all 0.3s ease;
        }
        
        .form-control:focus {
          border-color: #667eea;
          box-shadow: 0 0 0 0.2rem rgba(102, 126, 234, 0.25);
        }
        
        .btn-primary {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          border: none;
          border-radius: 10px;
          padding: 12px 30px;
          font-weight: 600;
          transition: all 0.3s ease;
        }
        
        .btn-primary:hover {
          transform: translateY(-2px);
          box-shadow: 0 5px 15px rgba(102, 126, 234, 0.4);
        }
      `}</style>
    </div>
  );
};

export default ContactUs; 