'use client';

import { useEffect, useState } from 'react';
import { UserButton } from '@clerk/nextjs';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Code2, ArrowLeft, Copy, Check, Trash2, Edit2, Calendar, Tag as TagIcon } from 'lucide-react';
import ThemeToggle from '@/components/ThemeToggle';
import SnippetForm from '@/components/SnippetForm';
import DeleteConfirmModal from '@/components/DeleteConfirmModal';
import type { Snippet, Tag } from '@/lib/types';

export default function SnippetDetail({ params }: { params: { id: string } }) {
  const router = useRouter();
  const [snippet, setSnippet] = useState<Snippet | null>(null);
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);
  
  // Edit & Delete state
  const [isEditing, setIsEditing] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  useEffect(() => {
    fetchSnippet();
  }, [params.id]);

  const fetchSnippet = async () => {
    try {
      const response = await fetch(`/api/snippets/${params.id}`);
      if (response.ok) {
        const data = await response.json();
        
        // Transform Supabase response to match Snippet interface
        // API returns snippet_tags: { tag: { id, name } }[]
        const tags = data.snippet_tags?.map((item: any) => item.tag) || [];
        
        setSnippet({
          ...data,
          tags,
        });
      }
    } catch (error) {
      console.error('Failed to fetch snippet:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!snippet) return;

    try {
      const response = await fetch(`/api/snippets/${snippet.id}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        router.push('/dashboard');
        router.refresh();
      }
    } catch (error) {
      console.error('Failed to delete snippet:', error);
    }
  };

  const copyToClipboard = async () => {
    if (snippet) {
      await navigator.clipboard.writeText(snippet.code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-950">
        <div className="text-gray-500 animate-pulse">Loading snippet...</div>
      </div>
    );
  }

  if (!snippet) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-950">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-2">Snippet not found</h2>
          <Link href="/dashboard" className="text-primary-500 hover:underline">
            Return to Dashboard
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
      {/* Header */}
      <header className="border-b bg-white dark:bg-gray-900 sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <Link href="/dashboard" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
              <Code2 className="w-8 h-8 text-primary-500" />
              <span className="text-2xl font-bold">Snippit</span>
            </Link>
            <div className="flex items-center gap-4">
              <ThemeToggle />
              <UserButton />
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400 hover:text-primary-500 mb-6 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Dashboard
          </Link>

          {isEditing ? (
            <div className="bg-white dark:bg-gray-900 rounded-xl border p-6 shadow-sm">
              <div className="flex items-center justify-between mb-6">
                <h1 className="text-2xl font-bold">Edit Snippet</h1>
                <button 
                  onClick={() => setIsEditing(false)}
                  className="text-sm text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"
                >
                  Cancel Edit
                </button>
              </div>
              <SnippetForm 
                snippet={snippet} 
                onSuccess={() => {
                  setIsEditing(false);
                  fetchSnippet();
                  router.refresh();
                }}
              />
            </div>
          ) : (
            <>
              <div className="mb-6">
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-6">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-3">
                      <h1 className="text-3xl font-bold text-gray-900 dark:text-white">{snippet.title}</h1>
                      <div className="flex gap-2">
                        <span className="px-3 py-1 rounded-full bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 font-medium text-sm">
                          {snippet.custom_language || snippet.language}
                        </span>
                      </div>
                    </div>
                    
                    <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600 dark:text-gray-400">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        Created: {new Date(snippet.created_at).toLocaleDateString()}
                      </span>
                      {snippet.updated_at !== snippet.created_at && (
                         <span className="flex items-center gap-1 text-gray-500">
                           (Updated: {new Date(snippet.updated_at).toLocaleDateString()})
                         </span>
                      )}
                    </div>

                    {/* Tags Display */}
                    {snippet.tags && snippet.tags.length > 0 && (
                      <div className="flex flex-wrap gap-2 mt-4">
                        {snippet.tags.map((tag: Tag) => (
                           <span key={tag.id} className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 text-xs font-medium border border-gray-200 dark:border-gray-700">
                             <TagIcon className="w-3 h-3" />
                             {tag.name}
                           </span>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="flex items-center gap-2 self-start">
                    <button
                      onClick={() => setIsEditing(true)}
                      className="flex items-center gap-2 px-4 py-2 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors"
                      title="Edit Snippet"
                    >
                      <Edit2 className="w-4 h-4" />
                      <span className="hidden sm:inline">Edit</span>
                    </button>
                    
                    <button
                      onClick={() => setShowDeleteModal(true)}
                      className="flex items-center gap-2 px-4 py-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                      title="Delete Snippet"
                    >
                      <Trash2 className="w-4 h-4" />
                      <span className="hidden sm:inline">Delete</span>
                    </button>

                    <button
                      onClick={copyToClipboard}
                      className="flex items-center gap-2 px-4 py-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-colors shadow-sm ml-2"
                    >
                      {copied ? (
                        <>
                          <Check className="w-4 h-4" />
                          <span>Copied!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4" />
                          <span>Copy Code</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>

              <div className="rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 overflow-hidden shadow-sm">
                <div className="flex items-center justify-between px-4 py-2 bg-gray-50 dark:bg-gray-800/50 border-b border-gray-200 dark:border-gray-800">
                  <span className="text-xs font-mono text-gray-500">{snippet.custom_language || snippet.language}</span>
                  <span className="text-xs text-gray-400">
                     {snippet.code.split('\n').length} lines
                  </span>
                </div>
                <pre className="p-6 overflow-x-auto">
                  <code className="text-sm font-mono leading-relaxed">{snippet.code}</code>
                </pre>
              </div>
            </>
          )}
        </div>
      </main>

      <DeleteConfirmModal 
        isOpen={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        onConfirm={handleDelete}
        snippetTitle={snippet.title}
      />
    </div>
  );
}