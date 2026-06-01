# Contributing to TELC German A1-to-B1 Sprachcoach 🎓🇩🇪

First off, thank you for considering contributing to this open-source project! We want to build the most comprehensive, easy-to-use, and visually stunning B1 German preparation coach, and your help is vital in making it perfect.

---

## 🌟 How You Can Help

You don't need to be an expert programmer to contribute! You can help by:
1. **Adding Vocabulary**: Extending `vocab.json` with new B1 words, improving English/Urdu translations, or adding better example sentences.
2. **Improving Grammar Rules**: Clarifying German explanations, fixing typos, or adding more rich **Urdu explanations (اردو رہنمائی)** in `grammarDatabase.ts`.
3. **Enhancing the UI/UX**: Improving CSS modules styles, adding animations, or building new interactive dashboard widgets.
4. **Writing Quiz Gaps**: Adding new Sprachbausteine mock questions in the Grammar Academy page.

---

## 📖 Step-by-Step Contribution Guides

### 1. Adding or Editing Vocabulary (`src/lib/vocab.json`)
The entire dictionary is stored in a clean, standard JSON format. The key is the German word (with articles/plurals if applicable), and the value is a 4-item array:
```json
"German Word": ["English Translation", "Urdu Translation", "Part of Speech / Type", "Example Sentence (English Translation)"]
```

**Example Entry**:
```json
"der Mietvertrag, ⸚e": [
  "rental contract",
  "کرایہ نامہ / معاہدہ",
  "Noun",
  "Ich habe den Mietvertrag gestern unterschrieben. (I signed the rental contract yesterday.)"
]
```

> [!TIP]
> Ensure that all example sentences follow the format: `German Sentence (English translation in parentheses)`. The application automatically parses the parentheses to split the sentence for the self-test blurs!

---

### 2. Adding Grammar Rules (`src/lib/grammarDatabase.ts`)
Grammar rules are defined in the `GRAMMAR_DATABASE` array. Each rule must satisfy the `GrammarRule` interface:

```typescript
export interface GrammarRule {
  id: number;
  title: string;
  level: "A1" | "A2" | "B1";
  category: string;
  formula: string;
  explanation: string; // Supports HTML tags for formatting
  urduExplanation: string; // Supports Urdu text & HTML tags
  examples: {
    german: string;
    english: string;
    urdu: string;
  }[];
}
```

Simply append your new rule object to the end of the `GRAMMAR_DATABASE` export.

---

### 3. Adding Sprachbausteine Quiz Gaps (`src/app/grammatik/page.tsx`)
The gaps quiz is managed by the `GRAMMAR_GAPS` array inside `src/app/grammatik/page.tsx`:
```typescript
interface GrammarGap {
  id: number;
  sentence: string; // Use '___' to indicate where the gap goes
  choices: string[]; // Provide 4 options
  correct: string; // The correct option
  hint: string;
  explanation: string;
  urduExplanation: string;
}
```

Just add a new question object to the array, incrementing the `id`.

---

## 💻 Technical Guidelines & Code Style

- **TypeScript**: Always write fully typed code. Avoid using `any` types.
- **Styling**:
  - We use a combination of **TailwindCSS** for global directives and utility bases, and **CSS Modules (`*.module.css`)** for component-specific glassmorphic styles.
  - Prioritize premium aesthetics: use gradients, harmonious colors, HSL variables, and smooth animations.
- **Client Components**: If your page uses state or `useEffect`, add `"use client";` at the very top.
- **Safe SSR**: When interacting with `localStorage`, always check if `typeof window !== "undefined"` first to avoid compilation warnings on server-side Next.js pre-rendering.

---

## 🔄 The Pull Request Process

1. **Fork** the repository and create your branch from `main`:
   ```bash
   git checkout -b feature/my-amazing-feature
   ```
2. Make your modifications (e.g., adding vocabulary, fixing styles).
3. **Verify locally**: Make sure there are no TypeScript or Next.js build errors by running:
   ```bash
   npm run build
   ```
4. **Commit** your changes with clear, descriptive commit messages:
   ```bash
   git commit -m "feat: add 50 new B1 housing words to vocab.json"
   ```
5. **Push** your branch to your fork:
   ```bash
   git push origin feature/my-amazing-feature
   ```
6. Open a **Pull Request** against our `main` branch with a description of what you added/improved!

---

Thank you for helping make German learning accessible, fun, and easy for everyone! 🚀🇩🇪🇵🇰
