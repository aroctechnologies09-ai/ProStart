import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { motion } from 'framer-motion';
import LandingPage from './components/LandingPage';
import RegisterStudent from './components/RegisterStudent';
import RegisterCompany from './components/RegisterCompany';
import LoginStudent from './components/LoginStudent';
import LoginCompany from './components/LoginCompany';
import DashboardStudent from './components/DashboardStudent';
import DashboardCompany from './components/DashboardCompany';

const App = () => {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/register-student" element={<RegisterStudent />} />
          <Route path="/register-company" element={<RegisterCompany />} />
          <Route path="/login-student" element={<LoginStudent />} />
          <Route path="/login-company" element={<LoginCompany />} />
          <Route path="/dashboard-student" element={<DashboardStudent />} />
          <Route path="/dashboard-company" element={<DashboardCompany />} />
        </Routes>
      </div>
    </Router>
  );
};

export default App;