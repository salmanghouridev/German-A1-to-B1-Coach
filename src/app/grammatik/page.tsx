"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import Header from "@/components/Header";
import { GRAMMAR_DATABASE, GrammarRule } from "@/lib/grammarDatabase";
import styles from "./page.module.css";

interface GrammarGap {
  id: number;
  sentence: string;
  choices: string[];
  correct: string;
  hint: string;
  explanation: string;
  urduExplanation: string;
}

const GRAMMAR_GAPS: GrammarGap[] = [
  {
    id: 1,
    sentence: "Ich interessiere mich sehr ___ diese Wohnung.",
    choices: ["für", "über", "an", "auf"],
    correct: "für",
    hint: "interessieren + sich + für (Akkusativ)",
    explanation: "The verb 'sich interessieren' always takes the preposition 'für' followed by the Accusative case to express interest in something.",
    urduExplanation: "فعل 'sich interessieren' کے ساتھ ہمیشہ حرفِ جار 'für' اور Akkusativ کیس لگتا ہے، جس کا مطلب ہے 'دلچسپی رکھنا'۔"
  },
  {
    id: 2,
    sentence: "Ich lebe ___ 5 Jahren in Deutschland.",
    choices: ["vor", "seit", "in", "für"],
    correct: "seit",
    hint: "Time connector starting in past, still active + Dativ",
    explanation: "The preposition 'seit' (since/for) is used for an action that started in the past and is still ongoing. It always requires the Dative case.",
    urduExplanation: "حرفِ جار 'seit' (سے) کا استعمال تب ہوتا ہے جب کوئی کام ماضی میں شروع ہوا ہو اور اب بھی جاری ہو۔ یہ ہمیشہ Dativ کیس لیتا ہے۔"
  },
  {
    id: 3,
    sentence: "Er arbeitet ___ Mechatroniker ___ einer bekannten Autofirma.",
    choices: ["als / bei", "wie / in", "als / an", "für / bei"],
    correct: "als / bei",
    hint: "Professions ('als') & Employers ('bei' + Dativ)",
    explanation: "Use 'als' to state a profession (as a...) and 'bei' + Dativ to indicate the employer or company you work for.",
    urduExplanation: "کسی پیشے یا نوکری کے صیغے کے لئے 'als' اور جس کمپنی یا آجر کے ہاں کام کرتے ہوں اس کے لئے 'bei' پلس Dativ لگتا ہے۔"
  },
  {
    id: 4,
    sentence: "Ich würde ___ sehr über eine schnelle Antwort freuen.",
    choices: ["mich", "sich", "dich", "mir"],
    correct: "mich",
    hint: "Reflexive pronoun for 'ich' in Accusative",
    explanation: "The verb 'sich freuen' (to be happy / look forward) is reflexive. For the subject 'ich', the correct Accusative reflexive pronoun is 'mich'.",
    urduExplanation: "فعل 'sich freuen' (خوش ہونا) ایک مڑنے والا فعل ہے۔ فاعل 'ich' کے لئے مفعولی مڑنے والا ضمیر ہمیشہ 'mich' ہوگا۔"
  },
  {
    id: 5,
    sentence: "Das Fenster soll ___ bleiben, ___ es draußen eiskalt ist.",
    choices: ["zu / weil", "auf / obwohl", "zu / dass", "geschlossen / trotzdem"],
    correct: "zu / weil",
    hint: "Window state ('zu' = closed) & reason ('weil' = because)",
    explanation: "The colloquial word for closed in this context is 'zu' (zu bleiben). 'weil' is a subordinating conjunction introducing the logical reason for closing it.",
    urduExplanation: "کھڑکی بند رکھنے کے لئے جرمن بول چال میں 'zu' بولا جاتا ہے۔ اور بند رکھنے کی وجہ بتانے کے لئے ماتحت ربط 'weil' (کیونکہ) استعمال ہوتا ہے۔"
  },
  {
    id: 6,
    sentence: "Ich freue mich schon sehr ___ das kommende Wochenende.",
    choices: ["auf", "über", "für", "an"],
    correct: "auf",
    hint: "sich freuen + preposition for future events",
    explanation: "Use 'sich freuen auf' + Accusative to look forward to future happy events. Use 'sich freuen über' for present or past events.",
    urduExplanation: "مستقبل کی کسی خوشی یا ایونٹ کا بے صبری سے انتظار کرنے کے لئے 'sich freuen auf' پلس Akkusativ استعمال کیا جاتا ہے۔"
  },
  {
    id: 7,
    sentence: "___ es gestern stark geregnet hat, ist er joggen gegangen.",
    choices: ["Obwohl", "Weil", "Trotzdem", "Wenn"],
    correct: "Obwohl",
    hint: "Contrast conjunction (Although) pushing verb to end",
    explanation: "The subordinating conjunction 'obwohl' (although/even though) introduces a contrast. It pushes the conjugated verb 'hat' to the absolute end.",
    urduExplanation: "جملوں کے درمیان تضاد (contrast) ظاہر کرنے کے لئے 'obwohl' (اگرچہ) لگتا ہے۔ یہ ایک ماتحت لفظ ہے جو ورب کو آخر میں دھکیل دیتا ہے۔"
  },
  {
    id: 8,
    sentence: "Er hat viel gelernt, ___ hat er die Prüfung nicht bestanden.",
    choices: ["trotzdem", "obwohl", "deshalb", "aber"],
    correct: "trotzdem",
    hint: "Adverbial connector of contrast (Nevertheless) + Verb (Pos 2)",
    explanation: "The adverbial connector 'trotzdem' (nevertheless) connects two main clauses. It stands in Position 1, forcing the verb ('hat') to follow immediately.",
    urduExplanation: "ایڈورب کنیکٹر 'trotzdem' (اس کے باوجود / پھر भी) جملے کے آغاز میں آتا ہے اور اپنے فوراً بعد دوسرے نمبر پر ورب کو لاتا ہے۔"
  },
  {
    id: 9,
    sentence: "Könnten Sie mir bitte ___ der Hausarbeit helfen?",
    choices: ["bei", "mit", "zu", "für"],
    correct: "bei",
    hint: "helfen + preposition + Dativ",
    explanation: "The verb 'helfen' (to help) is paired with the fixed preposition 'bei' followed by a Dativ noun to specify the task you are helping with.",
    urduExplanation: "کسی کام یا ہوم ورک میں مدد کرنے کے لئے جرمن کا پکا جوڑا 'helfen bei' پلس Dativ استعمال کیا جاتا ہے۔"
  },
  {
    id: 10,
    sentence: "Das ist das Haus, ___ Dach rot angestrichen ist.",
    choices: ["dessen", "deren", "das", "welches"],
    correct: "dessen",
    hint: "Genitive relative pronoun for Neuter singular ('whose')",
    explanation: "To show possession in relative clauses ('whose roof'), use the genitive relative pronoun 'dessen' for masculine/neuter singular nouns.",
    urduExplanation: "رشتہ نما جملے میں نیوٹرل اسم (das Haus) کی ملکیت بتانے کے لئے جینیٹو رشتہ نما ضمیر 'dessen' (جس کی چھت) استعمال ہوتا ہے۔"
  }
];

