'use client';

import { useEffect, useState, useMemo } from 'react';
import { UserButton } from '@clerk/nextjs';
import Link from 'next/link';
import { Plus, Code2, Tag as TagIcon, X } from 'lucide-react';
import SnippetCard from '@/components/SnippetCard';
import SearchBar from '@/components/SearchBar';
import RatingWidget from '@/components/RatingWidget';
import ThemeToggle from '@/components/ThemeToggle';
import type { Snippet, Tag } from '@/lib/types';

export default function Dashboard() {
  const [snippets, setSnippets] = useState<Snippet[]>([]);
  const [filteredSnippets, setFilteredSnippets] = useState<Snippet[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  // Sync user on load
  useEffect(() => {
    const syncUser = async () => {
      try {
        await fetch('/api/auth/sync', { method: 'POST' });
      } catch (err) {
        console.error('Failed to sync user:', err);
      }
    };
    syncUser();
    fetchSnippets();
  }, []);

  useEffect(() => {
    let filtered = snippets;

    // Filter by search query
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (snippet) =>
          snippet.title.toLowerCase().includes(query) ||
          snippet.language.toLowerCase().includes(query) ||
          (snippet.custom_language && snippet.custom_language.toLowerCase().includes(query)) ||
          snippet.code.toLowerCase().includes(query) ||
          snippet.tags?.some(tag => tag.name.toLowerCase().includes(query))
      );
    }

    // Filter by tag
    if (selectedTag) {
      filtered = filtered.filter(snippet => 
        snippet.tags?.some(tag => tag.name === selectedTag)
      );
    }

    setFilteredSnippets(filtered);
  }, [searchQuery, selectedTag, snippets]);

  const fetchSnippets = async () => {
    try {
      const response = await fetch('/api/snippets');
      if (response.ok) {
        const data = await response.json();
        
        // Transform Supabase response to match Snippet type
        const transformedSnippets = data.map((item: any) => ({
          ...item,
          tags: item.snippet_tags?.map((st: any) => st.tag) || [],
        }));

        setSnippets(transformedSnippets);
      }
    } catch (error) {
      console.error('Failed to fetch snippets:', error);
    } finally {
      setLoading(false);
    }
  };

  // Extract all unique tags
  const allTags = useMemo(() => {
    const tags = new Set<string>();
    snippets.forEach(snippet => {
      snippet.tags?.forEach(tag => tags.add(tag.name));
    });
    return Array.from(tags).sort();
  }, [snippets]);

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="border-b sticky top-0 bg-white dark:bg-gray-950 z-10 transition-colors">
        <div className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <Link href="/dashboard" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
              <Code2 className="w-8 h-8 text-primary-500" />
              <span className="text-2xl font-bold">Snippit</span>
            </Link>
            <div className="flex items-center gap-4">
              <ThemeToggle />
              <Link
                href="/snippets/new"
                className="hidden sm:flex items-center gap-2 px-4 py-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-colors shadow-sm"
              >
                <Plus className="w-4 h-4" />
                New Snippet
              </Link>
              <UserButton />
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Snippets Section */}
          <div className="lg:col-span-3">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
              <div>
                <h1 className="text-3xl font-bold mb-1">My Snippets</h1>
                <p className="text-gray-600 dark:text-gray-400">
                  {filteredSnippets.length} {filteredSnippets.length === 1 ? 'snippet' : 'snippets'} found
                </p>
              </div>
              <Link
                href="/snippets/new"
                className="sm:hidden inline-flex items-center justify-center gap-2 px-4 py-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-colors w-full"
              >
                <Plus className="w-4 h-4" />
                New Snippet
              </Link>
            </div>

            <div className="space-y-4 mb-8">
              <SearchBar value={searchQuery} onChange={setSearchQuery} />
              
              {/* Tag Filter Bar */}
              {allTags.length > 0 && (
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-sm text-gray-500 dark:text-gray-400 mr-1">Filter by tag:</span>
                  {selectedTag && (
                    <button
                      onClick={() => setSelectedTag(null)}
                      className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-200 text-xs font-medium hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
                    >
                      Clear
                      <X className="w-3 h-3" />
                    </button>
                  )}
                  {allTags.map(tag => (
                    <button
                      key={tag}
                      onClick={() => setSelectedTag(tag === selectedTag ? null : tag)}
                      className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium border transition-colors ${
                        tag === selectedTag
                          ? 'bg-primary-100 dark:bg-primary-900/40 text-primary-700 dark:text-primary-300 border-primary-200 dark:border-primary-800'
                          : 'bg-white dark:bg-gray-900 text-gray-600 dark:text-gray-400 border-gray-200 dark:border-gray-800 hover:border-gray-300 dark:hover:border-gray-700'
                      }`}
                    >
                      <TagIcon className="w-3 h-3" />
                      {tag}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {loading ? (
              <div className="text-center py-12 text-gray-500">Loading snippets...</div>
            ) : filteredSnippets.length === 0 ? (
              <div className="text-center py-12 bg-gray-50 dark:bg-gray-900/50 rounded-xl border border-dashed border-gray-200 dark:border-gray-800">
                <Code2 className="w-16 h-16 mx-auto mb-4 text-gray-300 dark:text-gray-700" />
                <h3 className="text-xl font-semibold mb-2">
                  {searchQuery || selectedTag ? 'No snippets match your filter' : 'No snippets yet'}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-6">
                  {searchQuery || selectedTag
                    ? 'Try clearing your search filters'
                    : 'Create your first snippet to get started'}
                </p>
                {(searchQuery || selectedTag) ? (
                  <button
                    onClick={() => {
                        setSearchQuery('');
                        setSelectedTag(null);
                    }}
                    className="inline-flex items-center gap-2 px-6 py-3 border border-gray-300 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                  >
                    Clear Filters
                  </button>
                ) : (
                  <Link
                    href="/snippets/new"
                    className="inline-flex items-center gap-2 px-6 py-3 bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-colors shadow-sm"
                  >
                    <Plus className="w-4 h-4" />
                    Create Snippet
                  </Link>
                )}
              </div>
            ) : (
              <div className="grid gap-4">
                {filteredSnippets.map((snippet) => (
                  <SnippetCard key={snippet.id} snippet={snippet} />
                ))}
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 space-y-6">
              <RatingWidget />
              {/* Could add a "Popular Tags" widget here in future */}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}