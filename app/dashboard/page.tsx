'use client';

import { useEffect, useState } from 'react';
import { UserButton } from '@clerk/nextjs';
import Link from 'next/link';
import { Plus, Code2 } from 'lucide-react';
import SnippetCard from '@/components/SnippetCard';
import SearchBar from '@/components/SearchBar';
import RatingWidget from '@/components/RatingWidget';
import ThemeToggle from '@/components/ThemeToggle';
import type { Snippet } from '@/lib/types';

export default function Dashboard() {
  const [snippets, setSnippets] = useState<Snippet[]>([]);
  const [filteredSnippets, setFilteredSnippets] = useState<Snippet[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchSnippets();
  }, []);

  useEffect(() => {
    if (searchQuery) {
      const filtered = snippets.filter(
        (snippet) =>
          snippet.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          snippet.language.toLowerCase().includes(searchQuery.toLowerCase()) ||
          snippet.code.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setFilteredSnippets(filtered);
    } else {
      setFilteredSnippets(snippets);
    }
  }, [searchQuery, snippets]);

  const fetchSnippets = async () => {
    try {
      const response = await fetch('/api/snippets');
      if (response.ok) {
        const data = await response.json();
        setSnippets(data);
      }
    } catch (error) {
      console.error('Failed to fetch snippets:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="border-b sticky top-0 bg-white dark:bg-gray-950 z-10">
        <div className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <Link href="/dashboard" className="flex items-center gap-2">
              <Code2 className="w-8 h-8 text-primary-500" />
              <span className="text-2xl font-bold">Snippit</span>
            </Link>
            <div className="flex items-center gap-4">
              <ThemeToggle />
              <Link
                href="/snippets/new"
                className="flex items-center gap-2 px-4 py-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-colors"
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
            <div className="mb-6">
              <h1 className="text-3xl font-bold mb-2">My Snippets</h1>
              <p className="text-gray-600 dark:text-gray-400">
                {snippets.length} snippet{snippets.length !== 1 ? 's' : ''} total
              </p>
            </div>

            <div className="mb-6">
              <SearchBar value={searchQuery} onChange={setSearchQuery} />
            </div>

            {loading ? (
              <div className="text-center py-12 text-gray-500">Loading...</div>
            ) : filteredSnippets.length === 0 ? (
              <div className="text-center py-12">
                <Code2 className="w-16 h-16 mx-auto mb-4 text-gray-300 dark:text-gray-700" />
                <h3 className="text-xl font-semibold mb-2">
                  {searchQuery ? 'No snippets found' : 'No snippets yet'}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-6">
                  {searchQuery
                    ? 'Try a different search term'
                    : 'Create your first snippet to get started'}
                </p>
                {!searchQuery && (
                  <Link
                    href="/snippets/new"
                    className="inline-flex items-center gap-2 px-6 py-3 bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-colors"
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
            <div className="sticky top-24">
              <RatingWidget />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}