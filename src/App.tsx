import React, { useState } from 'react';
import { Home, Settings, Bell, BarChart3 } from 'lucide-react';
import Dashboard from './components/Dashboard';
import Controls from './components/Controls';
import Notifications from './components/Notifications';
import Reports from './components/Reports';
import Header from './components/Header';
import Navigation from './components/Navigation';

type Page = 'dashboard' | 'controls' | 'notifications' | 'reports';

function App() {
  const [currentPage, setCurrentPage] = useState<Page>('dashboard');

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard />;
      case 'controls':
        return <Controls />;
      case 'notifications':
        return <Notifications />;
      case 'reports':
        return <Reports />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <Navigation currentPage={currentPage} onPageChange={setCurrentPage} />
      <main className="container mx-auto px-4 py-6">
        {renderPage()}
      </main>
      <footer className="mt-16 py-6 text-center text-gray-500 text-sm">
        Ulimi IoT - Smart Farm & Home Management System
      </footer>
    </div>
  );
}

export default App;