'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { X, Plus } from 'lucide-react';
import type { Language, Snippet } from '@/lib/types';

const LANGUAGES: (Language | 'custom')[] = [
  'javascript',
  'typescript',
  'python',
  'java',
  'go',
  'rust',
  'c',
  'c++',
  'c#',
  'php',
  'ruby',
  'swift',
  'kotlin',
  'dart',
  'r',
  'html',
  'css',
  'sql',
  'bash',
  'shell',
  'powershell',
  'yaml',
  'json',
  'markdown',
  'text',
  'prompt',
  'custom',
];

interface SnippetFormProps {
  snippet?: Snippet;
  onSuccess?: () => void;
}

export default function SnippetForm({ snippet, onSuccess }: SnippetFormProps) {
  const router = useRouter();
  const isEditing = !!snippet;

  // Initial state logic
  const [title, setTitle] = useState(snippet?.title || '');
  const [code, setCode] = useState(snippet?.code || '');
  
  // Determine initial language selection
  const initialLang = snippet?.language as Language | 'custom';
  const isCustom = !LANGUAGES.includes(initialLang) && !!snippet?.custom_language;
  
  const [language, setLanguage] = useState<Language | 'custom'>(
    isCustom ? 'custom' : (initialLang || 'javascript')
  );
  
  const [customLanguage, setCustomLanguage] = useState(snippet?.custom_language || '');
  
  // Tags state
  const initialTags = snippet?.tags?.map(t => t.name) || [];
  const [tags, setTags] = useState<string[]>(initialTags);
  const [tagInput, setTagInput] = useState('');

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleAddTag = (e?: React.FormEvent) => {
    e?.preventDefault();
    const tag = tagInput.trim();
    if (tag && !tags.includes(tag)) {
      setTags([...tags, tag]);
    }
    setTagInput('');
  };

  const removeTag = (tagToRemove: string) => {
    setTags(tags.filter(tag => tag !== tagToRemove));
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && tagInput) {
      e.preventDefault();
      handleAddTag();
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const url = isEditing ? `/api/snippets/${snippet.id}` : '/api/snippets';
      const method = isEditing ? 'PATCH' : 'POST';

      const payload = {
        title,
        code,
        language: language === 'custom' ? 'text' : language, // Default to text if custom
        custom_language: language === 'custom' ? customLanguage : null,
        tags,
      };

      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error(`Failed to ${isEditing ? 'update' : 'create'} snippet`);
      }

      if (onSuccess) {
        onSuccess();
      } else {
        router.push(isEditing ? `/snippets/${snippet.id}` : '/dashboard');
        router.refresh();
      }
    } catch (err) {
      setError(`Failed to ${isEditing ? 'update' : 'create'} snippet. Please try again.`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {error && (
        <div className="p-4 rounded-lg bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400">
          {error}
        </div>
      )}

      <div>
        <label htmlFor="title" className="block text-sm font-medium mb-2">
          Title
        </label>
        <input
          id="title"
          type="text"
          required
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="e.g., React useEffect Hook or AI Prompt for Coding"
          className="w-full px-4 py-3 rounded-lg border bg-white dark:bg-gray-900 focus:outline-none focus:ring-2 focus:ring-primary-500"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label htmlFor="language" className="block text-sm font-medium mb-2">
            Language / Type
          </label>
          <select
            id="language"
            value={language}
            onChange={(e) => setLanguage(e.target.value as Language | 'custom')}
            className="w-full px-4 py-3 rounded-lg border bg-white dark:bg-gray-900 focus:outline-none focus:ring-2 focus:ring-primary-500"
          >
            {LANGUAGES.map((lang) => (
              <option key={lang} value={lang}>
                {lang === 'custom' 
                  ? 'Custom / Other...' 
                  : (lang === 'c++' ? 'C++' : lang === 'c#' ? 'C#' : lang.charAt(0).toUpperCase() + lang.slice(1))}
              </option>
            ))}
          </select>
        </div>

        {language === 'custom' && (
          <div>
            <label htmlFor="custom_language" className="block text-sm font-medium mb-2">
              Custom Language Name
            </label>
            <input
              id="custom_language"
              type="text"
              required
              value={customLanguage}
              onChange={(e) => setCustomLanguage(e.target.value)}
              placeholder="e.g., Kotlin, Dart, Assembly..."
              className="w-full px-4 py-3 rounded-lg border bg-white dark:bg-gray-900 focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
          </div>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium mb-2">
          Tags (Optional)
        </label>
        <div className="flex gap-2 mb-2 flex-wrap">
          {tags.map(tag => (
            <span key={tag} className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-gray-100 dark:bg-gray-800 text-sm">
              #{tag}
              <button
                type="button"
                onClick={() => removeTag(tag)}
                className="hover:text-red-500"
              >
                <X className="w-3 h-3" />
              </button>
            </span>
          ))}
        </div>
        <div className="flex gap-2">
          <input
            type="text"
            value={tagInput}
            onChange={(e) => setTagInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Type a tag and press Enter..."
            className="flex-1 px-4 py-2 rounded-lg border bg-white dark:bg-gray-900 focus:outline-none focus:ring-2 focus:ring-primary-500"
          />
          <button
            type="button"
            onClick={() => handleAddTag()}
            className="px-4 py-2 bg-gray-100 dark:bg-gray-800 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700"
          >
            <Plus className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div>
        <label htmlFor="code" className="block text-sm font-medium mb-2">
          {language === 'prompt' ? 'Prompt Content' : 'Code Snippet'}
        </label>
        <textarea
          id="code"
          required
          value={code}
          onChange={(e) => setCode(e.target.value)}
          placeholder={language === 'prompt' ? "Enter your AI prompt here..." : "Paste your code here..."}
          rows={15}
          className="w-full px-4 py-3 rounded-lg border bg-white dark:bg-gray-900 font-mono text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
        />
      </div>

      <div className="flex gap-4 pt-4">
        <button
          type="submit"
          disabled={loading}
          className="flex-1 px-6 py-3 bg-primary-500 text-white rounded-lg hover:bg-primary-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors font-medium"
        >
          {loading ? (isEditing ? 'Saving...' : 'Creating...') : (isEditing ? 'Save Changes' : 'Create Snippet')}
        </button>
        <button
          type="button"
          onClick={() => router.back()}
          className="px-6 py-3 border rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}