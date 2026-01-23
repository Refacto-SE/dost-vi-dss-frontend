# Contributing Guidelines

Thank you for contributing to the **DOST VI Decision Support System - Frontend**.

These guidelines ensure the codebase remains clean, predictable, and maintainable. Please read carefully before contributing.

---

## 🌿 Branching Strategy

We follow a **two-stage merge workflow**:

```
feature branches → staging → main
```

### Branch Usage

| Branch      | Purpose                            |
| ----------- | ---------------------------------- |
| `type/name` | Individual feature or fix branches |
| `staging`   | Integration and testing branch     |
| `main`      | Production-ready, stable code      |

### Branch Naming Convention

Use the following format:

```
type/short-description
```

**Examples:**

```
feat/evaluator-dashboard
fix/login-redirect-issue
refactor/auth-flow
docs/update-readme
```

### Pull Request Rules

- All PRs **must target `staging`** branch
- Never push directly to `staging` or `main`
- Only tested and verified code from `staging` is merged into `main`
- CI must pass before any merge

---

## 🧾 Commit Message Standards

This repository follows **Conventional Commits** format.

### Format

```
type: description
```

### Common Types

| Type       | Usage                                      |
| ---------- | ------------------------------------------ |
| `feat`     | New feature or functionality               |
| `fix`      | Bug fix                                    |
| `refactor` | Code restructuring without behavior change |
| `docs`     | Documentation changes                      |
| `style`    | Code style/formatting (no logic change)    |
| `test`     | Adding or updating tests                   |
| `chore`    | Maintenance tasks, dependencies            |
| `perf`     | Performance improvements                   |

**Good Examples:**

```
feat: add evaluator dashboard layout
fix: resolve login redirect after authentication
refactor: simplify proposal filter logic
docs: update environment setup instructions
```

**Bad Examples:**

```
update stuff
fix things
WIP
changes
```

---

## 📁 Project Structure Rules

- Follow the documented folder structure in `README.md`
- Use **feature-based folders** for components (`components/<feature>/`)
- Shared components go directly in `components/`
- Shadcn UI components must stay in `components/ui/`
- Use absolute imports with `@/` prefix

---

## 🧩 Component Development Guidelines

### Component Organization

- Keep components **small and focused**
- Avoid deeply nested component hierarchies
- Separate UI components from data-fetching logic
- Make shared components reusable and generic

### State Management

- **TanStack Query** → server state and API calls
- **React hooks (useState, useReducer)** → local UI state
- Do not introduce new global state libraries without discussion

### Code Quality

- Use TypeScript strictly (no `any` types)
- Implement proper error handling
- Follow accessibility best practices
- Ensure responsive design

---

## 🧪 Testing Requirements

Tests are **required** for:

- Critical business logic
- Complex UI interactions
- Authentication and authorization flows
- Data transformation logic

Run tests before submitting PRs:

```bash
npm test
```

---

## 🔐 Security Rules

- **Never commit `.env` files**
- Do not bypass authentication or authorization checks
- Validate and sanitize user inputs
- Handle sensitive data appropriately
- Never log tokens or credentials

---

## 🚀 Development Workflow

### 1. Create a Feature Branch

```bash
git checkout -b feat/your-feature-name
```

### 2. Make Your Changes

- Write clean, readable code
- Follow existing patterns and conventions
- Add tests for critical logic

### 3. Run Quality Checks

```bash
npm run lint        # Check for linting issues
npm run typecheck  # TypeScript validation
npm test            # Run tests
npm run build       # Verify production build
```

### 4. Commit Your Changes

```bash
git add .
git commit -m "feat: add new feature description"
```

### 5. Push and Create PR

```bash
git push origin feat/your-feature-name
```

- Open a Pull Request targeting `staging`
- Use the provided PR template
- Ensure CI passes
- Request review from maintainers

### 6. Address Review Feedback

- Make requested changes
- Keep PRs focused and avoid scope creep
- Squash commits if needed before merging

---

## 🔄 CI/CD Pipeline

### QA Pipeline (runs on every push)

- TypeScript type checking
- ESLint validation
- Production build verification

### Docker Pipeline (runs on PRs to `staging` and `main`)

- Docker image build verification
- Container startup checks

> ⚠️ **All CI checks must pass before merge**

---

## 🚫 What Not To Do

- ❌ Do not commit environment files (`.env`, `.env.local`)
- ❌ Do not bypass linting or type checks
- ❌ Do not introduce dependencies without justification
- ❌ Do not push directly to `staging` or `main`
- ❌ Do not merge PRs with failing CI
- ❌ Do not include unrelated changes in PRs
- ❌ Do not use `any` type unless absolutely necessary

---

## 💡 Best Practices

- Write self-documenting code with clear variable names
- Add comments for complex logic only
- Keep functions small and single-purpose
- Use TypeScript types effectively
- Follow existing code patterns
- Ask questions when unclear

---

## 📞 Getting Help

If you need clarification on:

- Architecture decisions
- Component design patterns
- State management approaches
- API integration

Please open a discussion or ask maintainers before implementing.

---

## 📝 Final Notes

- Code quality and correctness are prioritized over speed
- This is a production-target system
- All contributions are reviewed thoroughly
- Be respectful and professional in all interactions

Thank you for contributing to the DOST VI Decision Support System!
