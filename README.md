<p align="center">
  <img src="public/banner.png" alt="NeuroMed AI Banner" width="100%" />
</p>

<h1 align="center">🧠 NeuroMed AI</h1>

<p align="center">
  <strong>Full-Functioning Medical Diagnostics Web Application</strong>
</p>

<p align="center">
  <em>AI-Powered Medical Image Analysis • Intelligent Symptom Assessment • Drug Interaction Checker • Clinical Decision Support</em>
</p>

<p align="center">
  <a href="#features">Features</a> •
  <a href="#tech-stack">Tech Stack</a> •
  <a href="#architecture">Architecture</a> •
  <a href="#getting-started">Getting Started</a> •
  <a href="#api-reference">API Reference</a> •
  <a href="#contributing">Contributing</a> •
  <a href="#license">License</a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Next.js-16-black?style=for-the-badge&logo=next.js&logoColor=white" alt="Next.js" />
  <img src="https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black" alt="React" />
  <img src="https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Prisma-6-2D3748?style=for-the-badge&logo=prisma&logoColor=white" alt="Prisma" />
  <img src="https://img.shields.io/badge/TailwindCSS-4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/License-MIT-green?style=for-the-badge" alt="License" />
</p>

---

## 📋 Overview

**NeuroMed AI** is a comprehensive, full-stack medical diagnostics web application that leverages artificial intelligence to assist healthcare professionals and patients with medical image analysis, symptom assessment, and drug interaction checking. Built with a modern tech stack and a stunning glassmorphism UI, it delivers a production-grade clinical decision support experience.

> **⚠️ Disclaimer:** This application is designed for educational and research purposes. Always consult qualified healthcare professionals for medical decisions.

---

## ✨ Features

### 🔬 AI-Powered Medical Image Analysis
- Upload and analyze medical images (X-rays, MRI, CT scans, dermatology, pathology, ophthalmology)
- AI-driven diagnostic suggestions with confidence scores
- Detailed findings with severity indicators and clinical recommendations
- Support for multiple imaging modalities

### 🩺 Intelligent Symptom Checker
- Comprehensive symptom input with severity levels, duration, and body region
- AI-powered differential diagnosis with probability assessments
- Contextual follow-up questions for refined analysis
- Emergency flag detection for critical symptoms

### 💊 Drug Interaction Checker
- Check interactions between multiple medications
- Severity classification (mild, moderate, severe, critical)
- Detailed mechanism descriptions and clinical recommendations
- Comprehensive drug database

### 📊 Clinical Dashboard
- Real-time analytics and statistics
- Analysis history with filterable results
- Patient profile management
- Interactive data visualizations with Recharts

### 🔐 Authentication & Security
- Secure JWT-based authentication system
- User registration with password strength validation
- Session management with HTTP-only cookies
- Per-user data isolation and privacy

