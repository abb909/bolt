import React, { useState } from 'react';
import { ChevronRight, ChevronDown, File, Folder, Plus, MoreVertical } from 'lucide-react';

interface FileNode {
  name: string;
  type: 'file' | 'folder';
  children?: FileNode[];
  path: string;
}

const mockFileTree: FileNode[] = [
  {
    name: 'src',
    type: 'folder',
    path: '/src',
    children: [
      { name: 'App.tsx', type: 'file', path: '/src/App.tsx' },
      { name: 'main.tsx', type: 'file', path: '/src/main.tsx' },
      { name: 'index.css', type: 'file', path: '/src/index.css' },
      {
        name: 'components',
        type: 'folder',
        path: '/src/components',
        children: [
          { name: 'Header.tsx', type: 'file', path: '/src/components/Header.tsx' },
          { name: 'TodoItem.tsx', type: 'file', path: '/src/components/TodoItem.tsx' },
          { name: 'Button.tsx', type: 'file', path: '/src/components/Button.tsx' },
        ]
      }
    ]
  },
  { name: 'package.json', type: 'file', path: '/package.json' },
  { name: 'vite.config.ts', type: 'file', path: '/vite.config.ts' },
  { name: 'tailwind.config.js', type: 'file', path: '/tailwind.config.js' }
];

export const FileExplorer: React.FC = () => {
  const [expandedFolders, setExpandedFolders] = useState<Set<string>>(new Set(['/src']));
  const [selectedFile, setSelectedFile] = useState<string>('/src/App.tsx');

  const toggleFolder = (path: string) => {
    const newExpanded = new Set(expandedFolders);
    if (newExpanded.has(path)) {
      newExpanded.delete(path);
    } else {
      newExpanded.add(path);
    }
    setExpandedFolders(newExpanded);
  };

  const renderFileNode = (node: FileNode, level: number = 0) => {
    const isExpanded = expandedFolders.has(node.path);
    const isSelected = selectedFile === node.path;

    return (
      <div key={node.path}>
        <div
          className={`flex items-center space-x-2 py-1 px-2 rounded cursor-pointer transition-colors ${
            isSelected ? 'bg-blue-600/20 border-l-2 border-blue-500' : 'hover:bg-gray-700'
          }`}
          style={{ paddingLeft: `${12 + level * 16}px` }}
          onClick={() => {
            if (node.type === 'folder') {
              toggleFolder(node.path);
            } else {
              setSelectedFile(node.path);
            }
          }}
        >
          {node.type === 'folder' ? (
            <>
              {isExpanded ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
              <Folder size={16} className="text-blue-400" />
            </>
          ) : (
            <>
              <div className="w-4" />
              <File size={16} className="text-gray-400" />
            </>
          )}
          <span className="text-sm flex-1">{node.name}</span>
          
          {node.type === 'folder' && (
            <button className="opacity-0 group-hover:opacity-100 p-1 hover:bg-gray-600 rounded transition-all">
              <Plus size={12} />
            </button>
          )}
        </div>
        
        {node.type === 'folder' && isExpanded && node.children && (
          <div>
            {node.children.map(child => renderFileNode(child, level + 1))}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="h-full bg-gray-800 border-r border-gray-700">
      <div className="p-4 border-b border-gray-700">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-medium text-gray-400">FILES</h3>
          <button className="p-1 hover:bg-gray-700 rounded transition-colors">
            <Plus size={16} />
          </button>
        </div>
      </div>
      
      <div className="overflow-y-auto">
        {mockFileTree.map(node => renderFileNode(node))}
      </div>
    </div>
  );
};