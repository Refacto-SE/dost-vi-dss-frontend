# DOST VI Decicion Support System - Frontend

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

The **DOST VI Decision Support System (DSS) Frontend** is a web application built for **DOST Region VI evaluators and administrators**.  
It serves as the primary user interface for reviewing, evaluating, and managing project proposals using data provided by the backend services.

This repository contains the **entire frontend application** of the DSS, supporting both **Admin** and **Evaluator** roles.

---

## 📖 Overview

The frontend is designed to:

- Provide a **clear, efficient, and role-aware UI** for project proposal evaluation
- Consume backend APIs to display proposal data, evaluation metrics, and decision inputs
- Enforce **role-based access** at the UI level
- Serve as the main interaction layer of the DSS (no business logic lives here)

> This application focuses on **usability, clarity, and correctness**, ensuring evaluators can make informed decisions with minimal friction.

---

## 🧠 Core Responsibilities

What this frontend **does**:

- Renders dashboards and pages for **Admins** and **Evaluators**
- Displays proposal details, evaluation data, and system feedback
- Manages client-side state, caching, and API communication
- Handles authentication tokens and role-based UI behavior

What this frontend **does NOT do**:

- Business rules and validation (backend responsibility)
- Decision scoring logic
- Data persistence

---

## 🧱 Tech Stack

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

```txt
src/
├── app/            # Next.js App Router (pages, layouts, route handlers, route-level loading & error states)
├── components/     # UI components (feature-based + shared presentation components)
│   ├── ui/         # Shadcn UI primitives (buttons, dialogs, inputs, etc.)
│   └── <feature>/  # Feature-specific components composed into pages
├── hooks/          # Custom React hooks (UI logic + orchestration, consumes services)
├── services/       # API and external service clients (REST calls, auth, integrations)
├── types/          # Shared TypeScript types, interfaces, and DTOs
├── assets/         # Static assets (images, icons, illustrations, fonts)
└── lib/            # Framework-agnostic utilities and helpers (formatters, constants, config)

```

### Component Organization Rules

- **Feature-based components** live in `components/<feature>/`
- **Shared components** (headers, layouts, common UI) live directly under `components/`
- **Shadcn UI components** are placed in `components/ui`
- Avoid dumping everything into a generic `common/` folder

Absolute imports are enforced using `@/` mapped to `src/`.

---

## 🔑 Environment Variables

Environment variables are defined via a `.env` file.

A template is provided:

```bash
.env.example
```

Expected variables (subject to change during development):

- API base URL
- Authentication-related keys

> ⚠️ Client-side variables must use the `NEXT_PUBLIC_` prefix.
> ⚠️ **Never commit secrets** to the repository.

---

## 🚀 Development

### Local Development

```bash
npm install
npm run dev
```

The app runs at:

```
http://localhost:3000
```

---

### Running with Docker

This repo includes a Docker setup to ensure consistency across environments.

#### Build the image

```bash
docker build -t dost-vi-dss-frontend .
```

#### Run the container

```bash
docker run -p 3000:3000 dost-vi-dss-frontend
```

Access the app at:

```
http://localhost:3000
```

---

## 🧪 Quality & CI

This repository enforces quality checks via CI:

- TypeScript type checks
- Linting and formatting
- Production build validation
- Docker image build verification

All pull requests to `main` must pass CI before merging.

---

## 🔐 Authentication & Roles

Authentication will be implemented using **JWT**, issued and validated by the backend.

Planned roles:

- **Admin**
- **Evaluator**

Security model:

- Backend: JWT validation and authorization
- Frontend: route protection and role-based UI rendering

> Frontend authorization is for UX only — backend remains the source of truth.

---

## 🤝 Contributing

Please read the contribution guidelines before making changes:

➡️ **`.github/CONTRIBUTING.md`**

---

## 📌 Notes

- This project is under active development
- Public release is planned pending approval and removal of sensitive information
