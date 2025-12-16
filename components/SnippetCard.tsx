import Link from 'next/link';
import { Code2, Tag as TagIcon } from 'lucide-react';
import type { Snippet } from '@/lib/types';

interface SnippetCardProps {
  snippet: Snippet;
}

export default function SnippetCard({ snippet }: SnippetCardProps) {
  // Use custom_language if set, otherwise fallback to language
  const languageLabel = snippet.custom_language || snippet.language;

  // Format language label (capitalize if not custom, or just display as is)
  const displayLanguage = snippet.custom_language 
    ? snippet.custom_language 
    : languageLabel.charAt(0).toUpperCase() + languageLabel.slice(1);

  return (
    <Link
      href={`/snippets/${snippet.id}`}
      className="block p-6 rounded-xl border bg-white dark:bg-gray-900 hover:border-primary-500 transition-all hover:shadow-md group"
    >
      <div className="flex items-start justify-between mb-3">
        <h3 className="text-lg font-semibold group-hover:text-primary-500 transition-colors">
          {snippet.title}
        </h3>
        <span className="px-3 py-1 text-xs font-medium rounded-full bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300">
          {displayLanguage}
        </span>
      </div>
      
      <div className="relative mb-4">
        <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 mb-2">
          <Code2 className="w-4 h-4" />
          <span>
            {new Date(snippet.created_at).toLocaleDateString('en-US', {
              month: 'short',
              day: 'numeric',
              year: 'numeric',
            })}
          </span>
        </div>
        <pre className="p-3 rounded-lg bg-gray-50 dark:bg-gray-800 text-sm overflow-hidden max-h-32 opacity-80 group-hover:opacity-100 transition-opacity">
          <code className="font-mono text-xs">
            {snippet.code.slice(0, 150)}{snippet.code.length > 150 ? '...' : ''}
          </code>
        </pre>
      </div>

      {/* Tags Display */}
      {snippet.tags && snippet.tags.length > 0 && (
        <div className="flex flex-wrap gap-2 mt-auto">
          {snippet.tags.slice(0, 3).map((tag) => (
            <span 
              key={tag.id} 
              className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-gray-100 dark:bg-gray-800 text-gray-500 dark:text-gray-400 text-xs font-medium"
            >
              <TagIcon className="w-3 h-3" />
              {tag.name}
            </span>
          ))}
          {snippet.tags.length > 3 && (
            <span className="text-xs text-gray-400 flex items-center">
              +{snippet.tags.length - 3}
            </span>
          )}
        </div>
      )}
    </Link>
  );
}