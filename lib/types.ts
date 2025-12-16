export interface Tag {
  id: string;
  user_id: string;
  name: string;
  created_at: string;
}

export interface SnippetTag {
  snippet_id: string;
  tag_id: string;
}

export interface Snippet {
  id: string;
  user_id: string;
  title: string;
  code: string;
  language: string;
  custom_language?: string | null;
  tags?: Tag[]; // Populated via join
  created_at: string;
  updated_at: string;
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
  | 'bash'
  | 'c'
  | 'c++'
  | 'c#'
  | 'php'
  | 'ruby'
  | 'swift'
  | 'kotlin'
  | 'dart'
  | 'r'
  | 'shell'
  | 'powershell'
  | 'yaml'
  | 'json'
  | 'markdown'
  | 'text'
  | 'prompt'; // For AI prompts

export interface CreateSnippetInput {
  title: string;
  code: string;
  language: string;
  custom_language?: string;
  tags?: string[]; // Array of tag names to create/link
}

export interface UpdateSnippetInput extends Partial<CreateSnippetInput> {
  id: string;
}

export interface CreateFeedbackInput {
  rating: number;
  comment?: string;
}