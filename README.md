# DOST VI Decision Support System - Frontend

<div align="center">

  <p align="center">
    <img src="https://cdn.worldvectorlogo.com/logos/next-js.svg" alt="Next.js" width="48" />
    &nbsp;&nbsp;&nbsp;
    <img src="https://cdn.worldvectorlogo.com/logos/typescript.svg" alt="TypeScript" width="48" />
    &nbsp;&nbsp;&nbsp;
    <img src="https://cdn.worldvectorlogo.com/logos/tailwind-css-2.svg" alt="Tailwind CSS" width="48" />
    &nbsp;&nbsp;&nbsp;
    <img src="https://ui.shadcn.com/favicon.ico" alt="Shadcn UI" width="48" />
    &nbsp;&nbsp;&nbsp;
    <img src="https://tanstack.com/favicon.ico" alt="TanStack Query" width="48" />
  </p>

  <p align="center">
    <img src="https://img.shields.io/badge/Next.js-16-black" alt="Next.js" />
    <img src="https://img.shields.io/badge/TypeScript-Strict-blue" alt="TypeScript" />
    <img src="https://img.shields.io/badge/TailwindCSS-Utility--First-38B2AC" alt="Tailwind CSS" />
    <img src="https://img.shields.io/badge/shadcn%2Fui-Component%20System-black" alt="shadcn/ui" />
    <img src="https://img.shields.io/badge/TanStack%20Query-Server%20State-FF4154" alt="TanStack Query" />
  </p>

  <p align="center">
    Frontend application for the <strong>DOST VI Decision Support System</strong>, providing an intuitive interface for evaluators and administrators to review, evaluate, and manage project proposals.
  </p>

</div>

---

## 📖 Overview

The frontend serves as the primary user interface for the Decision Support System, enabling evaluators and administrators to interact with project proposal data through a modern, responsive web application.

**System Architecture Role:**

- Consumes REST APIs from the NestJS backend service
- Handles authentication and role-based UI rendering
- Manages client-side state and caching for optimal performance
- Provides real-time feedback and data visualization for decision-making

**Key Features:**

- Role-aware dashboards for Admins and Evaluators
- Comprehensive proposal review and evaluation workflows
- Real-time data synchronization with backend services
- Responsive design for desktop and mobile devices

---

## 🎯 Core Responsibilities

**What this frontend does:**

- Renders intuitive dashboards and pages for different user roles
- Displays proposal details, evaluation metrics, and system recommendations
- Manages authentication tokens and session state
- Handles client-side validation and user interactions
- Provides accessible and responsive UI components

**What this frontend does NOT do:**

- Business logic validation (handled by backend)
- Decision scoring calculations (handled by ML service)
- Data persistence (handled by backend)
- Direct machine learning inference

---

## 🛠️ Tech Stack

| Technology                  | Purpose                             |
| --------------------------- | ----------------------------------- |
| **Next.js 16 (App Router)** | Application framework               |
| **TypeScript**              | Type safety and maintainability     |
| **Tailwind CSS**            | Utility-first styling               |
| **Shadcn UI**               | Reusable, accessible UI components  |
| **TanStack Query**          | Server-state management and caching |
| **REST API**                | Backend communication               |

---

## 📁 Project Structure

```
src/
├── app/            # Next.js App Router (pages, layouts, route handlers)
├── components/     # UI components (feature-based + shared)
│   ├── ui/         # Shadcn UI primitives (buttons, dialogs, inputs)
│   └── <feature>/  # Feature-specific components
├── hooks/          # Custom React hooks (UI logic orchestration)
├── services/       # API clients and external service integrations
├── types/          # TypeScript types, interfaces, and DTOs
├── assets/         # Static assets (images, icons, fonts)
└── lib/            # Framework-agnostic utilities and helpers
```

**Component Organization:**

- Feature-based components: `components/<feature>/`
- Shared components: `components/`
- Shadcn UI components: `components/ui/`
- Absolute imports use `@/` mapped to `src/`

---

## 📋 Prerequisites

Before running this application, ensure you have:

- **Node.js**: 18.x or higher
- **npm**: 9.x or higher
- **Backend Service**: Running and accessible
- **Environment Variables**: Properly configured

---

## ⚙️ Environment Variables

Create a `.env` file in the root directory based on `.env.example`:

```env
NEXT_PUBLIC_API_URL=http://localhost:4000
```

> ⚠️ Client-side variables must use the `NEXT_PUBLIC_` prefix  
> ⚠️ Never commit secrets or sensitive data to the repository

---

## 🚀 Quick Start

### Local Development

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Set up environment variables**

   ```bash
   cp .env.example .env
   # Edit .env with your configuration
   ```

3. **Start development server**

   ```bash
   npm run dev
   ```

4. **Access the application**
   ```
   http://localhost:3000
   ```

### Development Scripts

| Command          | Description                  |
| ---------------- | ---------------------------- |
| `npm run dev`    | Start development server     |
| `npm run build`  | Build production application |
| `npm run start`  | Start production server      |
| `npm run lint`   | Run ESLint checks            |
| `npm run format` | Format code with Prettier    |

---

## 🐳 Running with Docker

### Build the Docker Image

```bash
docker build -t dost-vi-dss-frontend .
```

### Run the Container

```bash
docker run -p 3000:3000 \
  -e NEXT_PUBLIC_API_URL="http://localhost:4000" \
  dost-vi-dss-frontend
```

### Access the Application

```
http://localhost:3000
```

> 💡 For multi-service deployment, refer to the deployment repository's Docker Compose configuration

---

## 🔐 Authentication & Authorization

**Authentication Method:**

- JWT-based authentication (Access + Refresh Tokens)
- Tokens issued and validated by the backend service

**User Roles:**

- **Admin**: Full system access and user management
- **Evaluator**: Project proposal review and evaluation

**Security Model:**

- Backend: Token validation and authorization enforcement
- Frontend: Route protection and role-based UI rendering
- Session management with automatic token refresh

> ⚠️ Frontend authorization is for UX only — the backend remains the source of truth for security

---

## 🧪 Quality Assurance

This repository enforces code quality through CI/CD pipelines:

**QA Pipeline** (runs on every push to any branch):

- TypeScript strict type checking
- ESLint and Prettier validation
- Production build verification

**Docker Pipeline** (runs on pull requests to `staging` and `main`):

- Docker image build verification
- Container startup checks

**Branching Strategy:**

- Feature branches → `staging` (testing and integration)
- `staging` → `main` (production-ready releases)

All pull requests must pass CI checks before merging.

---

## 🤝 Contributing

Contributions are welcome! Please read the contributing guidelines before submitting changes:

➡️ **`CONTRIBUTING.md`**

**Development Workflow:**

1. Fork the repository
2. Create a feature branch
3. Make your changes with clear commit messages
4. Ensure all CI checks pass
5. Submit a pull request

---

## 📝 Notes

- This project is under active development
- Documentation is updated regularly
- For issues or questions, please open a GitHub issue
