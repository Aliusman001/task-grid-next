# TaskGrid

A modern, frontend-only Project & Task Management Dashboard built with Next.js 16, React 19, TypeScript, Tailwind CSS v4, and Zustand.

---

## Features

### Authentication
- Login with DummyJSON API (`https://dummyjson.com/auth/login`)
- Registration & Forgot Password (simulated, no backend)
- Token stored in `localStorage`
- Protected routes — unauthenticated users are redirected to `/login`
- Password visibility toggle, form validation with Zod

### Dashboard
- Greeting card with current user name
- 4 stats cards: Total Projects, Total Tasks, Completed, Pending
- Pie chart — Task status distribution
- Bar chart — Tasks per project (completed vs pending)
- Line chart — Productivity trend (8-week view)
- Skeleton loading states

### Projects
- Full CRUD (Create / Edit / Delete / View)
- Search and status filter
- Card grid layout
- Admin-only create/edit/delete (role-based UI)
- Dummy data seeded on first load, persisted in `localStorage`

### Tasks
- Full CRUD
- **3 view modes**: Kanban (drag-and-drop), Table, Card grid
- Kanban columns: Pending → In Progress → Completed
- Drag tasks between columns with `@hello-pangea/dnd`
- Filters: search, priority, status, project
- Assign tasks to dummy users
- Overdue date highlighting
- Role-based edit/delete (admin sees all, users see their own)

### UI/UX
- Dark / Light mode toggle (persisted)
- Fully responsive (mobile, tablet, desktop)
- Collapsible sidebar on mobile
- Toast notifications
- Confirm dialogs for destructive actions
- Empty states and skeleton loaders
- 404 and error boundary pages

---

## Tech Stack

| Layer | Library |
|---|---|
| Framework | Next.js 16 (App Router) |
| Language | TypeScript 5 |
| Styling | Tailwind CSS v4 |
| State | Zustand 5 + `localStorage` persistence |
| Forms | React Hook Form 7 + Zod 4 |
| Charts | Recharts 3 |
| Drag & Drop | @hello-pangea/dnd |
| Icons | Lucide React |
| Notifications | React Hot Toast |
| UI Components | shadcn-style (custom) |

---

## Project Structure

```
task-grid-next/
├── app/
│   ├── (auth)/                  # Centered auth layout
│   │   ├── login/page.tsx
│   │   ├── register/page.tsx
│   │   └── forgot-password/page.tsx
│   ├── (dashboard)/             # Sidebar + navbar layout (auth guarded)
│   │   ├── dashboard/page.tsx   → /dashboard
│   │   ├── projects/page.tsx    → /projects
│   │   ├── tasks/page.tsx       → /tasks
│   │   └── settings/page.tsx    → /settings
│   ├── layout.tsx               # Root layout + Providers
│   ├── page.tsx                 # Redirects to /dashboard
│   ├── not-found.tsx
│   └── error.tsx
│
├── features/                    # Feature modules
│   ├── auth/                    # Login/register/forgot-password forms + hooks
│   ├── projects/                # ProjectCard, ProjectForm, ProjectFilters
│   ├── tasks/                   # KanbanBoard, TaskTable, TaskCard, TaskForm
│   └── dashboard/               # StatsCard, charts
│
├── components/
│   ├── ui/                      # Reusable primitives (Button, Input, Modal, Badge…)
│   └── layout/                  # Sidebar, Navbar, ProfileDropdown
│
├── store/                       # Zustand stores
│   ├── auth.store.ts
│   ├── projects.store.ts
│   ├── tasks.store.ts
│   └── theme.store.ts
│
├── lib/
│   ├── utils.ts                 # cn() utility
│   └── dummy-data.ts            # Seed data for projects, tasks, users
│
├── types/index.ts               # Global TypeScript types
├── constants/index.ts           # Labels, color maps, config
├── hooks/use-debounce.ts
└── middleware.ts
```

---

## Setup

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) — redirects to `/login` automatically.

---

## Demo Credentials

Use any user from [dummyjson.com/users](https://dummyjson.com/users).

| Field | Value |
|---|---|
| Username | `emilys` |
| Password | `emilyspass` |

Users with username `emilys` or `admin` receive the **Admin** role (full CRUD). All others get the **User** role (own tasks only).

---

## Authentication Flow

1. User submits credentials on `/login`
2. `useAuthStore.login()` POSTs to `https://dummyjson.com/auth/login`
3. On success: user + token stored in Zustand and `localStorage`
4. `(dashboard)/layout.tsx` checks `isAuthenticated` on mount and redirects unauthenticated users to `/login`
5. `logout()` clears localStorage and redirects to `/login`

---

## State Management

All state lives in Zustand stores with `persist` middleware:

| Store | `localStorage` key | Contents |
|---|---|---|
| `useAuthStore` | `tg-auth` | user, isAuthenticated |
| `useProjectsStore` | `tg-projects` | projects array |
| `useTasksStore` | `tg-tasks` | tasks array, viewMode |
| `useThemeStore` | `tg-theme` | light \| dark |

---

## Role-Based UI

| Action | Admin | User |
|---|---|---|
| View all projects & tasks | ✅ | ✅ |
| Create project | ✅ | ❌ |
| Edit / delete own tasks | ✅ | ✅ |
| Edit / delete others' tasks | ✅ | ❌ |
| Create tasks | ✅ | ✅ |

---

## Deployment (Vercel)

No environment variables required — this is a fully frontend-only project.

```bash
npx vercel
```

Or connect the GitHub repo at [vercel.com](https://vercel.com) for automatic deployments on push.
