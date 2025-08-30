import React, { useState, useEffect } from 'react';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { Editor } from './components/Editor';
import { Preview } from './components/Preview';
import { WelcomeScreen } from './components/WelcomeScreen';
import { ProjectProvider } from './context/ProjectContext';

function App() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [currentProject, setCurrentProject] = useState<string | null>(null);

  return (
    <ProjectProvider>
      <div className="min-h-screen bg-gray-900 text-white overflow-hidden">
        <Header 
          onToggleSidebar={() => setSidebarCollapsed(!sidebarCollapsed)}
          sidebarCollapsed={sidebarCollapsed}
        />
        
        <div className="flex h-[calc(100vh-4rem)]">
          <Sidebar 
            collapsed={sidebarCollapsed}
            currentProject={currentProject}
            onProjectSelect={setCurrentProject}
          />
          
          <div className={`flex-1 flex transition-all duration-300 ${
            sidebarCollapsed ? 'ml-0' : 'ml-80'
          }`}>
            {currentProject ? (
              <>
                <div className="flex-1 border-r border-gray-700">
                  <Editor />
                </div>
                <div className="flex-1">
                  <Preview />
                </div>
              </>
            ) : (
              <WelcomeScreen onProjectSelect={setCurrentProject} />
            )}
          </div>
        </div>
      </div>
    </ProjectProvider>
  );
}

export default App;