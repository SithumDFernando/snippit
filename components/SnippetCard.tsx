import Link from 'next/link';
import { Code2 } from 'lucide-react';
import type { Snippet } from '@/lib/types';

interface SnippetCardProps {
  snippet: Snippet;
}

export default function SnippetCard({ snippet }: SnippetCardProps) {
  return (
    <Link
      href={`/snippets/${snippet.id}`}
      className="block p-6 rounded-xl border bg-white dark:bg-gray-900 hover:border-primary-500 transition-colors"
    >
      <div className="flex items-start justify-between mb-3">
        <h3 className="text-lg font-semibold">{snippet.title}</h3>
        <span className="px-3 py-1 text-xs font-medium rounded-full bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300">
          {snippet.language}
        </span>
      </div>
      <div className="relative">
        <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
          <Code2 className="w-4 h-4" />
          <span>
            {new Date(snippet.created_at).toLocaleDateString('en-US', {
              month: 'short',
              day: 'numeric',
              year: 'numeric',
            })}
          </span>
        </div>
        <pre className="mt-3 p-3 rounded-lg bg-gray-50 dark:bg-gray-800 text-sm overflow-hidden max-h-32">
          <code>{snippet.code.slice(0, 200)}{snippet.code.length > 200 ? '...' : ''}</code>
        </pre>
      </div>
    </Link>
  );
}