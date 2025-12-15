import Link from 'next/link';
import { SignInButton, SignUpButton, SignedIn, SignedOut } from '@clerk/nextjs';
import { Code2, Lock, Zap } from 'lucide-react';
import ThemeToggle from '@/components/ThemeToggle';

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="border-b">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Code2 className="w-8 h-8 text-primary-500" />
            <span className="text-2xl font-bold">Snippit</span>
          </div>
          <div className="flex items-center gap-4">
            <ThemeToggle />
            <SignedOut>
              <SignInButton mode="modal">
                <button className="px-4 py-2 text-sm font-medium hover:text-primary-500 transition-colors">
                  Sign In
                </button>
              </SignInButton>
              <SignUpButton mode="modal">
                <button className="px-4 py-2 text-sm font-medium bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-colors">
                  Get Started
                </button>
              </SignUpButton>
            </SignedOut>
            <SignedIn>
              <Link
                href="/dashboard"
                className="px-4 py-2 text-sm font-medium bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-colors"
              >
                Dashboard
              </Link>
            </SignedIn>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className="container mx-auto px-4 py-20">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl font-bold mb-6">
            Your Code Snippets,
            <br />
            <span className="text-primary-500">Organized & Secure</span>
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 mb-8">
            Store, search, and retrieve your favorite code snippets and prompts instantly.
            Never lose that perfect solution again.
          </p>
          <SignedOut>
            <SignUpButton mode="modal">
              <button className="px-8 py-4 text-lg font-medium bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-colors">
                Start Building Your Library
              </button>
            </SignUpButton>
          </SignedOut>
          <SignedIn>
            <Link
              href="/dashboard"
              className="inline-block px-8 py-4 text-lg font-medium bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-colors"
            >
              Go to Dashboard
            </Link>
          </SignedIn>
        </div>

        {/* Features */}
        <div className="grid md:grid-cols-3 gap-8 mt-20 max-w-5xl mx-auto">
          <div className="p-6 rounded-xl border bg-white dark:bg-gray-900">
            <div className="w-12 h-12 rounded-lg bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center mb-4">
              <Zap className="w-6 h-6 text-primary-500" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Lightning Fast</h3>
            <p className="text-gray-600 dark:text-gray-400">
              Search and retrieve your snippets and prompts in milliseconds. No waiting, just coding & prompting.
            </p>
          </div>

          <div className="p-6 rounded-xl border bg-white dark:bg-gray-900">
            <div className="w-12 h-12 rounded-lg bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center mb-4">
              <Lock className="w-6 h-6 text-primary-500" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Secure & Private</h3>
            <p className="text-gray-600 dark:text-gray-400">
              Your snippets are encrypted and only accessible to you. No exceptions.
            </p>
          </div>

          <div className="p-6 rounded-xl border bg-white dark:bg-gray-900">
            <div className="w-12 h-12 rounded-lg bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center mb-4">
              <Code2 className="w-6 h-6 text-primary-500" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Multi-Language</h3>
            <p className="text-gray-600 dark:text-gray-400">
              Support for 10+ programming languages with syntax highlighting.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}