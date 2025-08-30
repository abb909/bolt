import React, { useState } from 'react';
import { Zap, Code2, Palette, Database, Globe, Smartphone, Cpu, Sparkles } from 'lucide-react';
import { useProject } from '../context/ProjectContext';
import { useAIGeneration } from '../hooks/useAIGeneration';
import { GenerationStatus } from './GenerationStatus';

interface WelcomeScreenProps {
  onProjectSelect: (project: string) => void;
}

export const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onProjectSelect }) => {
  const [prompt, setPrompt] = useState('');
  const { createProject } = useProject();
  const { isGenerating, progress, error, generateProject, reset } = useAIGeneration();

  const templates = [
    {
      id: 'react-app',
      name: 'React App',
      description: 'Modern React application with TypeScript',
      icon: Code2,
      color: 'bg-blue-500'
    },
    {
      id: 'landing-page',
      name: 'Landing Page',
      description: 'Beautiful marketing website',
      icon: Globe,
      color: 'bg-green-500'
    },
    {
      id: 'dashboard',
      name: 'Dashboard',
      description: 'Admin panel with charts and tables',
      icon: Palette,
      color: 'bg-purple-500'
    },
    {
      id: 'mobile-app',
      name: 'Mobile App',
      description: 'Responsive mobile-first application',
      icon: Smartphone,
      color: 'bg-pink-500'
    },
    {
      id: 'api',
      name: 'REST API',
      description: 'Node.js backend with Express',
      icon: Database,
      color: 'bg-orange-500'
    },
    {
      id: 'ai-app',
      name: 'AI Application',
      description: 'AI-powered web application',
      icon: Cpu,
      color: 'bg-indigo-500'
    }
  ];

  const handleGenerate = async () => {
    if (!prompt.trim()) return;
    
    const result = await generateProject({
      prompt: prompt,
      template: 'react-app'
    });
    
    if (result) {
      const projectId = createProject({
        name: result.projectName,
        description: result.description,
        template: 'ai-generated',
        files: result.files
      });
      
      onProjectSelect(projectId);
      setPrompt('');
    }
  };

  const handleTemplateSelect = (template: any) => {
    const projectId = createProject({
      name: template.name,
      description: template.description,
      template: template.id
    });
    
    onProjectSelect(projectId);
  };

  return (
    <div className="flex-1 flex flex-col items-center justify-center p-8 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      <div className="w-full max-w-4xl mx-auto text-center">
        <div className="mb-8">
          <div className="flex items-center justify-center mb-4">
            <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center">
              <Zap size={32} className="text-white" />
            </div>
          </div>
          
          <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
            Build anything with AI
          </h1>
          
          <p className="text-xl text-gray-400 mb-8 max-w-2xl mx-auto">
            Describe your project in natural language and watch as AI generates a complete, 
            production-ready application in seconds.
          </p>
        </div>

        <div className="mb-12">
          <div className="relative max-w-2xl mx-auto">
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Describe your project... e.g., 'Create a todo app with dark mode and local storage'"
              className="w-full h-32 p-4 bg-gray-800 border border-gray-600 rounded-xl text-white placeholder-gray-400 resize-none focus:outline-none focus:border-blue-500 transition-colors"
              disabled={isGenerating}
            />
            
            <button
              onClick={handleGenerate}
              disabled={!prompt.trim() || isGenerating}
              className="absolute bottom-4 right-4 px-6 py-2 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-600 disabled:cursor-not-allowed rounded-lg flex items-center space-x-2 transition-all transform hover:scale-105"
            >
              {isGenerating ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  <span>Generating...</span>
                </>
              ) : (
                <>
                  <Sparkles size={16} />
                  <span>Generate</span>
                </>
              )}
            </button>
          </div>
        </div>

        <div className="mb-8">
          <div className="flex items-center justify-center mb-6">
            <div className="h-px bg-gray-600 flex-1"></div>
            <span className="px-4 text-gray-400 text-sm">or choose a template</span>
            <div className="h-px bg-gray-600 flex-1"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {templates.map((template) => {
              const IconComponent = template.icon;
              return (
                <button
                  key={template.id}
                  onClick={() => handleTemplateSelect(template)}
                  className="p-6 bg-gray-800 hover:bg-gray-750 border border-gray-700 hover:border-gray-600 rounded-xl transition-all transform hover:scale-105 text-left group"
                >
                  <div className={`w-12 h-12 ${template.color} rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                    <IconComponent size={24} className="text-white" />
                  </div>
                  
                  <h3 className="text-lg font-semibold text-white mb-2">{template.name}</h3>
                  <p className="text-gray-400 text-sm">{template.description}</p>
                </button>
              );
            })}
          </div>
        </div>

        <div className="text-center text-gray-500 text-sm">
          <p>✨ Powered by advanced AI • 🚀 Deploy instantly • 💾 Export anywhere</p>
        </div>
      </div>
      
      <GenerationStatus 
        status={isGenerating ? 'generating' : error ? 'error' : 'idle'}
        message={error || undefined}
        progress={progress}
      />
    </div>
  );
};