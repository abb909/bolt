import React from 'react';
import { Loader2, CheckCircle, AlertCircle } from 'lucide-react';

interface GenerationStatusProps {
  status: 'idle' | 'generating' | 'success' | 'error';
  message?: string;
  progress?: number;
}

export const GenerationStatus: React.FC<GenerationStatusProps> = ({ 
  status, 
  message, 
  progress = 0 
}) => {
  if (status === 'idle') return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-gray-800 rounded-2xl p-8 max-w-md w-full mx-4 border border-gray-700">
        <div className="text-center">
          {status === 'generating' && (
            <>
              <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Loader2 size={32} className="text-white animate-spin" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">
                Generating Your Project
              </h3>
              <p className="text-gray-400 mb-6">
                {message || 'AI is creating your custom application...'}
              </p>
              <div className="w-full bg-gray-700 rounded-full h-2 mb-4">
                <div 
                  className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${progress}%` }}
                ></div>
              </div>
              <p className="text-sm text-gray-500">{progress}% complete</p>
            </>
          )}

          {status === 'success' && (
            <>
              <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle size={32} className="text-white" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">
                Project Generated Successfully!
              </h3>
              <p className="text-gray-400">
                Your project is ready to use.
              </p>
            </>
          )}

          {status === 'error' && (
            <>
              <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <AlertCircle size={32} className="text-white" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">
                Generation Failed
              </h3>
              <p className="text-gray-400 mb-4">
                {message || 'Something went wrong. Please try again.'}
              </p>
              <button className="px-6 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors">
                Try Again
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};