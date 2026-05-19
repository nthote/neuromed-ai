# Contributing to NeuroMed AI

Thank you for your interest in contributing to NeuroMed AI! This document provides guidelines and instructions for contributing.

## 📋 Table of Contents

- [Code of Conduct](#code-of-conduct)
- [Getting Started](#getting-started)
- [Development Workflow](#development-workflow)
- [Coding Standards](#coding-standards)
- [Commit Convention](#commit-convention)
- [Pull Request Process](#pull-request-process)

## Code of Conduct

By participating in this project, you agree to maintain a respectful and inclusive environment. We are committed to providing a harassment-free experience for everyone.

## Getting Started

1. **Fork** the repository on GitHub
2. **Clone** your fork locally:
   ```bash
   git clone https://github.com/YOUR_USERNAME/neuromed-ai.git
   cd neuromed-ai
   ```
3. **Install dependencies:**
   ```bash
   npm install
   ```
4. **Set up the database:**
   ```bash
   cp .env.example .env
   npx prisma db push
   npx prisma generate
   ```
5. **Create a branch** for your feature or fix:
   ```bash
   git checkout -b feature/your-feature-name
   ```

## Development Workflow

1. Make your changes in the feature branch
2. Run the linter to ensure code quality:
   ```bash
   npm run lint
   ```
3. Test your changes locally:
   ```bash
   npm run dev
   ```
4. Build to check for compilation errors:
   ```bash
   npm run build
   ```

## Coding Standards

### TypeScript
- Use strict TypeScript — avoid `any` types
- Define interfaces/types for all data structures
- Use meaningful variable and function names

### React Components
- Use functional components with hooks
- Follow the existing component patterns in `src/components/`
- Use shadcn/ui components for UI elements

### Styling
- Use Tailwind CSS utility classes
- Follow the existing design token system in `globals.css`
- Maintain the glassmorphism design language

### API Routes
- Follow Next.js App Router conventions
- Include proper error handling and validation
- Return consistent JSON response structures

## Commit Convention

We follow the [Conventional Commits](https://www.conventionalcommits.org/) specification:

```
<type>(<scope>): <description>

[optional body]

[optional footer(s)]
```

### Types
| Type | Description |
|------|-------------|
| `feat` | New feature |
| `fix` | Bug fix |
| `docs` | Documentation changes |
| `style` | Code style changes (formatting, etc.) |
| `refactor` | Code refactoring |
| `test` | Adding or updating tests |
| `chore` | Maintenance tasks |
| `perf` | Performance improvements |

### Examples
```
feat(analysis): add support for MRI image analysis
fix(auth): resolve session timeout issue
docs(readme): update installation instructions
```

## Pull Request Process

1. Update the README.md if your changes affect setup or usage
2. Ensure your code passes linting (`npm run lint`)
3. Verify the build succeeds (`npm run build`)
4. Write a clear PR description explaining:
   - **What** changes were made
   - **Why** the changes are needed
   - **How** the changes work
5. Link any related issues
6. Request review from maintainers

### PR Title Format
Follow the same convention as commits:
```
feat(scope): brief description of change
```

---

Thank you for contributing to NeuroMed AI! 🧠✨