function GrammatikContent() {
  const searchParams = useSearchParams();
  const [activeMode, setActiveMode] = useState<"rules" | "gaps">("rules");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedLevel, setSelectedLevel] = useState<string>("ALL");
  const [rules, setRules] = useState<GrammarRule[]>([]);
  const [showUrdu, setShowUrdu] = useState<boolean>(true);
  const [isLocal, setIsLocal] = useState<boolean>(false);

  // Quiz States for Sprachbausteine
  const [userAnswers, setUserAnswers] = useState<Record<number, string>>({});
  const [checkedGaps, setCheckedGaps] = useState<Record<number, boolean>>({});
  const [quizScore, setQuizScore] = useState<number | null>(null);

  useEffect(() => {
    setRules(GRAMMAR_DATABASE);
    
    // Load Urdu visibility preference from localStorage safely on client side
    const saved = localStorage.getItem("grammar_show_urdu");
    if (saved !== null) {
      setShowUrdu(saved === "true");
    }

    if (typeof window !== "undefined") {
      const hostname = window.location.hostname;
      if (hostname === "localhost" || hostname === "127.0.0.1") {
        setIsLocal(true);
      }
    }

    // Filter to a specific topic if requested in query parameters
    const topicId = searchParams.get("topic") || searchParams.get("id");
    if (topicId) {
      const matched = GRAMMAR_DATABASE.find(r => r.id === topicId);
      if (matched) {
        setSearchTerm(matched.title);
        setActiveMode("rules");
      }
    }
  }, [searchParams]);

  const handleToggleUrdu = () => {
    const nextVal = !showUrdu;
    setShowUrdu(nextVal);
    localStorage.setItem("grammar_show_urdu", String(nextVal));
  };

  // Filter grammar rules based on level tab and search keyword
  const filteredRules = rules.filter((rule) => {
    const matchesLevel = selectedLevel === "ALL" || rule.level === selectedLevel;
    
    const searchLower = searchTerm.toLowerCase();
    const matchesSearch =
      searchTerm === "" ||
      rule.title.toLowerCase().includes(searchLower) ||
      rule.formula.toLowerCase().includes(searchLower) ||
      rule.explanation.toLowerCase().includes(searchLower) ||
      rule.category.toLowerCase().includes(searchLower) ||
      rule.urduExplanation.includes(searchTerm);

    return matchesLevel && matchesSearch;
  });

  // Quiz actions
  const handleSelectOption = (gapId: number, option: string) => {
    if (checkedGaps[gapId]) return; // locked once checked
    setUserAnswers({
      ...userAnswers,
      [gapId]: option
    });
  };

  const handleCheckGap = (gapId: number) => {
    if (!userAnswers[gapId]) {
      alert("Bitte wählen Sie zuerst eine Option aus!");
      return;
    }
    setCheckedGaps({
      ...checkedGaps,
      [gapId]: true
    });
  };

  const handleCheckAllGaps = () => {
    const answeredCount = Object.keys(userAnswers).length;
    if (answeredCount < GRAMMAR_GAPS.length) {
      alert(`Bitte beantworten Sie alle ${GRAMMAR_GAPS.length} Fragen vor der Auswertung!`);
      return;
    }

    // Lock all and compute score
    const newChecked: Record<number, boolean> = {};
    let score = 0;
    GRAMMAR_GAPS.forEach((gap) => {
      newChecked[gap.id] = true;
      if (userAnswers[gap.id] === gap.correct) {
        score++;
      }
    });

    setCheckedGaps(newChecked);
    setQuizScore(score);

    // Save highest score to localStorage
    if (typeof window !== "undefined") {
      const savedBest = localStorage.getItem("grammar_quiz_best_score");
      const currentBest = savedBest ? parseInt(savedBest, 10) : 0;
      if (score > currentBest) {
        localStorage.setItem("grammar_quiz_best_score", score.toString());
      }
      localStorage.setItem("last_study_date", new Date().toDateString());
    }
  };

  const handleResetQuiz = () => {
    setUserAnswers({});
    setCheckedGaps({});
    setQuizScore(null);
  };

  return (
    <div className={styles.container}>
      <Header />

      <main className={styles.main}>
        {/* Page Header */}
        <section className={styles.pageHeader}>
          <div className={styles.titleArea}>
            <h1 className={styles.title}>
              Grammatik-Akademie <span>(A1 bis B1)</span>
            </h1>
            <p className={styles.subtitle}>
              Lerne alle wichtigen Grammatikregeln für die TELC B1 Prüfung mit englischen und Urdu Erklärungen.
            </p>
          </div>
          <div style={{ display: "flex", gap: "10px" }}>
            <Link href="/grammatik/focus">
              <button className={styles.backBtn} style={{ borderColor: "var(--accent-gold)", color: "var(--accent-gold)" }}>
                📖 Fokusmodus
              </button>
            </Link>
            <Link href="/">
              <button className={styles.backBtn}> Zurück zum Dashboard</button>
            </Link>
          </div>
        </section>

        {/* Mode Selector Tabs (Rules vs Quiz) */}
        <section className={styles.modeTabsRow}>
          <button
            className={`${styles.modeTabBtn} ${activeMode === "rules" ? styles.activeModeTab : ""}`}
            onClick={() => setActiveMode("rules")}
          >
            📖 Grammatik-Regeln & Tabellen (Rules & Charts)
          </button>
          <button
            className={`${styles.modeTabBtn} ${activeMode === "gaps" ? styles.activeModeTab : ""}`}
            onClick={() => setActiveMode("gaps")}
          >
            ⚡ Sprachbausteine (Grammar Gaps Practice)
          </button>
        </section>

        {/* MODE 1: GRAMMAR RULES LIST */}
        {activeMode === "rules" && (
          <>
            {/* Search & Tabs Controls */}
            <section className={styles.controlsRow}>
              <div className={styles.searchBarRow}>
                {/* Live Search Input */}
                <input
                  type="text"
                  className={styles.searchInput}
                  placeholder="🔍 Grammatik-Regel suchen... (z.B. 'Passiv', 'Nebensatz', 'Genitiv')"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />

                {/* Urdu guide filter toggle button */}
                <button
                  type="button"
                  className={`${styles.toggleUrduBtn} ${showUrdu ? styles.toggleUrduBtnActive : ""}`}
                  onClick={handleToggleUrdu}
                  title="Klicken, um Urdu-Übersetzungen ein- oder auszublenden"
                >
                  {showUrdu ? "🇵🇰 Urdu: Sichtbar 👁️" : "🇵🇰 Urdu: Ausgeblendet ❌"}
                </button>
              </div>

              {/* Level tabs selector */}
              <div className={styles.tabsRow}>
                <button
                  className={`${styles.tabBtn} ${selectedLevel === "ALL" ? styles.activeTabBtn : ""}`}
                  onClick={() => setSelectedLevel("ALL")}
                >
                  Alle Niveaus (All Levels)
                </button>
                <button
                  className={`${styles.tabBtn} ${selectedLevel === "A1" ? styles.activeTabBtn : ""}`}
                  onClick={() => setSelectedLevel("A1")}
                >
                  A1-Grammatik
                </button>
                <button
                  className={`${styles.tabBtn} ${selectedLevel === "A2" ? styles.activeTabBtn : ""}`}
                  onClick={() => setSelectedLevel("A2")}
                >
                  A2-Grammatik
                </button>
                <button
                  className={`${styles.tabBtn} ${selectedLevel === "B1" ? styles.activeTabBtn : ""}`}
                  onClick={() => setSelectedLevel("B1")}
                >
                  B1-Grammatik
                </button>
              </div>
            </section>

            {/* Rules Cards Loop */}
            <section className={styles.rulesGrid}>
              {filteredRules.length === 0 ? (
                <div style={{ textAlign: "center", padding: "50px", color: "var(--text-muted)", background: "var(--bg-secondary)", borderRadius: "12px", border: "1px solid var(--border-color)" }}>
                  Keine Grammatikregeln zu diesem Suchbegriff gefunden.
                </div>
              ) : (
                filteredRules.map((rule) => {
                  const levelStyle =
                    rule.level === "A1"
                      ? styles.levelA1
                      : rule.level === "A2"
                      ? styles.levelA2
                      : styles.levelB1;

                  return (
                    <div key={rule.id} className={`${styles.ruleCard} glassmorphism`}>
                      
                      {/* Title and Badge Bar */}
                      <div className={styles.cardHeader}>
                        <h2 className={styles.cardTitle}>{rule.title}</h2>
                        <div className={styles.badgeRow}>
                          <span className={`${styles.levelBadge} ${levelStyle}`}>
                            {rule.level}-Niveau
                          </span>
                          <span className={styles.catBadge}>{rule.category}</span>
                        </div>
                      </div>

                      {/* Monospace Formula Code Box */}
                      <div className={styles.formulaContainer}>
                        <strong>Struktur-Formel:</strong> <code>{rule.formula}</code>
                      </div>

                      {/* Informational columns */}
                      <div className={`${styles.infoColumns} ${!showUrdu ? styles.singleColumn : ""}`}>
                        {/* English translation left column */}
                        <div className={styles.leftCol}>
                          <span className={styles.sectionSubTitle}>Deutscher Grammatik-Tipp</span>
                          <div className={styles.explanationText} dangerouslySetInnerHTML={{ __html: rule.explanation }} />
                        </div>

                        {/* Urdu translation right column */}
                        {showUrdu && (
                          <div className={styles.urduBox}>
                            <div className={styles.urduTitle}>🇵🇰 اردو میں رہنمائی (Urdu Guide):</div>
                            <div className={styles.urduText} dangerouslySetInnerHTML={{ __html: rule.urduExplanation }} />
                          </div>
                        )}
                      </div>

                      {/* Interactive example sentences rows */}
                      <div className={styles.examplesContainer}>
                        <span className={styles.sectionSubTitle}>📝 Beispielsätze zum Üben (Examples):</span>
                        <div className={styles.examplesList}>
                          {rule.examples.map((ex, exIdx) => (
                            <div key={exIdx} className={`${styles.exampleRow} ${!showUrdu ? styles.exampleRowNoUrdu : ""}`}>
                              <span className={styles.exGerman}>🔹 &quot;{ex.german}&quot;</span>
                              <span className={styles.exEnglish}>{ex.english}</span>
                              {showUrdu && <span className={styles.exUrdu}>{ex.urdu}</span>}
                            </div>
                          ))}
                        </div>
                      </div>

                    </div>
                  );
                })
              )}
            </section>
          </>
        )}

        {/* MODE 2: SPRACHBAUSTEINE GAP-FILL QUIZ */}
        {activeMode === "gaps" && (
          <section className={styles.quizSection}>
            {/* Overview Strategy Card */}
            <div className={`${styles.strategyCard} glassmorphism`} style={{ borderLeftColor: "var(--accent-gold)" }}>
              <div className={styles.strategyTitle}>
                <span style={{ color: "var(--accent-gold)" }}>🏆</span>
                <h3 style={{ color: "var(--accent-gold)" }}>TELC B1 Sprachbausteine: Taktik & Punkte</h3>
              </div>
              <p className={styles.strategyText}>
                Bei den <strong>Sprachbausteinen</strong> (Grammar Gaps) wird dein Wissen über Artikel, Präpositionen, 
                Reflexivpronomen und Konjunktionen getestet. Wähle für jede Lücke die grammatikalisch korrekte Option aus. 
                Lese die **Urdu/Englisch Erklärungen** nach dem Lösen sorgfältig durch, um die Lücke komplett zu meistern!
              </p>
            </div>

            {/* Score Tracker Widget */}
            {quizScore !== null && (
              <div className={`${styles.scoreBanner} glassmorphism`}>
                <div className={styles.scoreNumberCol}>
                  <span className={styles.scorePercent}>{Math.round((quizScore / GRAMMAR_GAPS.length) * 100)}%</span>
                  <span className={styles.scoreFraction}>Ergebnis: {quizScore} / {GRAMMAR_GAPS.length} Richtig</span>
                </div>
                <div className={styles.scoreTextCol}>
                  <h4>{quizScore >= 8 ? "🎉 Fantastisch!" : quizScore >= 5 ? "👍 Gut gemacht!" : "📚 Übung macht den Meister!"}</h4>
                  <p>Du hast die Grammatik-Lücken gelöst. Lerne die fehlerhaften Punkte unten.</p>
                  <button className={styles.resetQuizBtn} onClick={handleResetQuiz}>
                    Nochmal versuchen 🔄
                  </button>
                </div>
              </div>
            )}

            {/* Gap Challenges Cards List */}
            <div className={styles.gapsList}>
              {GRAMMAR_GAPS.map((gap, index) => {
                const isAnswered = !!userAnswers[gap.id];
                const isChecked = !!checkedGaps[gap.id];
                const isCorrect = userAnswers[gap.id] === gap.correct;

                return (
                  <div key={gap.id} className={`${styles.gapCard} glassmorphism ${isChecked ? (isCorrect ? styles.gapCardCorrect : styles.gapCardWrong) : ""}`}>
                    <div className={styles.gapHeader}>
                      <span className={styles.gapNumber}>Aufgabe {index + 1}</span>
                      <span className={styles.gapHintBadge}>💡 Tipp: {gap.hint}</span>
                    </div>

                    {/* Sentence with Blank area */}
                    <div className={styles.gapSentenceRow}>
                      <p className={styles.gapSentence}>
                        {gap.sentence.split("___")[0]}
                        <span className={`${styles.blankField} ${isChecked ? (isCorrect ? styles.blankCorrect : styles.blankWrong) : (isAnswered ? styles.blankFilled : "")}`}>
                          {userAnswers[gap.id] || " ? "}
                        </span>
                        {gap.sentence.split("___")[1]}
                      </p>
                    </div>

                    {/* Option Pills */}
                    <div className={styles.optionsRow}>
                      {gap.choices.map((opt) => {
                        const isSelected = userAnswers[gap.id] === opt;
                        return (
                          <button
                            key={opt}
                            className={`${styles.optionPill} ${isSelected ? styles.optionPillActive : ""} ${isChecked ? styles.optionPillDisabled : ""}`}
                            onClick={() => handleSelectOption(gap.id, opt)}
                            disabled={isChecked}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>

                    {/* Individual Gap Feedback & Explanations */}
                    {isChecked && (
                      <div className={styles.gapExplanationBox}>
                        <div className={styles.gapStatusTitle} style={{ color: isCorrect ? "var(--success)" : "var(--accent-red)" }}>
                          {isCorrect ? "✅ Richtig!" : `❌ Falsch! (Richtige Antwort: ${gap.correct})`}
                        </div>
                        
                        <div className={`${styles.gapExplainCols} ${!showUrdu ? styles.gapExplainColsNoUrdu : ""}`}>
                          {/* English explanation */}
                          <div className={styles.gapExplainEn}>
                            <strong>Grammar Rule:</strong>
                            <p>{gap.explanation}</p>
                          </div>
                          
                          {/* Urdu guide */}
                          {showUrdu && (
                            <div className={styles.gapExplainUr}>
                              <strong>🇵🇰 اردو رہنمائی:</strong>
                              <p>{gap.urduExplanation}</p>
                            </div>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Check All Button */}
            {quizScore === null && (
              <div style={{ display: "flex", justifyContent: "center", margin: "30px 0" }}>
                <button className={styles.checkAllGapsBtn} onClick={handleCheckAllGaps}>
                  Lücken auswerten & benoten 📝
                </button>
              </div>
            )}
          </section>
        )}

        {/* TELC B1 Exam Prep Strategy advice */}
        <section className={`${styles.strategyCard} glassmorphism`}>
          <div className={styles.strategyTitle}>
            <span>🏆</span>
            <h3>TELC B1 Prüfungstaktik: Grammatik optimal nutzen</h3>
          </div>
          <p className={styles.strategyText}>
            Im TELC B1 Brief (**Schreiben**) und im **Sprechen** Teil 3 (Meinung begründen) bewerten Prüfer dich 
            stark nach der **Komplexität deiner Grammatik**. 
            Versuche immer, mindestens einen **Konjunktiv II** für höfliche Bitten (z.B. *&quot;Hätten Sie Zeit...&quot;*) 
            und 2–3 **Nebensätze** (z.B. *weil*, *obwohl*, *damit*) einzubauen!
          </p>
        </section>
      </main>
    </div>
  );
}

export default function GrammatikPage() {
  return (
    <Suspense fallback={<div style={{ padding: "50px", textAlign: "center" }}>Lädt...</div>}>
      <GrammatikContent />
    </Suspense>
  );
}
