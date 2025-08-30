import { API_CONFIG, GenerationRequest, GenerationResponse } from '../config/api';

export class AIService {
  private static instance: AIService;

  public static getInstance(): AIService {
    if (!AIService.instance) {
      AIService.instance = new AIService();
    }
    return AIService.instance;
  }

  async generateProject(request: GenerationRequest): Promise<GenerationResponse> {
    try {
      const systemPrompt = `You are an expert full-stack developer. Generate a complete, production-ready project based on the user's description. 

Return a JSON response with this exact structure:
{
  "projectName": "string",
  "description": "string", 
  "dependencies": ["array", "of", "npm", "packages"],
  "files": [
    {
      "path": "relative/file/path",
      "content": "complete file content",
      "type": "file"
    }
  ]
}

Guidelines:
- Create a complete, functional project
- Use modern best practices and clean code
- Include proper TypeScript types
- Add responsive design with Tailwind CSS
- Include error handling and loading states
- Make it production-ready with proper file structure`;

      const response = await fetch(`${API_CONFIG.BASE_URL}/chat/completions`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${API_CONFIG.OPENAI_API_KEY}`
        },
        body: JSON.stringify({
          model: API_CONFIG.MODEL,
          messages: [
            { role: 'system', content: systemPrompt },
            { role: 'user', content: `Create a ${request.template || 'web'} project: ${request.prompt}` }
          ],
          temperature: 0.7,
          max_tokens: 4000
        })
      });

      if (!response.ok) {
        throw new Error(`API request failed: ${response.statusText}`);
      }

      const data = await response.json();
      const generatedContent = data.choices[0].message.content;
      
      // Parse the JSON response
      const jsonMatch = generatedContent.match(/\{[\s\S]*\}/);
      if (!jsonMatch) {
        throw new Error('Invalid response format from AI');
      }

      const result: GenerationResponse = JSON.parse(jsonMatch[0]);
      return result;

    } catch (error) {
      console.error('AI Generation Error:', error);
      
      // Fallback to mock generation for demo purposes
      return this.generateMockProject(request);
    }
  }

  private generateMockProject(request: GenerationRequest): GenerationResponse {
    const templates = {
      'react-app': {
        projectName: 'React Todo App',
        description: 'A modern todo application built with React and TypeScript',
        dependencies: ['react', 'react-dom', '@types/react', '@types/react-dom', 'tailwindcss'],
        files: [
          {
            path: 'src/App.tsx',
            content: `import React, { useState } from 'react';
import { Plus, Trash2, Check } from 'lucide-react';

interface Todo {
  id: string;
  text: string;
  completed: boolean;
}

function App() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [inputValue, setInputValue] = useState('');

  const addTodo = () => {
    if (inputValue.trim()) {
      setTodos([...todos, {
        id: Date.now().toString(),
        text: inputValue,
        completed: false
      }]);
      setInputValue('');
    }
  };

  const toggleTodo = (id: string) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  const deleteTodo = (id: string) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8">
      <div className="max-w-md mx-auto bg-white rounded-2xl shadow-xl p-6">
        <h1 className="text-3xl font-bold text-gray-800 mb-6 text-center">
          ✨ Todo App
        </h1>
        
        <div className="flex mb-6">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && addTodo()}
            placeholder="Add a new todo..."
            className="flex-1 px-4 py-3 border border-gray-200 rounded-l-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          <button
            onClick={addTodo}
            className="px-6 py-3 bg-blue-600 text-white rounded-r-xl hover:bg-blue-700 transition-colors"
          >
            <Plus size={20} />
          </button>
        </div>

        <div className="space-y-3">
          {todos.map(todo => (
            <div
              key={todo.id}
              className="flex items-center space-x-3 p-4 bg-gray-50 rounded-xl group hover:bg-gray-100 transition-colors"
            >
              <button
                onClick={() => toggleTodo(todo.id)}
                className={\`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors \${
                  todo.completed 
                    ? 'bg-green-500 border-green-500' 
                    : 'border-gray-300 hover:border-green-400'
                }\`}
              >
                {todo.completed && <Check size={14} className="text-white" />}
              </button>
              
              <span className={\`flex-1 \${todo.completed ? 'line-through text-gray-500' : 'text-gray-800'}\`}>
                {todo.text}
              </span>
              
              <button
                onClick={() => deleteTodo(todo.id)}
                className="opacity-0 group-hover:opacity-100 p-2 text-red-500 hover:bg-red-50 rounded-lg transition-all"
              >
                <Trash2 size={16} />
              </button>
            </div>
          ))}
          
          {todos.length === 0 && (
            <div className="text-center py-12 text-gray-500">
              <div className="text-4xl mb-4">📝</div>
              <p>No todos yet. Add one above to get started!</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;`,
            type: 'file' as const
          }
        ]
      },
      'landing-page': {
        projectName: 'Modern Landing Page',
        description: 'Beautiful marketing website with animations',
        dependencies: ['react', 'react-dom', 'tailwindcss', 'framer-motion'],
        files: [
          {
            path: 'src/App.tsx',
            content: `import React from 'react';
import { ArrowRight, Star, Users, Zap } from 'lucide-react';

function App() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600 text-white">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative max-w-7xl mx-auto px-4 py-24">
          <div className="text-center">
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              Build the Future
              <span className="block bg-gradient-to-r from-yellow-400 to-orange-400 bg-clip-text text-transparent">
                Today
              </span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-blue-100 max-w-3xl mx-auto">
              Transform your ideas into reality with our cutting-edge platform. 
              Join thousands of creators building amazing projects.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="px-8 py-4 bg-white text-blue-600 rounded-xl font-semibold hover:bg-blue-50 transition-all transform hover:scale-105 flex items-center justify-center space-x-2">
                <span>Get Started Free</span>
                <ArrowRight size={20} />
              </button>
              <button className="px-8 py-4 border-2 border-white text-white rounded-xl font-semibold hover:bg-white hover:text-blue-600 transition-all">
                Watch Demo
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Why Choose Our Platform?
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Everything you need to bring your vision to life, all in one place.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-8 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Zap className="text-blue-600" size={32} />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Lightning Fast</h3>
              <p className="text-gray-600">
                Generate projects in seconds with our advanced AI technology.
              </p>
            </div>

            <div className="text-center p-8 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Users className="text-green-600" size={32} />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Collaborative</h3>
              <p className="text-gray-600">
                Work together with your team in real-time on any project.
              </p>
            </div>

            <div className="text-center p-8 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 bg-purple-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Star className="text-purple-600" size={32} />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Production Ready</h3>
              <p className="text-gray-600">
                Deploy instantly with optimized, scalable code that just works.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default App;`,
            type: 'file' as const
          }
        ]
      }
    };

    const selectedTemplate = templates[request.template as keyof typeof templates] || templates['react-app'];
    
    return {
      projectName: selectedTemplate.projectName,
      description: selectedTemplate.description,
      dependencies: selectedTemplate.dependencies,
      files: selectedTemplate.files
    };
  }
}

export const aiService = AIService.getInstance();