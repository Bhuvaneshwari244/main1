import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import './services/i18nService';
import { AppProvider } from './contexts/AppContext';
import { Navigation } from './components/Navigation';
import { HomePage } from './pages/HomePage';
import { DetectionPage } from './pages/DetectionPage';
import { DashboardPage } from './pages/DashboardPage';
import { WeatherPage } from './pages/WeatherPage';
import { AboutPage } from './pages/AboutPage';
import { RegisterPage } from './pages/RegisterPage';
import { AlertsPage } from './pages/AlertsPage';

function AppContent() {
  const { i18n } = useTranslation();
  const [currentPage, setCurrentPage] = useState('home');

  useEffect(() => {
    const savedPage = localStorage.getItem('currentPage');
    if (savedPage) {
      setCurrentPage(savedPage);
    }
  }, []);

  const handlePageChange = (page: string) => {
    setCurrentPage(page);
    localStorage.setItem('currentPage', page);
  };

  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'home': return <HomePage onPageChange={handlePageChange} />;
      case 'detection': return <DetectionPage />;
      case 'dashboard': return <DashboardPage />;
      case 'weather': return <WeatherPage />;
      case 'register': return <RegisterPage />;
      case 'alerts': return <AlertsPage />;
      case 'about': return <AboutPage />;
      default: return <HomePage onPageChange={handlePageChange} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation currentPage={currentPage} onPageChange={handlePageChange} />
      <main>
        {renderCurrentPage()}
      </main>
    </div>
  );
}

function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}

export default App;