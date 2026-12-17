# CRM Pishtaz — Frontend

A Persian (RTL) customer relationship management web app for **Pishtaz Sanat** (پیشتاز صنعت). It gives sales employees a workspace to manage customers, calls, products, and follow-ups, and gives admins an overview of the team, catalog, and performance.

> This repository contains only the frontend. It requires a separate backend API (see [Configuration](#configuration)).

## Features

### Employee panel
- **Dashboard** with personal stats and call charts
- **Customers**: searchable, paginated list with a detailed customer modal (information, calls, and products tabs)
- **Calls**: schedule and track calls with statuses (scheduled, done, rejected, unanswered)
- **Calendar** with a day view for planning follow-ups (Jalali date picker)
- **Notifications** and SMS to customers
- **Profile** management

### Admin panel
- **Dashboard** with team-wide statistics and charts
- **Employees**: create, edit, and ban or activate accounts; view an employee's profile and customers; send them messages
- **Customers**: browse all customers and transfer them between employees
- **Products** and **Jobs** (customer occupations) management

### General
- Role-based routing and session checks (`admin` / `employee`)
- Fully RTL interface with the Vazirmatn font
- Responsive layout: sidebar on desktop, bottom navigation and drawer on mobile
- Skeleton loading states and error boundaries on data-heavy pages

## Tech Stack

| Area | Tools |
| --- | --- |
| Framework | React 19 with the React Compiler |
| Build tool | Vite |
| Routing | React Router |
| Server state | TanStack Query (React Query) + Axios |
| Forms & validation | Formik + Yup |
| Charts | Recharts |
| Dates | react-multi-date-picker, react-date-object |
| UI | Custom component library (CSS Modules, class-variance-authority), Sonner toasts, react-spinners |
| Tooling | ESLint, Prettier |

## Getting Started

### Prerequisites
- Node.js (a current LTS release is recommended)
- npm
- A running instance of the CRM backend API

### Installation

```bash
git clone https://github.com/reza-karder/crm-pishtaz-frontend.git
cd crm-pishtaz-frontend
npm install
```

### Configuration

Create a `.env` file in the project root:

```env
VITE_API_BASE_URL=http://localhost:3000/api
```

| Variable | Description |
| --- | --- |
| `VITE_API_BASE_URL` | Base URL of the backend API. Requests are sent with credentials (`withCredentials: true`), so the backend must allow CORS with credentials for your frontend origin. |

### Run in development

```bash
npm run dev
```

The app will be available at the URL printed by Vite (usually `http://localhost:5173`).

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite dev server |
| `npm run build` | Create a production build in `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint |

## Deployment

The app builds to static files. An example `nginx.conf` is included, which serves `/app/dist` and falls back to `index.html` for client-side routing:

```bash
npm run build
```

Copy `dist/` to your server (the provided config expects it at `/app/dist`) and use `nginx.conf` as a starting point. Set `VITE_API_BASE_URL` **before** building, since Vite inlines it at build time.

## Project Structure

```
src/
├── api/          # Per-domain services, React Query keys, queries and mutations
├── assets/       # Fonts, icons, images
├── components/
│   ├── ui/       # Reusable primitives (Button, Input, Modal, Table, Tabs, ...)
│   ├── common/   # Shared pieces (auth guard, error/empty states, skeletons)
│   ├── layout/   # Sidebar, header, bottom nav, mobile drawer
│   ├── module/   # Feature components (customer modal, charts, forms, ...)
│   ├── templates/# Page templates (e.g. customers list)
│   └── pages/    # Route pages: admin/, user/, public/, auth/
├── config/       # Environment config
├── constants/    # Labels, statuses, navigation links
├── hooks/        # Custom hooks
├── lib/          # Axios and React Query clients
├── utils/        # Helpers and validators
└── router.jsx    # Route definitions and role-based guards
```

## Authentication & Roles

Authentication is session/cookie based. On navigation, the router checks the session and renders the matching layout:

- `employee`: routes under `/` (dashboard, customers, calendar, notifications, profile)
- `admin`: routes under `/admin` (dashboard, products, jobs, employees, customers, profile)

Unauthenticated users are sent to `/sign-in`.

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feat/your-feature`
3. Commit your changes (the project uses conventional-style messages, e.g. `feat(sms): ...`)
4. Run `npm run lint` before pushing
5. Open a pull request

## License

No license has been specified for this project yet. Add a `LICENSE` file to define how others may use it.
