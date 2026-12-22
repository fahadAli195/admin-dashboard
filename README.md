<div align="center">

# Admin Dashboard

### A clean, modern interface for managing a platform with confidence

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![Firebase](https://img.shields.io/badge/Firebase-FFCA28?style=for-the-badge&logo=firebase&logoColor=black)

</div>

---

## Overview

Admin Dashboard is a web-based administration panel designed to make
platform management clear, organized, and efficient. It brings key
operational areas — users, sellers, offers, feedback, and ratings —
into one structured interface.

The project uses a component-driven React architecture, protected
routing, and Firebase services to support a maintainable and
responsive dashboard experience.

## Features

- **Secure access** — login flow with protected dashboard routes
- **Dashboard overview** — a central home for platform activity
- **User management** — view and manage platform users
- **Seller management** — browse sellers and view seller details
- **Offers management** — organize and review platform offers
- **Feedback & ratings** — monitor user feedback and ratings in one place
- **Responsive layout** — a consistent interface built with Tailwind CSS
- **User feedback** — toast notifications for clear, immediate responses

## Tech Stack

| Technology | Purpose |
| --- | --- |
| **React** | Component-driven user interface |
| **Vite** | Fast development and production builds |
| **Tailwind CSS** | Utility-first, responsive styling |
| **React Router** | Client-side routing and protected pages |
| **Firebase** | Backend services and platform data |
| **Lucide React** | Clean, consistent iconography |
| **React Hot Toast** | Elegant user notifications |
| **ESLint** | Code quality and consistency |

## Project Structure

```text
src/
├── components/   # Shared layout and route protection
├── context/      # Application-wide state and providers
├── hooks/        # Reusable React hooks
├── lib/          # Shared utilities and service helpers
├── pages/        # Dashboard, users, sellers, offers, feedback, and ratings
├── App.jsx       # Application routes and composition
└── main.jsx      # Application entry point
```

## Getting Started

### Prerequisites

- Node.js
- npm
- A configured Firebase project

### Installation

```bash
git clone https://github.com/fahadAli195/admin-dashboard.git
cd admin-dashboard
npm install
```

### Run Locally

```bash
npm run dev
```

### Build for Production

```bash
npm run build
```

### Preview the Production Build

```bash
npm run preview
```

### Lint

```bash
npm run lint
```

## Design Philosophy

> Simple on the surface. Thoughtful underneath.

This dashboard is built around clarity: clear hierarchy, consistent
components, and workflows that help administrators find what they need
without friction.

---

<div align="center">

Built by [Fahad](https://github.com/fahadAli195)

</div>
