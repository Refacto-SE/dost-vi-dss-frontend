# Frontend Architecture — DOST VI Decision Support System

This document describes the architectural decisions and patterns used in the **DOST VI DSS Frontend**.

---

## 🏗 Application Architecture

The frontend is built using **Next.js App Router**, enabling:

- Server Components for performance
- Client Components for interactivity
- Clear separation of routing, layout, and UI logic

The system follows a **thin-client architecture**:

- Backend owns business logic and validation
- Frontend focuses on presentation and interaction

---

## 🔄 Data Flow

```

User Action
↓
UI Component
↓
TanStack Query
↓
REST API (Backend)
↓
Response
↓
UI Update

```

### Why TanStack Query?

- Server-state caching
- Automatic refetching
- Retry and error handling
- Avoids unnecessary global state

---

## 🔐 Authentication Model

- JWT issued by backend
- Token stored client-side (implementation pending)
- Backend validates all requests
- Frontend uses token to:
  - Protect routes
  - Adjust UI based on role

---

## 👥 Role-Based UI

Planned roles:

- Admin
- Evaluator

Role handling:

- Backend enforces authorization
- Frontend hides or disables unauthorized UI actions

---

## 📁 Component Strategy

- **Feature-first organization**
- Shared components kept minimal
- UI primitives provided by Shadcn
- No domain logic inside UI components

---

## 🚀 Deployment Context

- This repo builds a standalone Docker image
- Deployment orchestration is handled by:
  - `dost-vi-dss-infrastructure` repository
- Frontend does not manage environment provisioning

---

## 🧭 Guiding Principles

- Clarity over cleverness
- Predictable structure
- Minimal abstractions
- Backend remains the source of truth
