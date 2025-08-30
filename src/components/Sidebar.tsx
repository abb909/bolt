import React, { useState } from 'react';
import { ChevronRight, ChevronDown, File, Folder, Plus, Trash2, History } from 'lucide-react';
import { useProject } from '../context/ProjectContext';

interface SidebarProps {
  collapsed: boolean;
  currentProject: string | null;
  onProjectSelect: (project: string) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ collapsed, currentProject, onProjectSelect }) => {
  const { projects, createProject, deleteProject } = useProject();
  const [expandedFolders, setExpandedFolders] = useState<Set<string>>(new Set(['src']));
  const [activeTab, setActiveTab] = useState<'files' | 'history'>('files');

  const toggleFolder = (folder: string) => {
    const newExpanded = new Set(expandedFolders);
    if (newExpanded.has(folder)) {
      newExpanded.delete(folder);
    } else {
      newExpanded.add(folder);
    }
    setExpandedFolders(newExpanded);
  };

  if (collapsed) {
    return (
      <div className="w-16 bg-gray-800 border-r border-gray-700 flex flex-col items-center py-4 space-y-4">
        <button className="p-3 hover:bg-gray-700 rounded-lg transition-colors">
          <File size={20} />
        </button>
        <button className="p-3 hover:bg-gray-700 rounded-lg transition-colors">
          <History size={20} />
        </button>
      </div>
    );
  }

  return (
    <div className="w-80 bg-gray-800 border-r border-gray-700 flex flex-col fixed left-0 top-16 bottom-0">
      <div className="flex border-b border-gray-700">
        <button
          onClick={() => setActiveTab('files')}
          className={`flex-1 px-4 py-3 text-sm font-medium transition-colors ${
            activeTab === 'files' 
              ? 'text-blue-400 border-b-2 border-blue-400' 
              : 'text-gray-400 hover:text-white'
          }`}
        >
          Files
        </button>
        <button
          onClick={() => setActiveTab('history')}
          className={`flex-1 px-4 py-3 text-sm font-medium transition-colors ${
            activeTab === 'history' 
              ? 'text-blue-400 border-b-2 border-blue-400' 
              : 'text-gray-400 hover:text-white'
          }`}
        >
          History
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-4">
        {activeTab === 'files' ? (
          <div className="space-y-2">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-medium text-gray-400">PROJECT FILES</h3>
              <button className="p-1 hover:bg-gray-700 rounded transition-colors">
                <Plus size={16} />
              </button>
            </div>
            
            {currentProject && (
              <div className="space-y-1">
                <FileTreeItem 
                  name="src" 
                  type="folder" 
                  level={0}
                  expanded={expandedFolders.has('src')}
                  onToggle={() => toggleFolder('src')}
                />
                {expandedFolders.has('src') && (
                  <>
                    <FileTreeItem name="App.tsx" type="file" level={1} />
                    <FileTreeItem name="main.tsx" type="file" level={1} />
                    <FileTreeItem name="index.css" type="file" level={1} />
                    <FileTreeItem 
                      name="components" 
                      type="folder" 
                      level={1}
                      expanded={expandedFolders.has('components')}
                      onToggle={() => toggleFolder('components')}
                    />
                    {expandedFolders.has('components') && (
                      <>
                        <FileTreeItem name="Header.tsx" type="file" level={2} />
                        <FileTreeItem name="Sidebar.tsx" type="file" level={2} />
                        <FileTreeItem name="Button.tsx" type="file" level={2} />
                      </>
                    )}
                  </>
                )}
                <FileTreeItem name="package.json" type="file" level={0} />
                <FileTreeItem name="vite.config.ts" type="file" level={0} />
                <FileTreeItem name="tailwind.config.js" type="file" level={0} />
              </div>
            )}
          </div>
        ) : (
          <div className="space-y-2">
            <h3 className="text-sm font-medium text-gray-400 mb-4">RECENT PROJECTS</h3>
            {projects.map((project) => (
              <div
                key={project.id}
                className={`p-3 rounded-lg cursor-pointer transition-colors flex items-center justify-between group ${
                  currentProject === project.id 
                    ? 'bg-blue-600/20 border border-blue-500/30' 
                    : 'hover:bg-gray-700'
                }`}
                onClick={() => onProjectSelect(project.id)}
              >
                <div>
                  <div className="font-medium text-white">{project.name}</div>
                  <div className="text-xs text-gray-400">{project.description}</div>
                  <div className="text-xs text-gray-500 mt-1">{project.createdAt}</div>
                </div>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    deleteProject(project.id);
                  }}
                  className="opacity-0 group-hover:opacity-100 p-1 hover:bg-red-600 rounded transition-all"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

interface FileTreeItemProps {
  name: string;
  type: 'file' | 'folder';
  level: number;
  expanded?: boolean;
  onToggle?: () => void;
}

const FileTreeItem: React.FC<FileTreeItemProps> = ({ 
  name, 
  type, 
  level, 
  expanded, 
  onToggle 
}) => {
  const indent = level * 16;
  
  return (
    <div
      className={`flex items-center space-x-2 py-1 px-2 rounded hover:bg-gray-700 cursor-pointer transition-colors`}
      style={{ paddingLeft: `${12 + indent}px` }}
      onClick={onToggle}
    >
      {type === 'folder' ? (
        <>
          {expanded ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
          <Folder size={16} className="text-blue-400" />
        </>
      ) : (
        <>
          <div className="w-4" />
          <File size={16} className="text-gray-400" />
        </>
      )}
      <span className="text-sm">{name}</span>
    </div>
  );
};