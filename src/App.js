import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import './App.css';

// Components
import HomePage from './components/HomePage';
import Login from './components/Login';
import Register from './components/Register';
import StudentDashboard from './components/StudentDashboard';
import TeacherDashboard from './components/TeacherDashboard';
import AdminDashboard from './components/AdminDashboard';
import ProtectedRoute from './components/ProtectedRoute';
import Navbar from './components/Navbar';
import DashboardLayout from './components/DashboardLayout';
import ContactUs from './components/ContactUs';
import AboutUs from './components/AboutUs';
function App() {
  return (
    <Router>
      <div className="App">
        <Navbar />
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/contact" element={<ContactUs />} />
          <Route path="/about" element={<AboutUs />} />
          
          {/* Student Routes */}
          <Route 
            path="/student/dashboard" 
            element={
              <ProtectedRoute role="STUDENT">
                <DashboardLayout>
                  <StudentDashboard activeTab="materials" />
                </DashboardLayout>
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/student/summaries" 
            element={
              <ProtectedRoute role="STUDENT">
                <DashboardLayout>
                  <StudentDashboard activeTab="summaries" />
                </DashboardLayout>
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/student/upload" 
            element={
              <ProtectedRoute role="STUDENT">
                <DashboardLayout>
                  <StudentDashboard activeTab="upload" />
                </DashboardLayout>
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/student/feedback" 
            element={
              <ProtectedRoute role="STUDENT">
                <DashboardLayout>
                  <StudentDashboard activeTab="feedback" />
                </DashboardLayout>
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/student/password" 
            element={
              <ProtectedRoute role="STUDENT">
                <DashboardLayout>
                  <StudentDashboard activeTab="password" />
                </DashboardLayout>
              </ProtectedRoute>
            } 
          />
          
          {/* Teacher Routes */}
          <Route 
            path="/teacher/dashboard" 
            element={
              <ProtectedRoute role="TEACHER">
                <DashboardLayout>
                  <TeacherDashboard activeTab="materials" />
                </DashboardLayout>
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/teacher/upload" 
            element={
              <ProtectedRoute role="TEACHER">
                <DashboardLayout>
                  <TeacherDashboard activeTab="upload" />
                </DashboardLayout>
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/teacher/feedback" 
            element={
              <ProtectedRoute role="TEACHER">
                <DashboardLayout>
                  <TeacherDashboard activeTab="feedback" />
                </DashboardLayout>
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/teacher/password" 
            element={
              <ProtectedRoute role="TEACHER">
                <DashboardLayout>
                  <TeacherDashboard activeTab="password" />
                </DashboardLayout>
              </ProtectedRoute>
            } 
          />
          
          {/* Admin Routes */}
          <Route 
            path="/admin/dashboard" 
            element={
              <ProtectedRoute role="ADMIN">
                <DashboardLayout>
                  <AdminDashboard activeTab="users" />
                </DashboardLayout>
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/admin/add-teacher" 
            element={
              <ProtectedRoute role="ADMIN">
                <DashboardLayout>
                  <AdminDashboard activeTab="add-teacher" />
                </DashboardLayout>
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/admin/feedback" 
            element={
              <ProtectedRoute role="ADMIN">
                <DashboardLayout>
                  <AdminDashboard activeTab="feedback" />
                </DashboardLayout>
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/admin/change-password" 
            element={
              <ProtectedRoute role="ADMIN">
                <DashboardLayout>
                  <AdminDashboard activeTab="change-password" />
                </DashboardLayout>
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/admin/system" 
            element={
              <ProtectedRoute role="ADMIN">
                <DashboardLayout>
                  <AdminDashboard activeTab="system" />
                </DashboardLayout>
              </ProtectedRoute>
            } 
          />
          
          {/* Fallback Route */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
