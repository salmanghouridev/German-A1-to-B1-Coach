# 🇩🇪 TELC German A1-to-B1 Sprachcoach 🇵🇰

> **Dein interaktiver B1 Sprachcoach** — A state-of-the-art, open-source web application designed to help learners master German vocabulary and grammar from A1 to B1 levels, tailored with dual English and **Urdu (اردو)** explanations. Designed specifically for passing the **TELC Deutsch B1** exam!

---

## 🚀 App Live Features

### 📊 1. Gamified Smart Dashboard
- **Dynamic Analytics Engine**: Tracks real-time **Lernfortschritt (Progress)** from the vocabulary database.
- **Ranks & XP Progression**: Gain XP through study tasks to level up from `B1 Novize 🛡️` to `B1 Meister 🏆` (10 XP per word, 20 XP per favorite, 50 XP per grammar high score).
- **Study Streak Tracker**: Daily study logger represented with a glowing flame animation.
- **Live Topic Badges**: Displays learned/total ratios and progress percentages for all 10 TELC B1 topics (Housing, Career, Health, Travel, etc.) dynamically.
- **B1 Express self-test Widget**: Quick vocabulary cards directly on the dashboard with one-click speech synthesis (`de-DE` natural speed), blurred translation reveals, and instant XP scoring!

### 📚 2. Vocabulary Center (Vokabel-Center)
- **3000+ Word DB**: High-quality general foundation & higher words loaded directly from open-source JSON (`vocab.json`).
- **Flexible Column Visibility**: Toggle columns for Article, Plural, POS, Cases, English, Urdu, Sentences, and Difficulty.
- **Smart Study Presets**: Select presets like "Nur Deutsch", "Sätze" or "Selbsttest" to hide columns under interactive frosted blurs.
- **Keyboard-Driven Focus Mode**: Flashcard style practice with native keyboard navigation:
  - `ArrowRight` / `ArrowLeft` for navigating cards.
  - `H` to show/hide details.
  - `L` to toggle learned status (+10 XP).
  - `S` to toggle favorite status.
  - `Esc` to exit Focus Mode.

### ⚙️ 3. Grammar Academy (Grammatik-Akademie)
- **Comprehensive Rules**: A1 to B1 structured rules with formula boxes, tips, and full Urdu guides.
- **Interactive Sprachbausteine Quiz**: Emulates the official TELC B1 mock gap-fill exam format, complete with immediate grading, grammar tips, and step-by-step Urdu/English explanations.

---

## 🛠️ Technology Stack

- **Core**: Next.js 16 (App Router), React 19, TypeScript
- **Styling**: TailwindCSS v4 & Vanilla CSS Modules (for highly modular glassmorphic component styles)
- **Icons**: Lucide React
- **Audio**: Web Speech Synthesis API (`de-DE`)
- **Data Persistence**: HTML5 `localStorage` (fully offline first, zero account creation required!)

---

## 💻 Getting Started

### Prerequisites
- Node.js (v18.x or higher)
- npm or yarn

### Installation
1. **Fork and Clone the Repository**
   ```bash
   git clone https://github.com/your-username/German-A1-to-B1-Coach.git
   cd German-A1-to-B1-Coach
   ```

2. **Install Dependencies**
   ```bash
   npm install
   ```

3. **Run Development Server**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser to experience your German coach locally!

4. **Production Build**
   To build and optimize the application:
   ```bash
   npm run build
   npm run start
   ```

---

## 📂 Project Architecture

```
├── public/                 # Static assets & icons
├── src/
│   ├── app/
│   │   ├── page.tsx        # Gamified Main Dashboard
│   │   ├── page.module.css # Dashboard Grid & Widget Styling
│   │   ├── vocab/          # Vocabulary Center Module
│   │   └── grammatik/      # Grammar Academy & Sprachbausteine Gaps Quiz
│   ├── components/
│   │   ├── Header.tsx      # Global Nav Bar (with Germany flag accent line)
│   │   └── Header.module.css
│   └── lib/
│       ├── vocab.json            # Large 3000+ word database (Easy to edit!)
│       ├── vocabDatabaseLarge.ts # Helper utilities for vocabulary parsing
│       ├── grammarDatabase.ts    # German structure formulas & Urdu grammar explanations
│       └── examData.ts           # Mock B1 reading/writing/speaking task banks
├── package.json
└── tsconfig.json
```

---

## 🤝 Contributing to Make it Perfect!

This is an **Open-Source project**! We welcome developers, translators, and language teachers of all skill levels to help expand vocabulary, improve grammatical explanations, fix Urdu translations, or enhance the dashboard UI.

Please refer to our **[Contribution Guide (CONTRIBUTING.md)](./CONTRIBUTING.md)** for step-by-step instructions on how to contribute vocabulary words, write clean TypeScript/CSS, or submit pull requests.

---

## 📄 License
This project is open-source and licensed under the **MIT License**. Feel free to use, modify, and distribute as you please.

*Lerne fleißig und meistere deine B1-Prüfung! Viel Erfolg!* 🎓🇩🇪
