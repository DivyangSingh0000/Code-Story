# CODESTORY: Begin Your Journey of Coding

> *"Every master programmer was once a beginner who refused to stop debugging."*

**CODESTORY** is a gamified, quest-driven coding academy and interactive programming RPG. It transforms learning to code from a dry textbook chore into a coding adventure filled with quests, real-time live execution, Socratic AI mentorship, collectible badges, weekly competitive leagues, and community guild discussions.

---

## Table of Contents

- [The CODESTORY Vision](#the-codestory-vision)
- [Key Features](#key-features)
  - [Interactive Code Forge & Real-Time Test Runner](#1-interactive-code-forge--real-time-test-runner)
  - [Dex: The Multi-Persona AI Coding Companion](#2-dex-the-multi-persona-ai-coding-companion)
  - [Quest Tracks & Curated Curriculum](#3-quest-tracks--curated-curriculum)
  - [RPG Progression & Gamification Engine](#4-rpg-progression--gamification-engine)
  - [Adventurer Guild & Community Forum](#5-adventurer-guild--community-forum)
  - [Adventurer Profile & Security Armor](#6-adventurer-profile--security-armor)
  - [Offline-First Sync Engine](#7-offline-first-sync-engine)
- [Tech Stack & Architecture](#tech-stack--architecture)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
  - [Prerequisites](#prerequisites)
  - [Installation & Setup](#installation--setup)
  - [Environment Variables](#environment-variables)
  - [Development & Production Scripts](#development--production-scripts)
- [Pedagogical Philosophy](#pedagogical-philosophy)
- [License](#license)

---

## The CODESTORY Vision

Traditional online tutorials often present two extremes: passive video lectures where learners forget concepts quickly, or sterile technical documentation that lacks encouragement and feedback.

**CODESTORY** bridges the gap with a deliberate pedagogical loop:
1. **Learn by Doing**: Read concise, bite-sized theory accompanied by runnable examples.
2. **Immediate Feedback**: Write code in an embedded editor and run automated test suites with instant assertion checks.
3. **Socratic AI Guidance**: When stuck, summon **Dex**, an AI mentor that provides progressive nudges rather than spoiling the solution.
4. **Intrinsic & Extrinsic Motivation**: Level up, earn XP, maintain streaks with streak freezes, unlock rarity-tiered badges, and climb competitive leagues.

---

## Key Features

### 1. Interactive Code Forge & Real-Time Test Runner
- **Multi-Language Support**: Interactive sandboxes for **Python**, **JavaScript**, **HTML5/CSS3**, **SQL**, **C++**, **Bash CLI**, and **Git**.
- **Live Visual Preview**: Real-time rendering tab for HTML & CSS web design quests.
- **Automated Test Suites**: Granular test assertions with passing/failing status breakdowns for every exercise.
- **One-Click Debugging**: Direct integration between failing test results and Dex AI for instant root-cause diagnosis.
- **Editor Productivity**: Indentation support, shortcut execution (`Cmd/Ctrl + Enter`), snippet resetting, and solution reveal options.

### 2. Dex: The Multi-Persona AI Coding Companion
Powered by the Google Gemini API, **Dex** adapts its personality to your current learning mode:
- **Mentor Mode**: Socratic hints, conceptual nudges, and gentle progressive guidance without giving away answers immediately.
- **Bug Slayer Mode**: Surgical diagnosis of syntax errors, broken tests, logic bugs, and runtime exceptions.
- **Grand Architect Mode**: In-depth explanations of algorithmic efficiency, Big-O time/space complexity, and clean design patterns.
- **Battle Challenger Mode**: Interactive quizzes and comprehension tests to earn bonus mastery.
- **Actionable Tooling**: One-click code insertion into your active editor, clean code refactor recommendations, and automated code review scoring (0-100).

### 3. Quest Tracks & Curated Curriculum
- **Python Fundamentals & Intermediate**: Variables, control flow, loops, data structures, functions, and OOP.
- **Web Development**: HTML5 semantic markup, CSS3 styling, layout architecture, and responsive design.
- **JavaScript & React**: DOM manipulation, asynchronous programming, modern ES6+, and component mechanics.
- **Database & Systems**: Relational SQL querying, database schema creation, C++ fundamentals, Bash command-line mastery, and Git version control workflows.

### 4. RPG Progression & Gamification Engine
- **Leveling & XP Matrix**: Dynamic XP rewards scaled by quest difficulty and milestones.
- **Daily Streaks & Streak Freezes**: Consistent daily habit tracker protected by earnable streak shields.
- **Weekly Ranked Leagues**: Compete across five league divisions (**Bronze**, **Silver**, **Gold**, **Diamond**, and **Grandmaster**) with weekly reset ladders.
- **Rarity-Tiered Badges**: Collect **Common**, **Rare**, **Epic**, and **Legendary** badges for achievements, streaks, and community contributions.

### 5. Adventurer Guild & Community Forum
- **Categorized Discussions**: Filter questions by language, track, or topic (Python, Web, SQL, Projects, Mentorship).
- **Code-Formatted Posts & Comments**: Rich markdown rendering for shared questions and peer solutions.
- **Upvotes & Solved Badges**: Mark solutions as accepted and reward helpful guild members.
- **Summon Dex in Forums**: One-click summoning of Dex AI Mentor to provide comprehensive answers to community questions.

### 6. Adventurer Profile & Security Armor
- **Customization**: Pixel avatars, personalized warrior titles, and custom theme banners.
- **Portfolio Showcase**: View completed quests, showcase unlocked achievements, and share code snippets.
- **Two-Factor Authentication (2FA)**: Account security with TOTP authentication and backup recovery codes.

### 7. Offline-First Sync Engine
- LocalStorage persistence with an asynchronous sync queue that retains code snippets, streak status, and quest progress even when working offline.

---

## Tech Stack & Architecture

| Layer | Technologies |
|---|---|
| **Frontend Framework** | [React 19](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/) |
| **Build & Bundling** | [Vite 6](https://vitejs.dev/) + [esbuild](https://esbuild.github.io/) |
| **Styling & Icons** | [Tailwind CSS 4](https://tailwindcss.com/) + [Lucide Icons](https://lucide.dev/) |
| **Animations & FX** | [Motion](https://motion.dev/) + [Canvas Confetti](https://github.com/catdad/canvas-confetti) |
| **Markdown Rendering** | [React Markdown](https://github.com/remarkjs/react-markdown) |
| **Backend Server** | [Express 4](https://expressjs.com/) with native TypeScript support (`tsx`) |
| **AI Integration** | [Google Gen AI TypeScript SDK](https://www.npmjs.com/package/@google/genai) (`@google/genai`) |

---

## Project Structure

```
codestory/
├── server.ts                    # Express backend & Gemini API AI Tutor routes
├── index.html                   # Application entry point
├── metadata.json                # Project configuration & platform capabilities
├── package.json                 # Dependency definitions & build scripts
├── vite.config.ts               # Vite bundler configuration
└── src/
    ├── main.tsx                 # React DOM mount point
    ├── App.tsx                  # Root controller & navigation state
    ├── index.css                # Tailwind CSS global styling
    ├── types.ts                 # Core TypeScript interfaces & data types
    ├── components/
    │   ├── Navbar.tsx           # Top navigation bar, streak tracker, and user stats
    │   ├── CourseGrid.tsx       # Quest catalog & curriculum browser
    │   ├── LessonView.tsx       # Chapter map & quest selection dashboard
    │   ├── CodeEditor.tsx       # Interactive code editor, test runner & runner tabs
    │   ├── AiTutorModal.tsx     # Dex AI Assistant modal & persona controllers
    │   ├── Leaderboard.tsx      # Weekly league ladder & social cheer system
    │   ├── CommunityForum.tsx   # Guild discussion forum & AI mentor answers
    │   ├── ProfileModal.tsx     # User profile, statistics, and badge showcase
    │   ├── AuthModal.tsx        # Authentication & 2FA security management
    │   ├── DexFloatingButton.tsx# Quick-access floating trigger for Dex AI
    │   └── SyncIndicator.tsx    # Offline sync status badge
    ├── data/
    │   ├── courses.ts           # Course definitions, chapters, quests & tests
    │   ├── badges.ts            # Achievement badge catalog & criteria
    │   └── initialForum.ts      # Seed forum discussions & community threads
    └── services/
        └── storage.ts           # Offline storage, user profiles & sync queue management
```

---

## Getting Started

### Prerequisites
- **Node.js**: Version `18.x` or higher
- **npm**: Version `9.x` or higher
- **Gemini API Key** *(Optional for local AI responses; offline fallback mode is built-in)*

### Installation & Setup

1. **Clone the repository:**
   ```bash
   git clone https://github.com/DivyangSingh0000/code-story.git
   cd codestory
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure Environment Variables:**
   Create a `.env` file in the project root:
   ```env
   GEMINI_API_KEY=your_google_gemini_api_key_here
   ```

4. **Start the development server:**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser to begin your journey.

### Development & Production Scripts

- `npm run dev`: Boots the development server with live TypeScript compilation via `tsx`.
- `npm run build`: Compiles the frontend assets into `dist/` and bundles `server.ts` into `dist/server.cjs` via `esbuild`.
- `npm start`: Runs the compiled production server.
- `npm run lint`: Validates TypeScript typing and syntax without emitting files.

---

## Pedagogical Philosophy

1. **Low Floor, High Ceiling**: Quests start with simple, approachable concepts and scale to complex multi-step challenges.
2. **Encourage Experimentation**: Code runners run safely client-side so students can experiment without fear of breaking anything.
3. **Celebrate Consistency**: Daily streak rewards, league promotions, and unlockable badges build coding habits that stick.
4. **Empowering AI**: Dex operates as a thoughtful tutor that promotes active problem solving, never replacing the learner's own critical thinking.

---

## License

Distributed under the MIT License. See `LICENSE` for more information.

*Happy Coding, Adventurer! May your code compile cleanly on the first run.*
