export interface Snippet {
  id: string;
  user_id: string;
  title: string;
  code: string;
  language: string;
  created_at: string;
}

export interface Feedback {
  id: number;
  user_id: string;
  rating: number;
  comment: string | null;
  created_at: string;
}

export type Language = 
  | 'javascript'
  | 'typescript'
  | 'python'
  | 'java'
  | 'go'
  | 'rust'
  | 'html'
  | 'css'
  | 'sql'
  | 'bash';

export interface CreateSnippetInput {
  title: string;
  code: string;
  language: Language;
}

export interface CreateFeedbackInput {
  rating: number;
  comment?: string;
}