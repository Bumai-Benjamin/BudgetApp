# BudgetApp — React + TypeScript Frontend

This is a starter frontend for a personal budgeting and spending application built with React, TypeScript, Tailwind CSS, React Router v6, Zustand, and React Query. It includes Framer Motion for animations and a clean, responsive layout.

Quick start (PowerShell):

```powershell
cd "c:\Users\benja\Documents\Budgetapp"
npm install
npm run dev
```

Build:

```powershell
npm run build
npm run preview
```

What's included:
- Vite + React + TypeScript scaffold
- Tailwind CSS setup
- Zustand store
- React Query setup (QueryClient in `src/main.tsx`)
- Mock API fixtures in `src/api/mockApi.ts`
- Reusable components in `src/components`
- Pages: Dashboard, Transactions, Budgets, Settings, Login

Next steps:
- Replace mock API with a real backend or MSW for development
- Add authentication and protected routes
- Add charts (e.g., Chart.js or Recharts)
