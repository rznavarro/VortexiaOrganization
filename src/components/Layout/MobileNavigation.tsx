import React from 'react';
import { BarChart3, FileText, DollarSign, Target, Users, LogOut } from 'lucide-react';

interface MobileNavigationProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
  onLogout: () => void;
}

const MobileNavigation: React.FC<MobileNavigationProps> = ({
  activeTab,
  onTabChange,
  onLogout,
}) => {
  const tabs = [
    { id: 'dashboard', label: 'Dashboard', icon: BarChart3 },
    { id: 'reports', label: 'Reports', icon: FileText },
    { id: 'deals', label: 'Deals', icon: DollarSign },
    { id: 'goals', label: 'Metas', icon: Target },
    { id: 'org', label: 'Equipo', icon: Users },
  ];

  return (
    <>
      {/* Header */}
      <div className="md:hidden bg-gradient-to-r from-blue-600 to-purple-600 text-white p-4 flex justify-between items-center">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
            <BarChart3 size={18} />
          </div>
          <h1 className="text-lg font-bold">VORTEXIA</h1>
        </div>
        <button
          onClick={onLogout}
          className="p-2 rounded-full bg-white bg-opacity-20 hover:bg-opacity-30 transition-colors"
        >
          <LogOut size={18} />
        </button>
      </div>

      {/* Bottom Tab Bar */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-50">
        <div className="flex">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={`flex-1 py-2 px-1 text-xs flex flex-col items-center justify-center transition-colors ${
                activeTab === tab.id
                  ? 'text-blue-600 bg-blue-50'
                  : 'text-gray-600 hover:text-blue-600 hover:bg-gray-50'
              }`}
              style={{ minHeight: '60px' }}
            >
              <tab.icon size={20} className="mb-1" />
              <span className="truncate w-full text-center">{tab.label}</span>
            </button>
          ))}
        </div>
        {/* Safe area for home indicator */}
        <div className="h-safe-area-inset-bottom bg-white"></div>
      </div>
    </>
  );
};

export default MobileNavigation;