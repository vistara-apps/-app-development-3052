import React, { createContext, useContext, useState, ReactNode } from 'react';

interface Project {
  id: string;
  title: string;
  script: string;
  templateId: string;
  selectedAssets: string[];
  createdAt: string;
  exported: boolean;
  nftMinted: boolean;
}

interface ProjectContextType {
  projects: Project[];
  addProject: (project: Project) => void;
  updateProject: (id: string, updates: Partial<Project>) => void;
  deleteProject: (id: string) => void;
}

const ProjectContext = createContext<ProjectContextType | undefined>(undefined);

export const ProjectProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [projects, setProjects] = useState<Project[]>([
    {
      id: 'demo-1',
      title: 'Product Launch Video',
      script: 'Introducing our revolutionary new product that will change the way you work...',
      templateId: 'template-1',
      selectedAssets: ['asset-1', 'asset-2'],
      createdAt: '2024-01-15T10:00:00Z',
      exported: true,
      nftMinted: false
    },
    {
      id: 'demo-2',
      title: 'Company Overview',
      script: 'Learn about our company mission, values, and the team behind our success...',
      templateId: 'template-3',
      selectedAssets: ['asset-3', 'asset-4', 'asset-5'],
      createdAt: '2024-01-10T14:30:00Z',
      exported: true,
      nftMinted: true
    }
  ]);

  const addProject = (project: Project) => {
    setProjects(prev => [project, ...prev]);
  };

  const updateProject = (id: string, updates: Partial<Project>) => {
    setProjects(prev => 
      prev.map(project => 
        project.id === id ? { ...project, ...updates } : project
      )
    );
  };

  const deleteProject = (id: string) => {
    setProjects(prev => prev.filter(project => project.id !== id));
  };

  return (
    <ProjectContext.Provider value={{ projects, addProject, updateProject, deleteProject }}>
      {children}
    </ProjectContext.Provider>
  );
};

export const useProjectContext = () => {
  const context = useContext(ProjectContext);
  if (context === undefined) {
    throw new Error('useProjectContext must be used within a ProjectProvider');
  }
  return context;
};