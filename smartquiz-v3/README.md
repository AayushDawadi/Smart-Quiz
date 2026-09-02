# SmartQuiz V3 — Premium MERN Stack Quiz Platform

## What's New in V3
- ✅ Full Dark Mode / Light Mode with system detection
- ✅ Separate Admin Login page (/admin-login)
- ✅ Redesigned Login with animated floating category cards
- ✅ ThemeToggle on every page
- ✅ All pages updated with dark mode support
- ✅ Premium glassmorphism UI

## Quick Start

### Backend
```bash
cd backend
npm install
copy .env.example .env
# Add your MongoDB URI to .env
npm run seed
npm run dev
```

### Frontend
```bash
cd frontend
npm install
copy .env.example .env
npm run dev
```

## Credentials
- Admin: admin@smartquiz.com / Admin@123456
- Demo:  demo@smartquiz.com  / Demo@12345

## Routes
- /                  Home page
- /eligibility-test  Pre-login test (5 questions)
- /login             User login (after eligibility)
- /register          User register (after eligibility)
- /admin-login       Separate admin login
- /dashboard         User dashboard
- /quizzes           Quiz browser
- /quiz/:id          Take a quiz
- /result/:id        Quiz result
- /leaderboard       Global rankings
- /profile           User profile
- /history           Quiz history
- /admin             Admin dashboard
- /admin/users       Manage users
- /admin/quizzes     Manage quizzes
- /admin/categories  Manage categories
- /admin/questions   Manage questions
