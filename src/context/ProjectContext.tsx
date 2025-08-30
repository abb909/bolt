import React, { createContext, useContext, useState, ReactNode } from 'react';

interface Project {
  id: string;
  name: string;
  description: string;
  template: string;
  createdAt: string;
  files: ProjectFile[];
}

interface ProjectFile {
  path: string;
  content: string;
  type: 'file' | 'folder';
}

interface ProjectContextType {
  projects: Project[];
  currentProject: Project | null;
  createProject: (data: Omit<Project, 'id' | 'createdAt'> & { files?: ProjectFile[] }) => string;
  deleteProject: (id: string) => void;
  setCurrentProject: (id: string) => void;
}

const ProjectContext = createContext<ProjectContextType | undefined>(undefined);

export const useProject = () => {
  const context = useContext(ProjectContext);
  if (!context) {
    throw new Error('useProject must be used within a ProjectProvider');
  }
  return context;
};

export const ProjectProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [projects, setProjects] = useState<Project[]>([
    {
      id: 'sample-1',
      name: 'Todo App',
      description: 'A beautiful todo application with React',
      template: 'react-app',
      createdAt: '2 hours ago',
      files: []
    },
    {
      id: 'sample-2',
      name: 'Landing Page',
      description: 'Modern marketing website with animations',
      template: 'landing-page',
      createdAt: '1 day ago',
      files: []
    },
    {
      id: 'sample-3',
      name: 'Dashboard',
      description: 'Admin dashboard with charts and tables',
      template: 'dashboard',
      createdAt: '3 days ago',
      files: []
    }
  ]);
  const [currentProject, setCurrentProjectState] = useState<Project | null>(null);

  const createProject = (data: Omit<Project, 'id' | 'createdAt'> & { files?: ProjectFile[] }) => {
    const newProject: Project = {
      id: Date.now().toString(),
      name: data.name,
      description: data.description,
      template: data.template,
      createdAt: 'just now',
      files: data.files || []
    };
    
    setProjects(prev => [newProject, ...prev]);
    return newProject.id;
  };

  const deleteProject = (id: string) => {
    setProjects(prev => prev.filter(p => p.id !== id));
    if (currentProject?.id === id) {
      setCurrentProjectState(null);
    }
  };

  const setCurrentProject = (id: string) => {
    const project = projects.find(p => p.id === id);
    setCurrentProjectState(project || null);
  };

  return (
    <ProjectContext.Provider
      value={{
        projects,
        currentProject,
        createProject,
        deleteProject,
        setCurrentProject
      }}
    >
      {children}
    </ProjectContext.Provider>
  );
};