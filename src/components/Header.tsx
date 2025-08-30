import React, { useState } from 'react';
import { Menu, Zap, Download, Play, Settings } from 'lucide-react';
import { ProjectExporter } from './ProjectExporter';

interface HeaderProps {
  onToggleSidebar: () => void;
  sidebarCollapsed: boolean;
}

export const Header: React.FC<HeaderProps> = ({ onToggleSidebar, sidebarCollapsed }) => {
  const [showExporter, setShowExporter] = useState(false);

  return (
    <>
      <header className="h-16 bg-gray-800 border-b border-gray-700 flex items-center justify-between px-4">
      <div className="flex items-center space-x-4">
        <button
          onClick={onToggleSidebar}
          className="p-2 hover:bg-gray-700 rounded-lg transition-colors"
        >
          <Menu size={20} />
        </button>
        
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
            <Zap size={18} className="text-white" />
          </div>
          <h1 className="text-xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
            CodeGen Pro
          </h1>
        </div>
      </div>

      <div className="flex items-center space-x-2">
        <button className="px-4 py-2 bg-green-600 hover:bg-green-700 rounded-lg flex items-center space-x-2 transition-colors">
          <Play size={16} />
          <span>Run</span>
        </button>
        
        <button 
          onClick={() => setShowExporter(true)}
          className="px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg flex items-center space-x-2 transition-colors"
        >
          <Download size={16} />
          <span>Export</span>
        </button>
        
        <button className="p-2 hover:bg-gray-700 rounded-lg transition-colors">
          <Settings size={20} />
        </button>
      </div>
      </header>
      
      <ProjectExporter 
        isOpen={showExporter}
        onClose={() => setShowExporter(false)}
      />
    </>
  );
};