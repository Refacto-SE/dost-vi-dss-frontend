# Contributing Guidelines — Frontend

Thank you for contributing to the **DOST VI DSS Frontend**.  
These guidelines exist to keep the codebase **clean, predictable, and maintainable**.

---

## 📁 Project Structure Rules

- Follow the documented folder structure in `README.md`
- Use **feature-based folders** for components whenever possible
- Shared components should be reusable and generic
- Shadcn UI components must stay in `components/ui`

---

## 🧩 Component Guidelines

- Prefer **small, focused components**
- Avoid deeply nested component trees
- Do not mix data-fetching logic with pure UI components unless necessary
- Use TanStack Query **only for server state**

---

## 🧠 State Management

- **TanStack Query** → server state
- React state / hooks → local UI state
- Do not introduce new global state libraries without discussion

---

## 🧾 Commit Messages

This repository uses **Conventional Commits** enforced via commitlint.

### Format

````

type: message

```

### Common Types

- `feat` — new feature
- `fix` — bug fix
- `refactor` — code restructuring
- `docs` — documentation
- `chore` — maintenance tasks
- `test` — tests
- `build` — tooling or dependency changes

Example:

```

feat: add evaluator dashboard layout

```

---

## 🌱 Branch Naming

```

type/short-description

```

Examples:

```

feat/evaluator-dashboard
fix/login-redirect
docs/readme-update

```

---

## 🔁 Pull Requests

- Use the provided PR template
- Ensure CI passes before requesting review
- Keep PRs focused — avoid unrelated changes
- Squash commits before merging

---

## 🚫 What Not To Do

- Do not commit `.env` files
- Do not bypass lint or type checks
- Do not introduce dependencies without justification
```

````
