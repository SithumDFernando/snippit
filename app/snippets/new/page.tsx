import { UserButton } from '@clerk/nextjs';
import Link from 'next/link';
import { Code2, ArrowLeft } from 'lucide-react';
import SnippetForm from '@/components/SnippetForm';
import ThemeToggle from '@/components/ThemeToggle';

export default function NewSnippet() {
  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <Link href="/dashboard" className="flex items-center gap-2">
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
        <div className="max-w-3xl mx-auto">
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400 hover:text-primary-500 mb-6"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Dashboard
          </Link>

          <div className="mb-8">
            <h1 className="text-3xl font-bold mb-2">Create New Snippet</h1>
            <p className="text-gray-600 dark:text-gray-400">
              Save your code for future reference
            </p>
          </div>

          <div className="p-8 rounded-xl border bg-white dark:bg-gray-900">
            <SnippetForm />
          </div>
        </div>
      </main>
    </div>
  );
}