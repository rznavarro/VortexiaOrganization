import React, { useState } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import LoginScreen from './components/Login/LoginScreen';
import MobileNavigation from './components/Layout/MobileNavigation';
import DesktopSidebar from './components/Layout/DesktopSidebar';
import MetricsGrid from './components/Dashboard/MetricsGrid';
import ReportsSection from './components/Reports/ReportsSection';
import DealsSection from './components/Deals/DealsSection';
import SalesGoalsSection from './components/Goals/SalesGoalsSection';
import OrgChartSection from './components/Org/OrgChartSection';

const AppContent: React.FC = () => {
  const { state, logout } = useApp();
  const [activeTab, setActiveTab] = useState('dashboard');

  if (!state.user) {
    return <LoginScreen />;
  }

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <MetricsGrid />;
      case 'reports':
        return <ReportsSection />;
      case 'deals':
        return <DealsSection />;
      case 'goals':
        return <SalesGoalsSection />;
      case 'org':
        return <OrgChartSection />;
      default:
        return <MetricsGrid />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Desktop Sidebar */}
      <DesktopSidebar
        activeTab={activeTab}
        onTabChange={setActiveTab}
        onLogout={logout}
        userName={state.user.name}
      />

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Mobile Navigation */}
        <MobileNavigation
          activeTab={activeTab}
          onTabChange={setActiveTab}
          onLogout={logout}
        />

        {/* Content Area */}
        <main className="flex-1 overflow-auto pb-20 md:pb-0">
          {renderContent()}
        </main>
      </div>
    </div>
  );
};

function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}

export default App;