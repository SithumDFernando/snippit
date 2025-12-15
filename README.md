# Snippit - Code Snippet Manager

A modern full-stack web application for storing and managing code snippets with authentication and dark mode support.

## Tech Stack

- **Frontend:** Next.js 15 (App Router), TypeScript, Tailwind CSS
- **Authentication:** Clerk
- **Database:** Supabase (PostgreSQL)
- **UI Components:** Lucide React Icons

## Features

- 🔐 Secure authentication with Clerk (Google, GitHub, Email)
- 📝 Create, view, and search code snippets
- 🌓 Dark/Light theme toggle
- 💾 Persistent storage with Supabase
- ⭐ User feedback and rating system
- 🎨 Modern, responsive UI

## Getting Started

### Prerequisites

- Node.js 18+ installed
- A Clerk account ([clerk.com](https://clerk.com))
- A Supabase account ([supabase.com](https://supabase.com))

### 1. Clone the repository

```bash
git clone <your-repo-url>
cd snippit
```

### 2. Install dependencies

```bash
npm install
```

### 3. Set up Clerk

1. Go to [clerk.com](https://clerk.com) and create a new application
2. Enable Google, GitHub, and Email authentication
3. Copy your API keys

### 4. Set up Supabase

1. Go to [supabase.com](https://supabase.com) and create a new project
2. Go to SQL Editor and run the schema from `database/schema.sql`
3. Copy your project URL and API keys from Settings > API

### 5. Configure environment variables

Create a `.env.local` file in the root directory:

```bash
# Clerk Auth
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_...
CLERK_SECRET_KEY=sk_test_...

# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://xxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGc...
SUPABASE_SERVICE_ROLE_KEY=eyJhbGc...
```

### 6. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
snippit/
├── app/
│   ├── api/              # API routes (backend)
│   ├── dashboard/        # Protected dashboard page
│   ├── snippets/         # Snippet pages
│   ├── layout.tsx        # Root layout with providers
│   └── page.tsx          # Landing page
├── components/           # Reusable UI components
├── lib/                  # Utilities and types
│   ├── auth.ts          # Clerk auth helpers
│   ├── supabase.ts      # Supabase client
│   └── types.ts         # TypeScript interfaces
├── database/            # Database schema
└── middleware.ts        # Clerk auth middleware
```

## API Endpoints

- `GET /api/snippets` - List all user snippets
- `POST /api/snippets` - Create a new snippet
- `GET /api/snippets/[id]` - Get a single snippet
- `POST /api/feedback` - Submit app feedback (once per day)

## Database Schema

### snippets
- `id` (UUID) - Primary key
- `user_id` (TEXT) - Clerk user ID
- `title` (TEXT) - Snippet title
- `code` (TEXT) - Code content
- `language` (TEXT) - Programming language
- `created_at` (TIMESTAMP) - Creation timestamp

### app_feedback
- `id` (SERIAL) - Primary key
- `user_id` (TEXT) - Clerk user ID
- `rating` (INTEGER) - 1-5 star rating
- `comment` (TEXT) - Optional feedback comment
- `created_at` (TIMESTAMP) - Submission timestamp

## Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Import your repository on [vercel.com](https://vercel.com)
3. Add all environment variables from `.env.local`
4. Deploy!

## Learning Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Clerk Documentation](https://clerk.com/docs)
- [Supabase Documentation](https://supabase.com/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)

## License

MIT