import React, { useState } from 'react';
import { RefreshCw, ExternalLink, Smartphone, Tablet, Monitor, Eye } from 'lucide-react';

export const Preview: React.FC = () => {
  const [viewMode, setViewMode] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');
  const [isRefreshing, setIsRefreshing] = useState(false);

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => setIsRefreshing(false), 1000);
  };

  const getViewportClass = () => {
    switch (viewMode) {
      case 'mobile': return 'w-80 h-[600px]';
      case 'tablet': return 'w-[768px] h-[600px]';
      default: return 'w-full h-full';
    }
  };

  return (
    <div className="h-full flex flex-col bg-gray-900">
      <div className="flex items-center justify-between p-4 border-b border-gray-700 bg-gray-800">
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <Eye size={16} className="text-gray-400" />
            <span className="text-sm font-medium">Preview</span>
          </div>
          
          <div className="h-4 w-px bg-gray-600"></div>
          
          <div className="flex items-center space-x-1 bg-gray-700 rounded-lg p-1">
            <button
              onClick={() => setViewMode('desktop')}
              className={`p-2 rounded transition-colors ${
                viewMode === 'desktop' ? 'bg-blue-600 text-white' : 'text-gray-400 hover:text-white'
              }`}
            >
              <Monitor size={16} />
            </button>
            <button
              onClick={() => setViewMode('tablet')}
              className={`p-2 rounded transition-colors ${
                viewMode === 'tablet' ? 'bg-blue-600 text-white' : 'text-gray-400 hover:text-white'
              }`}
            >
              <Tablet size={16} />
            </button>
            <button
              onClick={() => setViewMode('mobile')}
              className={`p-2 rounded transition-colors ${
                viewMode === 'mobile' ? 'bg-blue-600 text-white' : 'text-gray-400 hover:text-white'
              }`}
            >
              <Smartphone size={16} />
            </button>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          <button
            onClick={handleRefresh}
            className="p-2 hover:bg-gray-700 rounded transition-colors"
            disabled={isRefreshing}
          >
            <RefreshCw size={16} className={isRefreshing ? 'animate-spin' : ''} />
          </button>
          
          <button className="p-2 hover:bg-gray-700 rounded transition-colors">
            <ExternalLink size={16} />
          </button>
        </div>
      </div>

      <div className="flex-1 p-4 overflow-auto bg-gray-850">
        <div className="h-full flex items-center justify-center">
          <div className={`${getViewportClass()} bg-white rounded-lg shadow-2xl overflow-hidden transition-all duration-300`}>
            {/* Mock Todo App Preview */}
            <div className="h-full bg-gray-50">
              <div className="p-8">
                <div className="max-w-md mx-auto bg-white rounded-xl shadow-lg p-6">
                  <h1 className="text-2xl font-bold text-gray-800 mb-6 text-center">
                    Todo App
                  </h1>
                  
                  <div className="flex mb-4">
                    <input
                      type="text"
                      placeholder="Add a new todo..."
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-l-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    <button className="px-4 py-2 bg-blue-600 text-white rounded-r-lg hover:bg-blue-700 transition-colors">
                      <Plus size={20} />
                    </button>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                      <div className="w-5 h-5 bg-green-500 rounded border-2 border-green-500 flex items-center justify-center">
                        <Check size={12} className="text-white" />
                      </div>
                      <span className="flex-1 line-through text-gray-500">Learn React</span>
                      <button className="p-1 text-red-500 hover:bg-red-50 rounded transition-all">
                        <Trash2 size={16} />
                      </button>
                    </div>
                    
                    <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                      <div className="w-5 h-5 rounded border-2 border-gray-300"></div>
                      <span className="flex-1 text-gray-800">Build awesome apps</span>
                      <button className="p-1 text-red-500 hover:bg-red-50 rounded transition-all opacity-0">
                        <Trash2 size={16} />
                      </button>
                    </div>
                    
                    <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                      <div className="w-5 h-5 rounded border-2 border-gray-300"></div>
                      <span className="flex-1 text-gray-800">Deploy to production</span>
                      <button className="p-1 text-red-500 hover:bg-red-50 rounded transition-all opacity-0">
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};