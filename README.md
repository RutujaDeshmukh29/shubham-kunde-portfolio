# ⚡ Shubham Kunde — Developer & AI Terminal Portfolio

🌐 **Live Website**: [https://shubham-kunde-portfolio.vercel.app/](https://shubham-kunde-portfolio.vercel.app/)

[![Live Deployment](https://img.shields.io/badge/Live_Deployment-shubham--kunde--portfolio.vercel.app-10B981?style=for-the-badge&logo=vercel&logoColor=white)](https://shubham-kunde-portfolio.vercel.app/)

> **High-performance Developer, AI & Cyber Security Terminal Portfolio** built with **Next.js 15**, **Tailwind CSS**, **Framer Motion**, and **Web Audio API**. Designed with a futuristic Hacker Workstation aesthetic featuring an interactive CLI Terminal, real-time Matrix Rain canvas, Bento Grid layouts, and direct serverless mail dispatch.

![Next.js 15](https://img.shields.io/badge/Next.js-15-black?style=flat-square&logo=next.js&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-v4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Web Audio API](https://img.shields.io/badge/Web_Audio_API-Enabled-10B981?style=flat-square)
![Research Paper](https://img.shields.io/badge/IJARCCE-Published_Author-F59E0B?style=flat-square)
![License](https://img.shields.io/badge/License-MIT-emerald?style=flat-square)

---

## 🌟 Overview & Design Direction

This portfolio is engineered specifically for **Shubham Kunde** (AI & Machine Learning Developer / Cyber Security Practitioner) following a distinct **Developer & Hacker Terminal Aesthetic**:

- **Color Palette**: Emerald Green (`#10B981` / `#00FF88`) and Glowing Amber (`#F59E0B` / `#FFB000`) on dark obsidian surfaces (`#090D16`, `#0D131F`).
- **Interactive CLI Terminal**: A split-screen hero component featuring a real-time Linux-style terminal supporting commands `help`, `bio`, `skills`, `projects`, `paper`, `exp`, `contact`, `cat resume`, `sudo`, and `clear`.
- **Web Audio Synthesizer**: Custom retro mechanical keypress audio feedback on typing commands, with a live `AUDIO: ON` / `AUDIO: OFF` toggle button.
- **Matrix Rain & Interactive Grid Canvas**: Real-time canvas rendering Matrix characters rain combined with an interactive dot-grid that draws glowing vector trails to cursor hover coordinates.
- **Published Research Showcase**: Dedicated spotlight for Shubham's co-authored international research paper *"AgroBot: AI-Powered Smart Robotic Lawn Mower"* published in the **IJARCCE Journal**.
- **Serverless Contact Form**: Direct background email delivery to `shubhamkunde48@gmail.com` via FormSubmit API with zero client-side mail app requirement.

---

## 📂 Repository Directory Structure

```
shubham-portfolio/
├── public/
│   ├── Shubham_kunde_photo.png      # High-res profile portrait image
│   ├── Shubham Kunde CV.pdf         # Official downloadable PDF resume
│   └── Paper Presentation.pdf       # AgroBot Research Paper presentation certificate
├── src/
│   ├── app/
│   │   ├── favicon.ico              # Web application icon
│   │   ├── globals.css              # Custom Tailwind utilities, marquee keyframes & scrollbars
│   │   ├── layout.tsx               # Root layout with Space Grotesk & Fira Code fonts, SEO tags
│   │   └── page.tsx                 # Main single-page interactive dashboard
│   ├── components/
│   │   ├── ContactSection.tsx       # Direct serverless mail contact form & social links
│   │   ├── CertificationsGrid.tsx   # AWS Academy & Infosys Springboard badged cards
│   │   ├── EducationCard.tsx        # Academic achievements & grade records
│   │   ├── ExperienceTimeline.tsx   # Terminal-style timeline for Bitspark & Cyber Sanskar
│   │   ├── Footer.tsx               # System uptime counter & terminal prompt footer
│   │   ├── Hero.tsx                 # Split hero with typing effect & status pills
│   │   ├── InteractiveTerminal.tsx # Full CLI terminal supporting typing commands & audio clicks
│   │   ├── MatrixBackground.tsx     # Canvas-based Matrix rain code & reactive cursor grid
│   │   ├── Navbar.tsx               # Navigation header with sound toggle & resume CTA
│   │   ├── ProjectsBento.tsx        # Bento grid for E-commerce, Insta Clone, and AgroBot
│   │   ├── ResearchPaperCard.tsx    # IJARCCE published paper feature card
│   │   ├── SkillsBento.tsx          # Categorized bento grid with filter tabs (AI/ML, Web, Security)
│   │   ├── SocialIcons.tsx          # SVG icons for GitHub and LinkedIn
│   │   └── TechMarquee.tsx          # Dual bi-directional infinite scrolling tech ticker
│   ├── data/
│   │   └── profile.ts               # Single source of truth for resume data, projects, & links
│   └── lib/
│       └── audio.ts                 # Web Audio API synthesizer for terminal typing sound FX
├── package.json                     # NPM dependencies and build scripts
├── next.config.ts                   # Next.js configuration
├── tsconfig.json                    # TypeScript configuration
└── README.md                        # Documentation & setup instructions
```

---

## 🛠️ Tech Stack & Dependencies

- **Framework**: [Next.js 15 (App Router)](https://nextjs.org/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Icons**: Custom Inline SVGs & [Lucide React](https://lucide.react.dev/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Audio Synthesizer**: Native Browser Web Audio API (`AudioContext`)
- **Effects**: `canvas-confetti` for contact celebration bursts
- **Serverless Form**: FormSubmit API (`https://formsubmit.co/`)

---

## 🚀 Local Development Setup

Follow these steps to run the application locally on your machine:

### 1. Prerequisites
Ensure you have **Node.js 18.0+** and **npm** installed:
```bash
node -v
npm -v
```

### 2. Clone the Repository
```bash
git clone https://github.com/skpatil9022/shubham-kunde-portfolio.git
cd shubham-kunde-portfolio
```

### 3. Install Dependencies
```bash
npm install
```

### 4. Start Development Server
```bash
npm run dev
```

Open your browser and navigate to:
👉 **`http://localhost:3000`**

---

## 📦 How to Build for Production

To create an optimized production build:

```bash
npm run build
```

To test the production build locally:
```bash
npm run start
```

---

## 🌐 How to Deploy to Vercel

Deploying this Next.js 15 application to **Vercel** takes less than 2 minutes:

### Option A: Via GitHub & Vercel Dashboard (Recommended)

1. **Push Code to GitHub**:
   ```bash
   git add .
   git commit -m "Deploying portfolio to Vercel"
   git push origin main
   ```
2. **Go to Vercel**:
   - Log in to [Vercel](https://vercel.com).
   - Click **"Add New Project"** -> **"Import Git Repository"**.
   - Select `shubham-kunde-portfolio` repository.
3. **Deploy**:
   - Keep default settings (`Framework Preset: Next.js`).
   - Click **Deploy**.
   - Your live site link will be generated (e.g. `https://shubham-kunde-portfolio.vercel.app`).

### Option B: Via Vercel CLI

1. Install Vercel CLI globally:
   ```bash
   npm i -g vercel
   ```
2. Run deploy command:
   ```bash
   vercel
   ```
3. For production deployment:
   ```bash
   vercel --prod
   ```

---

## 👩‍💻 Built by Rutuja

**AI Engineer** building production-grade AI systems.

[![Portfolio](https://img.shields.io/badge/Portfolio-Visit-14b8a6?style=flat-square&logo=vercel&logoColor=white)](https://rutuja-deshmukh-portfolio.vercel.app/)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Connect-0077b5?style=flat-square&logo=linkedin)](https://www.linkedin.com/in/rutuja-deshmukh29)
[![GitHub](https://img.shields.io/badge/GitHub-Follow-181717?style=flat-square&logo=github)](https://github.com/RutujaDeshmukh29)

**Stack:** Python · FastAPI · LangGraph · Next.js 15 · pgvector · Groq · Framer Motion · TanStack Query · Zustand

---

<div align="center">

**If this project helped you, please ⭐ star the repository.**

It helps others discover it and motivates continued development.

</div>
