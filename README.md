# MindMate

MindMate is a mental health assistant application built with Next.js 16. It helps users track their mental well-being through tests and provides an interactive chat interface.

## 🚀 Tech Stack

- **Framework**: [Next.js 16](https://nextjs.org/) (App Router, Server Actions)
- **Language**: TypeScript
- **Database**: MySQL (via [Prisma ORM](https://www.prisma.io/))
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Authentication**: Custom JWT-based auth (`jose`) with secure password hashing (`bcryptjs`)
- **Icons**: Lucide React

## ✨ Features

- **User Authentication**: Secure Sign Up and Login pages.
- **Mental Health Tests**: Take standardized tests to evaluate your mental state.
- **Chat Interface**: Interact with the AI assistant (ChatMessage model).
- **Dashboard**: View your test results and history.

## 🛠️ Getting Started

### 1. Prerequisites

- Node.js (v18 or higher)
- MySQL Database

### 2. Installation

Clone the repository and install dependencies:

```bash
git clone <repository-url>
cd mindmate
npm install
```

### 3. Environment Setup

Create a `.env` file in the root directory.

**Important:** Ensure this file is saved with **UTF-8 encoding**.

```env
# Connection string for your MySQL database
DATABASE_URL="mysql://user:password@localhost:3306/mindmate"

# Secret for session encryption (change this to a random strong string)
SESSION_SECRET="your-super-secret-key-at-least-32-chars"
```

### 4. Database Setup

Generate the Prisma client:

```bash
npx prisma generate
```

(Optional) Push the schema to your database if running for the first time:

```bash
npx prisma db push
```

### 5. Running the App

Start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## 📂 Project Structure

- `app/`: Next.js App Router pages and layouts.
  - `auth/`: Authentication pages (Login/Signup).
- `lib/`: Shared utilities.
  - `prisma.ts`: Prisma Client instance (singleton).
  - `auth.ts`: Authentication logic (hashing, JWT).
  - `actions.ts`: Server Actions for form submissions.
- `prisma/`: Database schema and migrations.
- `components/`: Reusable React components.

## 🤝 Contributing

Contributions are welcome! Please open an issue or submit a pull request.
