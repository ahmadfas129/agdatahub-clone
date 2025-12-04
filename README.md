# AgDataHub Clone

A production-ready clone of agdatahub.eu built with Next.js 14, TypeScript, Tailwind CSS, and SQLite.

## Features

- **Next.js 14** with App Router and TypeScript
- **Authentication** with NextAuth.js (credentials provider)
- **SQLite Database** with Better-SQLite3
- **Tailwind CSS** for styling
- **Protected Routes** with middleware
- **Responsive Design** matching agdatahub.eu

## Getting Started

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Set up the database:**
   ```bash
   npm run db:setup
   ```

3. **Run the development server:**
   ```bash
   npm run dev
   ```

4. **Open [http://localhost:3000](http://localhost:3000)**

## Default Credentials

- **Email:** admin@agdatahub.eu
- **Password:** admin123

## Project Structure

```
agdatahub-clone/
├── src/
│   ├── app/                 # Next.js App Router pages
│   │   ├── api/             # API routes
│   │   ├── login/           # Login page
│   │   ├── signup/          # Signup page
│   │   ├── dashboard/       # Protected dashboard
│   │   └── ...
│   ├── components/          # React components
│   └── lib/                 # Utilities and configurations
├── database/                # SQLite database
└── scripts/                 # Setup scripts
```

## Authentication

The application uses NextAuth.js with credentials provider:
- Signup creates new users with hashed passwords (bcrypt)
- Login validates credentials against the database
- Protected routes require authentication
- Middleware guards dashboard and profile pages

## Database Schema

- **users** table: id, name, email, password, createdAt
- **news** table: id, title, excerpt, content, image, date, category
- **products** table: id, name, description, image, category

## Technologies

- Next.js 14.2.3
- React 18
- TypeScript 5
- Tailwind CSS 3
- NextAuth.js 4
- SQLite (better-sqlite3)
- bcryptjs for password hashing
- Lucide React for icons

## Production Build

```bash
npm run build
npm start
```

## License

MIT
