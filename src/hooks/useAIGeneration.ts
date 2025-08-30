import { useState, useCallback } from 'react';
import { aiService } from '../services/aiService';
import { GenerationRequest, GenerationResponse } from '../config/api';

interface UseAIGenerationReturn {
  isGenerating: boolean;
  progress: number;
  error: string | null;
  generateProject: (request: GenerationRequest) => Promise<GenerationResponse | null>;
  reset: () => void;
}

export const useAIGeneration = (): UseAIGenerationReturn => {
  const [isGenerating, setIsGenerating] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState<string | null>(null);

  const generateProject = useCallback(async (request: GenerationRequest): Promise<GenerationResponse | null> => {
    setIsGenerating(true);
    setProgress(0);
    setError(null);

    try {
      // Simulate progress updates
      const progressInterval = setInterval(() => {
        setProgress(prev => {
          if (prev >= 90) {
            clearInterval(progressInterval);
            return 90;
          }
          return prev + Math.random() * 20;
        });
      }, 500);

      const result = await aiService.generateProject(request);
      
      clearInterval(progressInterval);
      setProgress(100);
      
      // Brief delay to show completion
      await new Promise(resolve => setTimeout(resolve, 500));
      
      setIsGenerating(false);
      return result;
      
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Generation failed');
      setIsGenerating(false);
      return null;
    }
  }, []);

  const reset = useCallback(() => {
    setIsGenerating(false);
    setProgress(0);
    setError(null);
  }, []);

  return {
    isGenerating,
    progress,
    error,
    generateProject,
    reset
  };
};