### 🎨 Premium UI/UX
- Medical glassmorphism design language
- Dark mode optimized interface
- Framer Motion animations throughout
- Fully responsive — desktop, tablet, and mobile
- 48+ shadcn/ui components

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| **Framework** | [Next.js 16](https://nextjs.org/) (App Router) |
| **Language** | [TypeScript 5](https://www.typescriptlang.org/) |
| **UI Library** | [React 19](https://react.dev/) |
| **Styling** | [Tailwind CSS 4](https://tailwindcss.com/) |
| **Components** | [shadcn/ui](https://ui.shadcn.com/) + [Radix UI](https://www.radix-ui.com/) |
| **Animations** | [Framer Motion](https://www.framer.com/motion/) |
| **Database** | SQLite via [Prisma ORM 6](https://www.prisma.io/) |
| **Authentication** | JWT + bcrypt (custom implementation) |
| **Charts** | [Recharts](https://recharts.org/) |
| **State Management** | [Zustand](https://zustand-demo.pmnd.rs/) + [TanStack Query](https://tanstack.com/query) |
| **Forms** | [React Hook Form](https://react-hook-form.com/) + [Zod](https://zod.dev/) |
| **Package Manager** | [Bun](https://bun.sh/) / npm |

---

## 🏗️ Architecture

```
neuromed-ai/
├── prisma/
│   └── schema.prisma          # Database schema (User, Analysis models)
├── public/
│   ├── banner.png             # Repository banner
│   └── logo.svg               # Application logo
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── auth/
│   │   │   │   ├── login/     # POST - User authentication
│   │   │   │   ├── register/  # POST - User registration
│   │   │   │   ├── session/   # GET  - Session validation
│   │   │   │   └── logout/    # POST - Session termination
│   │   │   ├── analyses/      # GET/POST/DELETE - Analysis CRUD
│   │   │   ├── analyze-image/ # POST - AI image analysis
│   │   │   ├── analyze-symptoms/ # POST - AI symptom analysis
│   │   │   └── check-interactions/ # POST - Drug interaction check
│   │   ├── globals.css        # Global styles & design tokens
│   │   ├── layout.tsx         # Root layout with metadata
│   │   └── page.tsx           # Main application (Dashboard)
│   ├── components/
│   │   ├── auth/
│   │   │   └── auth-page.tsx  # Login/Signup UI
│   │   └── ui/                # 48+ shadcn/ui components
│   ├── hooks/
│   │   ├── use-mobile.ts      # Responsive hook
│   │   └── use-toast.ts       # Toast notification hook
│   └── lib/
│       ├── auth.ts            # JWT utilities & session management
│       ├── db.ts              # Prisma client singleton
│       ├── medical-data.ts    # Medical knowledge base
│       └── utils.ts           # Utility functions
├── .env.example               # Environment template
├── package.json               # Dependencies & scripts
├── tailwind.config.ts         # Tailwind configuration
└── tsconfig.json              # TypeScript configuration
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** ≥ 18.0 (or [Bun](https://bun.sh/) runtime)
- **npm** ≥ 9.0 (or Bun)
- **Git**

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/YOUR_USERNAME/neuromed-ai.git
   cd neuromed-ai
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   bun install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   ```
   Edit `.env` with your configuration:
   ```env
   DATABASE_URL="file:./db/neuromed.db"
   JWT_SECRET="your-secure-secret-key-min-32-characters"
   ```

4. **Initialize the database**
   ```bash
   npx prisma db push
   npx prisma generate
   ```

5. **Start the development server**
   ```bash
   npm run dev
   # or
   bun dev
   ```

6. **Open the application**
   Navigate to [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📡 API Reference

### Authentication

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/api/auth/register` | Create a new user account |
| `POST` | `/api/auth/login` | Authenticate and receive JWT token |
| `GET` | `/api/auth/session` | Validate current session |
| `POST` | `/api/auth/logout` | Terminate session |

### Medical Analysis

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/api/analyze-image` | Submit medical image for AI analysis |
| `POST` | `/api/analyze-symptoms` | Submit symptoms for AI assessment |
| `POST` | `/api/check-interactions` | Check drug-drug interactions |

### Data Management

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/analyses` | Retrieve user's analysis history |
| `POST` | `/api/analyses` | Save an analysis result |
| `DELETE` | `/api/analyses` | Delete analysis records |

---

## 🔐 Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `DATABASE_URL` | SQLite database file path | ✅ |
| `JWT_SECRET` | Secret key for JWT token signing (min 32 chars) | ✅ |
| `GOOGLE_CLIENT_ID` | Google OAuth client ID (for future OAuth) | ❌ |
| `HUGGINGFACE_API_KEY` | HuggingFace API key for AI inference | ❌ |

---

## 📜 Available Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start development server on port 3000 |
| `npm run build` | Build production bundle with standalone output |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint code quality checks |
| `npm run db:push` | Push Prisma schema to database |
| `npm run db:generate` | Generate Prisma client |
| `npm run db:migrate` | Run database migrations |
| `npm run db:reset` | Reset database (⚠️ destructive) |

---

## 🤝 Contributing

Contributions are welcome! Please read our [Contributing Guide](CONTRIBUTING.md) for details on our code of conduct and the process for submitting pull requests.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'feat: add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License — see the [LICENSE](LICENSE) file for details.

---

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org/) — The React Framework
- [shadcn/ui](https://ui.shadcn.com/) — Beautifully designed components
- [Prisma](https://www.prisma.io/) — Next-generation ORM
- [Framer Motion](https://www.framer.com/motion/) — Production-ready animations
- [Recharts](https://recharts.org/) — Composable charting library
- [Radix UI](https://www.radix-ui.com/) — Accessible component primitives

---

<p align="center">
  Made with ❤️ by the NeuroMed AI Team
</p>

<p align="center">
  <a href="#top">⬆ Back to Top</a>
</p>
