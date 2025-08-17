import React from 'react';

const AboutUs = () => {
  return (
    <div className="about-page">
      <div className="hero-section">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-8 text-center">
              <h1 className="display-4 text-white mb-4">
                <i className="fas fa-graduation-cap me-3"></i>
                About Vidya AI
              </h1>
              <p className="lead text-white">
                Transforming education through artificial intelligence and personalized learning
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="container my-5">
        {/* Mission Section */}
        <div className="row mb-5">
          <div className="col-lg-6">
            <div className="card border-0 shadow-lg h-100">
              <div className="card-body p-5">
                <h2 className="card-title text-primary mb-4">
                  <i className="fas fa-bullseye me-3"></i>
                  Our Mission
                </h2>
                <p className="card-text lead">
                  To revolutionize the way students learn by providing AI-powered study materials, 
                  intelligent summaries, and personalized learning experiences that make education 
                  more accessible, engaging, and effective.
                </p>
                <p className="card-text">
                  We believe that every student deserves access to high-quality educational resources 
                  that adapt to their learning style and pace. Our platform combines cutting-edge 
                  artificial intelligence with proven educational methodologies to create a truly 
                  transformative learning experience.
                </p>
              </div>
            </div>
          </div>
          <div className="col-lg-6">
            <div className="card border-0 shadow-lg h-100">
              <div className="card-body p-5">
                <h2 className="card-title text-primary mb-4">
                  <i className="fas fa-eye me-3"></i>
                  Our Vision
                </h2>
                <p className="card-text lead">
                  To become the leading AI-powered educational platform that empowers students 
                  and teachers worldwide to achieve their full potential through intelligent, 
                  personalized, and accessible learning solutions.
                </p>
                <p className="card-text">
                  We envision a future where education is not limited by geographical boundaries, 
                  language barriers, or learning disabilities. Our AI technology bridges these gaps 
                  and creates equal opportunities for all learners.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Features Section */}
        <div className="row mb-5">
          <div className="col-12 text-center mb-5">
            <h2 className="display-5 text-primary">
              <i className="fas fa-star me-3"></i>
              Why Choose Vidya AI?
            </h2>
            <p className="lead text-muted">
              Discover the features that make us the preferred choice for modern education
            </p>
          </div>
          
          <div className="col-lg-4 mb-4">
            <div className="card text-center border-0 shadow-sm h-100">
              <div className="card-body p-4">
                <div className="feature-icon mb-">
                  <i className="fas fa-robot fa-2x text-primary"></i>
                </div>
                <h5 className="card-title">AI-Powered Summaries</h5>
                <p className="card-text text-muted">
                  Our advanced AI technology generates intelligent summaries of study materials, 
                  helping students grasp complex concepts quickly and efficiently.
                </p>
              </div>
            </div>
          </div>
          
          <div className="col-lg-4 mb-4">
            <div className="card text-center border-0 shadow-sm h-100">
              <div className="card-body p-4">
                <div className="feature-icon mb-3">
                  <i className="fas fa-language fa-2x text-primary"></i>
                </div>
                <h5 className="card-title">Multi-Language Support</h5>
                <p className="card-text text-muted">
                  Break language barriers with our translation features. Summaries and content 
                  are available in multiple languages including Hindi, Marathi, and Gujarati.
                </p>
              </div>
            </div>
          </div>
          
          <div className="col-lg-4 mb-4">
            <div className="card text-center border-0 shadow-sm h-100">
              <div className="card-body p-4">
                <div className="feature-icon mb-3">
                  <i className="fas fa-users fa-2x text-primary"></i>
                </div>
                <h5 className="card-title">Collaborative Learning</h5>
                <p className="card-text text-muted">
                  Connect with teachers and fellow students. Share feedback, ask questions, 
                  and build a supportive learning community.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Team Section */}
        <div className="row mb-5">
          <div className="col-12 text-center mb-5">
            <h2 className="display-5 text-primary">
              <i className="fas fa-users me-3"></i>
              Our Team
            </h2>
            <p className="lead text-muted">
              Meet the passionate individuals behind Vidya AI
            </p>
          </div>
          
          <div className="col-lg-3 col-md-6 mb-4">
            <div className="card text-center border-0 shadow-sm">
              <div className="card-body p-4">
                <div className="team-avatar mb-3">
                  <i className="fas fa-user-circle fa-4x text-primary"></i>
                </div>
                <h5 className="card-title">Dipshi Verma</h5>
                <p className="text-muted">Project Lead</p>
                <p className="card-text small">
                  Education technology expert with years of experience in AI and machine learning.
                </p>
              </div>
            </div>
          </div>
          
          <div className="col-lg-3 col-md-6 mb-4">
            <div className="card text-center border-0 shadow-sm">
              <div className="card-body p-4">
                <div className="team-avatar mb-3">
                  <i className="fas fa-user-circle fa-4x text-primary"></i>
                </div>
                <h5 className="card-title">Shriram Sabade</h5>
                <p className="text-muted">Tech Lead</p>
                <p className="card-text small">
                  Leading our technical innovation with expertise in natural language processing.
                </p>
              </div>
            </div>
          </div>
          
          <div className="col-lg-3 col-md-6 mb-4">
            <div className="card text-center border-0 shadow-sm">
              <div className="card-body p-4">
                <div className="team-avatar mb-3">
                  <i className="fas fa-user-circle fa-4x text-primary"></i>
                </div>
                <h5 className="card-title">Tejas Nikumbh</h5>
                <p className="text-muted">UI/UX Designer</p>
                <p className="card-text small">
                  Curriculum specialist ensuring our content meets the highest educational standards.
                </p>
              </div>
            </div>
          </div>
          
          <div className="col-lg-3 col-md-6 mb-4">
            <div className="card text-center border-0 shadow-sm">
              <div className="card-body p-4">
                <div className="team-avatar mb-3">
                  <i className="fas fa-user-circle fa-4x text-primary"></i>
                </div>
                <h5 className="card-title">Shiraj</h5>
                <p className="text-muted">Software Developer</p>
                <p className="card-text small">
                  Full-stack developer passionate about creating seamless user experiences and profecianc in.
                </p>
              </div>
            </div>
          </div>
        </div>

       
       
      </div>

      <style jsx>{`
        .about-page {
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
          transition: transform 0.3s ease;
        }
        
        .card:hover {
          transform: translateY(-5px);
        }
        
        .feature-icon {
          height: 80px;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        
        .team-avatar {
          height: 100px;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        
        .stat-item {
          padding: 20px;
        }
        
        .btn-light {
          background: white;
          border: none;
          border-radius: 10px;
          font-weight: 600;
          transition: all 0.3s ease;
        }
        
        .btn-light:hover {
          transform: translateY(-2px);
          box-shadow: 0 5px 15px rgba(255, 255, 255, 0.3);
        }
      `}</style>
    </div>
  );
};

export default AboutUs; 