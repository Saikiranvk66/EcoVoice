/* src/App.jsx */
import React from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import Footer from './components/Footer';
import ToastContainer from './components/Toast';
import ChatWidget from './components/ChatWidget';

// Pages
import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';
import Auth from './pages/Auth';
import Dashboard from './pages/Dashboard';
import Complaints from './pages/Complaints';
import Petitions from './pages/Petitions';
import Community from './pages/Community';
import ClimateMap from './pages/ClimateMap';
import CarbonCalculator from './pages/CarbonCalculator';
import AIService from './pages/AIService';
import NotFound from './pages/NotFound';

import './styles/global.css';

const AppContent = () => {
  const location = useLocation();

  // Determine if active route is an internal workspace panel
  const workspaceRoutes = ['/dashboard', '/complaints', '/petitions', '/community', '/climate-map', '/carbon-calc', '/ai-assistant'];
  const showSidebar = workspaceRoutes.includes(location.pathname);

  return (
    <div className="app-container">
      {/* Toast Notifications layer */}
      <ToastContainer />

      {/* Floating AI chatbot widget */}
      <ChatWidget />

      {/* Global Navbar */}
      <Navbar />

      {/* Primary page layout grid */}
      <div className="main-layout">
        {showSidebar && <Sidebar />}
        <main className="main-content">
          <Routes>
            {/* Public screens */}
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/auth" element={<Auth />} />

            {/* Internal tools */}
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/complaints" element={<Complaints />} />
            <Route path="/petitions" element={<Petitions />} />
            <Route path="/community" element={<Community />} />
            <Route path="/climate-map" element={<ClimateMap />} />
            <Route path="/carbon-calc" element={<CarbonCalculator />} />
            <Route path="/ai-assistant" element={<AIService />} />

            {/* Fallback */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
      </div>

      {/* Global Footer */}
      <Footer />
    </div>
  );
};

export const App = () => {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
};

export default App;
