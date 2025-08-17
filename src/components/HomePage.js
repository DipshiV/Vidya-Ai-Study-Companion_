import React from 'react';
import { Link } from 'react-router-dom';
import authService from '../services/authService';

const HomePage = () => {
  const isAuthenticated = authService.isAuthenticated();
  const role = authService.getRole();

  const getDashboardLink = () => {
    switch (role) {
      case 'STUDENT':
        return '/student/dashboard';
      case 'TEACHER':
        return '/teacher/dashboard';
      case 'ADMIN':
        return '/admin/dashboard';
      default:
        return '/login';
    }
  };

  return (
    <div className="homepage">
      {/* Hero Section */}
      <div className="hero-section">
        <div className="hero-overlay"></div>
        <div className="container">
          <div className="row align-items-center min-vh-100">
            <div className="col-lg-6">
              <div className="hero-content">
                <h1 className="hero-title">
                  Welcome to <span className="text-gradient">Vidya AI</span>
                </h1>
                <h2 className="hero-subtitle">Study Companion</h2>
                <p className="hero-description">
                  Transform your learning experience with AI-powered summaries, 
                  multi-language support, and intelligent study material management.
                </p>
                <div className="hero-buttons">
                  {isAuthenticated ? (
                    <Link to={getDashboardLink()} className="btn btn-primary btn-lg me-3 pulse-animation">
                      <i className="fas fa-rocket me-2"></i>
                      Go to Dashboard
                    </Link>
                  ) : (
                    <Link to="/login" className="btn btn-primary btn-lg me-3 pulse-animation">
                      <i className="fas fa-play me-2"></i>
                      Get Started
                    </Link>
                  )}
                  <a href="#features" className="btn btn-outline-light btn-lg me-3">
                    <i className="fas fa-info-circle me-2"></i>
                    Learn More
                  </a>
                  <a href="/about" className="btn btn-outline-light btn-lg">
                    <i className="fas fa-users me-2"></i>
                    About Us
                  </a>
                </div>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="hero-image">
                <div className="floating-card card-1">
                  <i className="fas fa-robot text-primary"></i>
                  <span>AI Summaries</span>
                </div>
                <div className="floating-card card-2">
                  <i className="fas fa-language text-success"></i>
                  <span>Multi-Language</span>
                </div>
                <div className="floating-card card-3">
                  <i className="fas fa-graduation-cap text-warning"></i>
                  <span>Smart Learning</span>
                </div>
                <div className="main-illustration">
                  <i className="fas fa-brain fa-8x text-white"></i>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <section id="features" className="features-section">
        <div className="container">
          <div className="row">
            <div className="col-12 text-center mb-5">
              <h2 className="section-title">
                <i className="fas fa-star me-3 text-primary"></i>
                Why Choose Vidya AI?
              </h2>
              <p className="section-subtitle">
                Discover the features that make us the preferred choice for modern education
              </p>
            </div>
          </div>
          
          <div className="row">
            <div className="col-lg-4 col-md-6 mb-4">
              <div className="feature-card">
                <div className="feature-icon">
                  <i className="fas fa-robot"></i>
                </div>
                <h4>AI-Powered Summaries</h4>
                <p>
                  Our advanced AI technology generates intelligent summaries of study materials, 
                  helping you grasp complex concepts quickly and efficiently.
                </p>
              </div>
            </div>
            
            <div className="col-lg-4 col-md-6 mb-4">
              <div className="feature-card">
                <div className="feature-icon">
                  <i className="fas fa-language"></i>
                </div>
                <h4>Multi-Language Support</h4>
                <p>
                  Break language barriers with our translation features. Summaries and content 
                  are available in multiple languages including Hindi, Marathi, and Gujarati.
                </p>
              </div>
            </div>
            
            <div className="col-lg-4 col-md-6 mb-4">
              <div className="feature-card">
                <div className="feature-icon">
                  <i className="fas fa-users"></i>
                </div>
                <h4>Collaborative Learning</h4>
                <p>
                  Connect with teachers and fellow students. Share feedback, ask questions, 
                  and build a supportive learning community.
                </p>
              </div>
            </div>
            
            <div className="col-lg-4 col-md-6 mb-4">
              <div className="feature-card">
                <div className="feature-icon">
                  <i className="fas fa-mobile-alt"></i>
                </div>
                <h4>Mobile Friendly</h4>
                <p>
                  Access your study materials and summaries anywhere, anytime. Our platform 
                  is fully responsive and works on all devices.
                </p>
              </div>
            </div>
            
            <div className="col-lg-4 col-md-6 mb-4">
              <div className="feature-card">
                <div className="feature-icon">
                  <i className="fas fa-shield-alt"></i>
                </div>
                <h4>Secure & Private</h4>
                <p>
                  Your data is protected with enterprise-grade security. We prioritize 
                  your privacy and ensure all information is encrypted and secure.
                </p>
              </div>
            </div>
            
            <div className="col-lg-4 col-md-6 mb-4">
              <div className="feature-card">
                <div className="feature-icon">
                  <i className="fas fa-chart-line"></i>
                </div>
                <h4>Progress Tracking</h4>
                <p>
                  Monitor your learning progress with detailed analytics and insights. 
                  Track your performance and identify areas for improvement.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-8 text-center">
              <h2 className="cta-title">
                <i className="fas fa-rocket me-3"></i>
                Ready to Transform Your Learning?
              </h2>
              <p className="cta-description">
                Join thousands of students and teachers who are already experiencing 
                the future of education with Vidya AI.
              </p>
              <div className="cta-buttons">
                {!isAuthenticated && (
                  <Link to="/register" className="btn btn-light btn-lg me-3">
                    <i className="fas fa-user-plus me-2"></i>
                    Sign Up Free
                  </Link>
                )}
                <Link to="/contact" className="btn btn-outline-light btn-lg">
                  <i className="fas fa-envelope me-2"></i>
                  Contact Us
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="row">
            <div className="col-lg-4 mb-4">
              <h5 className="text-white mb-3">
                <i className="fas fa-graduation-cap me-2"></i>
                Vidya AI
              </h5>
              <p className="text-light">
                Transforming education through artificial intelligence and personalized learning.
              </p>
            </div>
            <div className="col-lg-4 mb-4">
              <h6 className="text-white mb-3">Quick Links</h6>
              <ul className="list-unstyled">
                <li><a href="/about" className="text-light">About Us</a></li>
                <li><a href="/contact" className="text-light">Contact</a></li>
                <li><a href="#features" className="text-light">Features</a></li>
              </ul>
            </div>
            <div className="col-lg-4 mb-4">
              <h6 className="text-white mb-3">Connect With Us</h6>
              <div className="social-links">
                <a href="#" className="text-light me-3"><i className="fab fa-facebook-f"></i></a>
                <a href="#" className="text-light me-3"><i className="fab fa-twitter"></i></a>
                <a href="#" className="text-light me-3"><i className="fab fa-linkedin-in"></i></a>
                <a href="#" className="text-light"><i className="fab fa-instagram"></i></a>
              </div>
            </div>
          </div>
          <hr className="border-light" />
          <div className="row">
            <div className="col-12 text-center">
              <p className="text-light mb-0">
                © 2024 Vidya AI Study Companion. All rights reserved.
              </p>
            </div>
          </div>
        </div>
      </footer>

      <style jsx>{`
        .homepage {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          min-height: 100vh;
        }
        
        .hero-section {
          position: relative;
          background: rgba(0, 0, 0, 0.3);
          padding: 80px 0;
        }
        
        .hero-overlay {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0, 0, 0, 0.4);
        }
        
        .hero-content {
          position: relative;
          z-index: 2;
        }
        
        .hero-title {
          font-size: 3.5rem;
          font-weight: 700;
          color: white;
          margin-bottom: 1rem;
        }
        
        .text-gradient {
          background: linear-gradient(45deg, #ff6b6b, #4ecdc4, #45b7d1);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        
        .hero-subtitle {
          font-size: 2rem;
          color: #ffd700;
          margin-bottom: 1.5rem;
        }
        
        .hero-description {
          font-size: 1.2rem;
          color: rgba(255, 255, 255, 0.9);
          margin-bottom: 2rem;
        }
        
        .hero-image {
          position: relative;
          height: 400px;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        
        .main-illustration {
          position: relative;
          z-index: 2;
        }
        
        .floating-card {
          position: absolute;
          background: rgba(255, 255, 255, 0.1);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.2);
          border-radius: 15px;
          padding: 15px 20px;
          color: white;
          font-weight: 600;
          animation: float 3s ease-in-out infinite;
        }
        
        .floating-card i {
          margin-right: 8px;
        }
        
        .card-1 {
          top: 20%;
          left: 10%;
          animation-delay: 0s;
        }
        
        .card-2 {
          top: 60%;
          right: 10%;
          animation-delay: 1s;
        }
        
        .card-3 {
          bottom: 20%;
          left: 20%;
          animation-delay: 2s;
        }
        
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        
        .pulse-animation {
          animation: pulse 2s infinite;
        }
        
        @keyframes pulse {
          0% { transform: scale(1); }
          50% { transform: scale(1.05); }
          100% { transform: scale(1); }
        }
        
        .features-section {
          background: white;
          padding: 80px 0;
        }
        
        .section-title {
          font-size: 2.5rem;
          font-weight: 700;
          color: #333;
          margin-bottom: 1rem;
        }
        
        .section-subtitle {
          font-size: 1.2rem;
          color: #666;
          margin-bottom: 3rem;
        }
        
        .feature-card {
          background: white;
          border-radius: 15px;
          padding: 2rem;
          text-align: center;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
          transition: transform 0.3s ease, box-shadow 0.3s ease;
          height: 100%;
        }
        
        .feature-card:hover {
          transform: translateY(-10px);
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.15);
        }
        
        .feature-icon {
          width: 80px;
          height: 80px;
          background: linear-gradient(135deg, #667eea, #764ba2);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 1.5rem;
        }
        
        .feature-icon i {
          font-size: 2rem;
          color: white;
        }
        
        .feature-card h4 {
          color: #333;
          margin-bottom: 1rem;
          font-weight: 600;
        }
        
        .feature-card p {
          color: #666;
          line-height: 1.6;
        }
        
        .cta-section {
          background: linear-gradient(135deg, #ff6b6b, #4ecdc4);
          padding: 80px 0;
          text-align: center;
        }
        
        .cta-title {
          font-size: 2.5rem;
          color: white;
          margin-bottom: 1.5rem;
          font-weight: 700;
        }
        
        .cta-description {
          font-size: 1.2rem;
          color: rgba(255, 255, 255, 0.9);
          margin-bottom: 2rem;
        }
        
        .cta-buttons {
          margin-top: 2rem;
        }
        
        .footer {
          background: #2c3e50;
          padding: 40px 0 20px;
        }
        
        .social-links a {
          font-size: 1.5rem;
          transition: color 0.3s ease;
        }
        
        .social-links a:hover {
          color: #667eea !important;
        }
        
        .btn {
          border-radius: 10px;
          font-weight: 600;
          padding: 12px 30px;
          transition: all 0.3s ease;
        }
        
        .btn:hover {
          transform: translateY(-2px);
        }
        
        .btn-primary {
          background: linear-gradient(135deg, #667eea, #764ba2);
          border: none;
        }
        
        .btn-outline-light {
          border: 2px solid white;
        }
        
        .btn-outline-light:hover {
          background: white;
          color: #667eea;
        }
      `}</style>
    </div>
  );
};

export default HomePage; 