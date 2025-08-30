export const API_CONFIG = {
  // API key should be stored securely in environment variables in production
  OPENAI_API_KEY: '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',
  BASE_URL: 'https://api.openai.com/v1',
  MODEL: 'gpt-4'
};

export interface GenerationRequest {
  prompt: string;
  template?: string;
  language?: string;
  framework?: string;
}

export interface GeneratedFile {
  path: string;
  content: string;
  type: 'file' | 'folder';
}

export interface GenerationResponse {
  files: GeneratedFile[];
  projectName: string;
  description: string;
  dependencies: string[];
}