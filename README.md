# Nexus Job Board — Frontend

A modern full-stack job board application frontend built with React, Tailwind CSS, and Framer Motion. Features dark/light mode, job search & filtering, bookmarks, and JWT authentication.

![React](https://img.shields.io/badge/React-19-61DAFB?style=flat&logo=react)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3-06B6D4?style=flat&logo=tailwindcss)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-11-FF0055?style=flat&logo=framer)
![Vite](https://img.shields.io/badge/Vite-6-646CFF?style=flat&logo=vite)

## 🔗 Links

- **Live Demo:** [nexus-jobboard-app.vercel.app](https://nexus-jobboard-app.vercel.app)
- **GitHub (Client):** [github.com/tomalkhan55/job-board](https://github.com/tomalkhan55/job-board)
- **GitHub (Server):** [github.com/tomalkhan55/job-board-server](https://github.com/tomalkhan55/job-board-server)

## Features

- **Dark / Light Mode** — Smooth theme toggle with persistent preference
- **JWT Authentication** — Register and login with role-based access
- **Employer / Jobseeker Roles** — Different dashboard for each role
- **Job Search & Filter** — Filter by category, type, sort by date
- **Bookmark Jobs** — Save jobs locally
- **Featured Jobs** — Highlighted jobs on homepage
- **20 Demo Jobs** — Seed data for instant preview
- **Skeleton Loading** — Shimmer effect while data loads
- **Pagination** — Load more jobs on demand
- **Framer Motion** — Smooth animations throughout
- **Fully Responsive** — Mobile friendly with hamburger menu

## Tech Stack

| Technology | Purpose |
|---|---|
| React 19 + Vite | Frontend framework |
| React Router DOM | Client-side routing |
| Tailwind CSS 3 | Styling |
| Framer Motion | Animations |
| Axios | API requests |
| React Hot Toast | Notifications |
| Lucide React | Icons |

## Getting Started

```bash
git clone https://github.com/tomalkhan55/job-board.git
cd job-board
npm install
```

Create `.env` file:
```
VITE_API_URL=https://job-board-server-zhlo.onrender.com/api
```

Run locally:
```bash
npm run dev
```

## Demo Credentials

```
Employer  → email: employer@demo.com  | password: demo1234
Jobseeker → email: jobseeker@demo.com | password: demo1234
```

## Pages

| Route | Page | Description |
|---|---|---|
| `/` | Home | Hero, categories, featured jobs |
| `/jobs` | Jobs | Browse, search, filter all jobs |
| `/jobs/:id` | Job Detail | Full job description |
| `/login` | Login | JWT login |
| `/register` | Register | Create employer/jobseeker account |
| `/dashboard` | Dashboard | User profile + posted jobs |
| `/post-job` | Post Job | Employer only — create job listing |

## License

MIT License — free to use for personal and commercial projects.

---

Built with React + Node.js + MongoDB