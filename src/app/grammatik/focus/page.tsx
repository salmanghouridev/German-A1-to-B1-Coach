"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { 
  ArrowLeft, 
  ArrowRight, 
  X, 
  HelpCircle, 
  Award, 
  Layers, 
  BookOpen,
  Volume2,
  Check,
  AlertTriangle
} from "lucide-react";
import Header from "@/components/Header";
import { GRAMMAR_DATABASE, GrammarRule, QuizQuestion } from "@/lib/grammarDatabase";
import styles from "./page.module.css";

export default function GrammarFocusPage() {
  const [rules, setRules] = useState<GrammarRule[]>([]);
  const [levelFilter, setLevelFilter] = useState<"ALL" | "A1" | "A2" | "B1">("ALL");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showUrdu, setShowUrdu] = useState(true);

  // Practice Mode states (mini-quiz for active topic)
  const [showTopicQuiz, setShowTopicQuiz] = useState(false);
  const [selectedTopicChoice, setSelectedTopicChoice] = useState<string | null>(null);
  const [topicQuizChecked, setTopicQuizChecked] = useState(false);

  // Level Quiz states (full level-wide exam)
  const [quizModeActive, setQuizModeActive] = useState(false);
  const [quizLevel, setQuizLevel] = useState<"A1" | "A2" | "B1" | "ALL">("A1");
  const [quizQuestions, setQuizQuestions] = useState<{ ruleTitle: string; ruleId: string; question: QuizQuestion }[]>([]);
  const [currentQuizIndex, setCurrentQuizIndex] = useState(0);
  const [selectedQuizChoice, setSelectedQuizChoice] = useState<string | null>(null);
  const [quizChecked, setQuizChecked] = useState(false);
  const [quizScore, setQuizScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);
  const [savedBestScores, setSavedBestScores] = useState<Record<string, number>>({});

  // Fetch rules from API or use static as fallback
  useEffect(() => {
    const fetchLatest = async () => {
      try {
        const res = await fetch("/api/load-json");
        if (res.ok) {
          const data = await res.json();
          setRules(data);
        } else {
          setRules(GRAMMAR_DATABASE);
        }
      } catch {
        setRules(GRAMMAR_DATABASE);
      }
    };
    fetchLatest();

    // Load Urdu show/hide state
    const savedUrdu = localStorage.getItem("grammar_show_urdu");
    if (savedUrdu !== null) {
      setShowUrdu(savedUrdu === "true");
    }

    // Load best scores
    if (typeof window !== "undefined") {
      setSavedBestScores({
        A1: parseInt(localStorage.getItem("grammar_best_focus_score_A1") || "0", 10),
        A2: parseInt(localStorage.getItem("grammar_best_focus_score_A2") || "0", 10),
        B1: parseInt(localStorage.getItem("grammar_best_focus_score_B1") || "0", 10),
        ALL: parseInt(localStorage.getItem("grammar_best_focus_score_ALL") || "0", 10)
      });
    }
  }, []);

  // Filter rules based on level
  const filteredRules = rules.filter(r => levelFilter === "ALL" || r.level === levelFilter);
  const activeRule = filteredRules[currentIndex] || null;
  const activeQuizQuestion = (activeRule && activeRule.quiz && activeRule.quiz.length > 0) ? activeRule.quiz[0] : null;

  // Handle study slide navigation
  const nextSlide = useCallback(() => {
    if (filteredRules.length === 0) return;
    setCurrentIndex((prev) => (prev + 1) % filteredRules.length);
    resetTopicQuizState();
  }, [filteredRules.length]);

  const prevSlide = useCallback(() => {
    if (filteredRules.length === 0) return;
    setCurrentIndex((prev) => (prev - 1 + filteredRules.length) % filteredRules.length);
    resetTopicQuizState();
  }, [filteredRules.length]);

  const resetTopicQuizState = () => {
    setShowTopicQuiz(false);
    setSelectedTopicChoice(null);
    setTopicQuizChecked(false);
  };

  // Keyboard Navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Ignore if inside input/textarea
      const ae = document.activeElement;
      if (ae && (ae.tagName === "INPUT" || ae.tagName === "TEXTAREA" || ae.tagName === "SELECT")) return;

      if (!quizModeActive) {
        if (e.key === "ArrowRight") {
          e.preventDefault();
          nextSlide();
        } else if (e.key === "ArrowLeft") {
          e.preventDefault();
          prevSlide();
        } else if (e.key.toLowerCase() === "q") {
          e.preventDefault();
          setShowTopicQuiz(prev => !prev);
        } else if (e.key.toLowerCase() === "u") {
          e.preventDefault();
          setShowUrdu(prev => {
            const nextVal = !prev;
            localStorage.setItem("grammar_show_urdu", String(nextVal));
            return nextVal;
          });
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [quizModeActive, nextSlide, prevSlide]);

  // Handle single-topic quiz submission
  const handleSelectTopicChoice = (choice: string) => {
    if (topicQuizChecked) return;
    setSelectedTopicChoice(choice);
  };

  const checkTopicQuizAnswer = () => {
    if (!selectedTopicChoice) return;
    setTopicQuizChecked(true);
  };

  // Initialize level-wide quiz
  const startLevelQuiz = (level: "A1" | "A2" | "B1" | "ALL") => {
    const targetRules = rules.filter(r => level === "ALL" || r.level === level);
    
    // Collect questions
    const collected: typeof quizQuestions = [];
    targetRules.forEach((rule) => {
      if (rule.quiz && rule.quiz.length > 0) {
        collected.push({
          ruleTitle: rule.title,
          ruleId: rule.id,
          question: rule.quiz[0]
        });
      }
    });

    if (collected.length === 0) {
      alert(`Keine Quizfragen für das Niveau ${level} gefunden.`);
      return;
    }

    // Shuffle questions
    const shuffled = [...collected].sort(() => 0.5 - Math.random());

    setQuizLevel(level);
    setQuizQuestions(shuffled);
    setCurrentQuizIndex(0);
    setSelectedQuizChoice(null);
    setQuizChecked(false);
    setQuizScore(0);
    setQuizFinished(false);
    setQuizModeActive(true);
  };

  const handleSelectQuizChoice = (choice: string) => {
    if (quizChecked) return;
    setSelectedQuizChoice(choice);
  };

  const checkQuizAnswer = () => {
    if (!selectedQuizChoice) return;
    
    const currentQ = quizQuestions[currentQuizIndex];
    const isCorrect = selectedQuizChoice === currentQ.question.correct;
    if (isCorrect) {
      setQuizScore(prev => prev + 1);
    }
    setQuizChecked(true);
  };

  const nextQuizQuestion = () => {
    if (currentQuizIndex + 1 < quizQuestions.length) {
      setCurrentQuizIndex(prev => prev + 1);
      setSelectedQuizChoice(null);
      setQuizChecked(false);
    } else {
      // Finished
      setQuizFinished(true);
      
      // Save best score to localStorage
      if (typeof window !== "undefined") {
        const savedScore = parseInt(localStorage.getItem(`grammar_best_focus_score_${quizLevel}`) || "0", 10);
        if (quizScore > savedScore) {
          localStorage.setItem(`grammar_best_focus_score_${quizLevel}`, quizScore.toString());
          setSavedBestScores(prev => ({
            ...prev,
            [quizLevel]: quizScore
          }));
        }
      }
    }
  };

  // Text synthesis read aloud
  const speakSentence = (text: string) => {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const clean = text.replace(/🔹\s*|&quot;|\"/g, "");
      const u = new SpeechSynthesisUtterance(clean);
      u.lang = "de-DE";
      u.rate = 0.85;
      window.speechSynthesis.speak(u);
    }
  };

  // Helper level badge style
  const getLevelStyle = (lvl: string) => {
    return lvl === "A1" ? styles.levelA1 : lvl === "A2" ? styles.levelA2 : styles.levelB1;
  };

  return (
    <div className={styles.container}>
      <Header />

      <main className={styles.main}>
        {quizModeActive ? (
          /* LEVEL QUIZ INTERACTIVE INTERFACE */
          <div className={`${styles.quizWrapper} glassmorphism`}>
            {/* Exit quiz button */}
            <button 
              className={styles.closeFocusBtn} 
              onClick={() => setQuizModeActive(false)}
              title="Quiz verlassen"
            >
              <X size={20} />
            </button>

            {!quizFinished ? (
              <div className={styles.quizProgressBox}>
                <div className={styles.quizHeaderRow}>
                  <div className={styles.quizMeta}>
                    <span className={styles.quizExamBadge}>🏆 {quizLevel}-Niveauprüfung</span>
                    <span className={styles.quizCounter}>Frage {currentQuizIndex + 1} von {quizQuestions.length}</span>
                  </div>
                  <div className={styles.quizLiveScore}>
                    Score: <strong>{quizScore}</strong>
                  </div>
                </div>

                {/* Progress bar */}
                <div className={styles.progressBarBg}>
                  <div 
                    className={styles.progressBarFill} 
                    style={{ width: `${((currentQuizIndex) / quizQuestions.length) * 100}%` }}
                  />
                </div>

                {/* Question Details */}
                <div className={styles.quizCard}>
                  <span className={styles.quizTopicContext}>Aus Thema: {quizQuestions[currentQuizIndex]?.ruleTitle}</span>
                  
                  <div className={styles.quizSentenceRow}>
                    <p className={styles.quizSentence}>
                      {quizQuestions[currentQuizIndex]?.question.sentence.split("___")[0]}
                      <span className={`${styles.blankField} ${quizChecked ? (selectedQuizChoice === quizQuestions[currentQuizIndex]?.question.correct ? styles.blankCorrect : styles.blankWrong) : (selectedQuizChoice ? styles.blankFilled : "")}`}>
                        {selectedQuizChoice || " ? "}
                      </span>
                      {quizQuestions[currentQuizIndex]?.question.sentence.split("___")[1]}
                    </p>
                  </div>

                  {/* Options List */}
                  <div className={styles.quizOptionsGrid}>
                    {quizQuestions[currentQuizIndex]?.question.choices.map((choice) => {
                      const isSelected = selectedQuizChoice === choice;
                      const isChecked = quizChecked;
                      const isCorrect = choice === quizQuestions[currentQuizIndex]?.question.correct;
                      
                      let choiceClass = styles.quizOptionBtn;
                      if (isSelected) choiceClass += ` ${styles.quizOptionSelected}`;
                      if (isChecked) {
                        if (isCorrect) choiceClass += ` ${styles.quizOptionCorrect}`;
                        else if (isSelected) choiceClass += ` ${styles.quizOptionWrong}`;
                        else choiceClass += ` ${styles.quizOptionDisabled}`;
                      }

                      return (
                        <button
                          key={choice}
                          className={choiceClass}
                          onClick={() => handleSelectQuizChoice(choice)}
                          disabled={isChecked}
                        >
                          {choice}
                        </button>
                      );
                    })}
                  </div>

                  {/* Checked Feedback block */}
                  {quizChecked && (
                    <div className={styles.quizExplanationBox}>
                      <div 
                        className={styles.quizStatusText} 
                        style={{ color: selectedQuizChoice === quizQuestions[currentQuizIndex]?.question.correct ? "var(--success)" : "var(--accent-red)" }}
                      >
                        {selectedQuizChoice === quizQuestions[currentQuizIndex]?.question.correct ? "✅ Richtig!" : `❌ Falsch! (Korrekte Antwort: ${quizQuestions[currentQuizIndex]?.question.correct})`}
                      </div>
                      <p className={styles.quizExplainContent}>
                        {quizQuestions[currentQuizIndex]?.question.explanation}
                      </p>
                    </div>
                  )}

                  {/* Action Row */}
                  <div className={styles.quizActionRow}>
                    {!quizChecked ? (
                      <button 
                        className={styles.checkAnswerBtn} 
                        onClick={checkQuizAnswer}
                        disabled={!selectedQuizChoice}
                      >
                        Antwort prüfen 📝
                      </button>
                    ) : (
                      <button 
                        className={styles.nextQuestionBtn} 
                        onClick={nextQuizQuestion}
                      >
                        {currentQuizIndex + 1 === quizQuestions.length ? "Prüfung beenden 🏁" : "Nächste Frage ➔"}
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ) : (
              /* QUIZ FINISHED RESULTS SCREEN */
              <div className={styles.resultsContainer}>
                <div className={styles.resultsBadgeIcon}>
                  <Award size={64} className={styles.resultsAwardIcon} />
                </div>
                <h2>Prüfung abgeschlossen!</h2>
                <p className={styles.resultsPercent}>
                  {Math.round((quizScore / quizQuestions.length) * 100)}% Richtig
                </p>
                <div className={styles.resultsStatsCard}>
                  <div className={styles.statCell}>
                    <span>Fragen Gesamt</span>
                    <strong>{quizQuestions.length}</strong>
                  </div>
                  <div className={styles.statCell}>
                    <span>Richtige Antworten</span>
                    <strong>{quizScore}</strong>
                  </div>
                  <div className={styles.statCell}>
                    <span>Bestwert</span>
                    <strong>{savedBestScores[quizLevel] || 0} / {quizQuestions.length}</strong>
                  </div>
                </div>

                <div className={styles.resultsDescription}>
                  {quizScore / quizQuestions.length >= 0.8 ? (
                    <p style={{ color: "var(--success)" }}>🏆 Ausgezeichnet! Du hast exzellente Grammatikkenntnisse auf dem {quizLevel}-Niveau.</p>
                  ) : quizScore / quizQuestions.length >= 0.5 ? (
                    <p style={{ color: "var(--accent-gold)" }}>👍 Gut bestanden! Lerne die fehlerhaften Lektionen noch einmal im Fokusmodus.</p>
                  ) : (
                    <p style={{ color: "var(--accent-red)" }}>📚 Da ist noch Luft nach oben. Nutze den Fokusmodus, um die Themen zu wiederholen.</p>
                  )}
                </div>

                <div className={styles.resultsActions}>
                  <button className={styles.resetExamBtn} onClick={() => startLevelQuiz(quizLevel)}>
                    Erneut prüfen 🔄
                  </button>
                  <button className={styles.exitExamBtn} onClick={() => setQuizModeActive(false)}>
                    Zurück zum Lernen 📖
                  </button>
                </div>
              </div>
            )}
          </div>
        ) : (
          /* DISTRACTION-FREE STUDY SLIDER */
          <div className={styles.focusWorkspace}>
            
            {/* Sidebar menu / Quiz Selector */}
            <aside className={styles.focusSidebar}>
              <div className={styles.sidebarPanelHeader}>
                <Layers size={18} />
                <h3>Syllabus-Wahl</h3>
              </div>

              {/* Study filters */}
              <div className={styles.levelFilterSection}>
                <span className={styles.sectionLabel}>Lern-Niveau filtern:</span>
                <div className={styles.levelRadioGroup}>
                  {(["ALL", "A1", "A2", "B1"] as const).map((lvl) => (
                    <button
                      key={lvl}
                      className={`${styles.levelRadioBtn} ${levelFilter === lvl ? styles.levelRadioActive : ""}`}
                      onClick={() => {
                        setLevelFilter(lvl);
                        setCurrentIndex(0);
                        resetTopicQuizState();
                      }}
                    >
                      {lvl === "ALL" ? "Alle" : lvl}
                    </button>
                  ))}
                </div>
              </div>

              {/* Comprehensive Quiz buttons */}
              <div className={styles.examQuizzesSection}>
                <span className={styles.sectionLabel}>🏆 Comprehensive Level Quizzes:</span>
                <div className={styles.quizList}>
                  {(["A1", "A2", "B1", "ALL"] as const).map((lvl) => {
                    const best = savedBestScores[lvl] || 0;
                    return (
                      <button
                        key={lvl}
                        className={styles.sidebarQuizButton}
                        onClick={() => startLevelQuiz(lvl)}
                      >
                        <div className={styles.sidebarQuizInfo}>
                          <span className={styles.sidebarQuizName}>{lvl === "ALL" ? "Mix-Quiz" : `${lvl} Grammatik-Quiz`}</span>
                          <span className={styles.sidebarQuizScore}>Best: {best}</span>
                        </div>
                        <Award size={14} className={styles.sidebarQuizIcon} />
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className={styles.shortcutsTipBox}>
                <h4>💡 Keyboard Shortcuts</h4>
                <ul>
                  <li><kbd>➔</kbd> Nächste Folie</li>
                  <li><kbd>Selection ➔</kbd> Vorherige Folie</li>
                  <li><kbd>Q</kbd> Thema testen</li>
                  <li><kbd>U</kbd> Urdu toggeln</li>
                  <li><kbd>ESC</kbd> Beenden</li>
                </ul>
              </div>

              <Link href="/grammatik" style={{ marginTop: "auto" }}>
                <button className={styles.exitFocusBtn}>
                  <ArrowLeft size={16} /> Beenden
                </button>
              </Link>
            </aside>

            {/* Study Slide Card Area */}
            <section className={styles.slideCardContainer}>
              {activeRule ? (
                <div className={styles.slideCard}>
                  
                  {/* Exit fullscreen button */}
                  <Link href="/grammatik">
                    <button className={styles.exitCornerBtn} title="Fokusmodus schließen">
                      <X size={18} />
                    </button>
                  </Link>

                  {/* Header info */}
                  <div className={styles.slideCardHeader}>
                    <div className={styles.slideCardMeta}>
                      <span className={`${styles.slideLevelBadge} ${getLevelStyle(activeRule.level)}`}>
                        {activeRule.level} Level
                      </span>
                      <span className={styles.slideCategoryBadge}>{activeRule.category}</span>
                    </div>
                    <div className={styles.slidePaging}>
                      Folie {currentIndex + 1} von {filteredRules.length}
                    </div>
                  </div>

                  <h2 className={styles.slideTitle}>{activeRule.title}</h2>

                  {/* Separator formula */}
                  <div className={styles.slideFormula}>
                    <strong>Struktur-Formel:</strong> <code>{activeRule.formula}</code>
                  </div>

                  {/* Split columns descriptions */}
                  <div className={`${styles.slideInfoColumns} ${!showUrdu ? styles.slideInfoSingle : ""}`}>
                    <div className={styles.slideColDe}>
                      <h3 className={styles.slideSubLabel}>Deutscher Grammatik-Tipp (Englisch)</h3>
                      <div 
                        className={styles.slideExplanation}
                        dangerouslySetInnerHTML={{ __html: activeRule.explanation }}
                      />
                    </div>

                    {showUrdu && (
                      <div className={styles.slideColUr}>
                        <h3 className={styles.slideSubLabel} style={{ textAlign: "right" }}>🇵🇰 اردو میں رہنمائی (Urdu Guide)</h3>
                        <div 
                          className={styles.slideExplanationUr}
                          dangerouslySetInnerHTML={{ __html: activeRule.urduExplanation }}
                        />
                      </div>
                    )}
                  </div>

                  {/* Examples practice slider */}
                  <div className={styles.slideExamplesSection}>
                    <h3 className={styles.slideSubLabel}>📝 Beispielsätze (Click speaker to hear pronunciation):</h3>
                    <div className={styles.slideExamplesList}>
                      {activeRule.examples.map((ex, idx) => (
                        <div key={idx} className={styles.slideExampleRow}>
                          <div className={styles.germanExampleCol}>
                            <button className={styles.soundBtn} onClick={() => speakSentence(ex.german)}>
                              <Volume2 size={14} />
                            </button>
                            <span className={styles.germanExampleText}>🔹 &quot;{ex.german}&quot;</span>
                          </div>
                          <span className={styles.englishExampleText}>{ex.english}</span>
                          {showUrdu && <span className={styles.urduExampleText}>{ex.urdu}</span>}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Footer buttons / Active topic practice quiz toggle */}
                  <div className={styles.slideFooterActions}>
                    <button className={styles.prevSlideBtn} onClick={prevSlide}>
                      Vorheriges Thema
                    </button>

                    <button 
                      className={`${styles.testTopicBtn} ${showTopicQuiz ? styles.testTopicActive : ""}`} 
                      onClick={() => setShowTopicQuiz(prev => !prev)}
                    >
                      <HelpCircle size={16} /> {showTopicQuiz ? "Lektion ansehen 📖" : "Thema testen 🎯"}
                    </button>

                    <button className={styles.nextSlideBtn} onClick={nextSlide}>
                      Nächstes Thema
                    </button>
                  </div>

                  {/* Toggled Practice Mini-Quiz Box */}
                  {showTopicQuiz && activeQuizQuestion && (
                    <div className={styles.topicPracticeOverlay}>
                      <div className={styles.topicPracticeHeader}>
                        <h3>Lektions-Kurztest: {activeRule.title}</h3>
                        <button className={styles.closeTopicQuiz} onClick={() => setShowTopicQuiz(false)}>
                          <X size={16} />
                        </button>
                      </div>

                      <div className={styles.topicQuizQuestion}>
                        <p className={styles.topicQuizSentence}>
                          {activeQuizQuestion.sentence.split("___")[0]}
                          <span className={`${styles.blankField} ${topicQuizChecked ? (selectedTopicChoice === activeQuizQuestion.correct ? styles.blankCorrect : styles.blankWrong) : (selectedTopicChoice ? styles.blankFilled : "")}`}>
                            {selectedTopicChoice || " ? "}
                          </span>
                          {activeQuizQuestion.sentence.split("___")[1]}
                        </p>
                      </div>

                      <div className={styles.topicQuizChoicesGrid}>
                        {activeQuizQuestion.choices.map((choice) => {
                          const isSelected = selectedTopicChoice === choice;
                          const isChecked = topicQuizChecked;
                          const isCorrect = choice === activeQuizQuestion.correct;

                          let choiceClass = styles.topicQuizChoiceBtn;
                          if (isSelected) choiceClass += ` ${styles.topicQuizChoiceSelected}`;
                          if (isChecked) {
                            if (isCorrect) choiceClass += ` ${styles.topicQuizChoiceCorrect}`;
                            else if (isSelected) choiceClass += ` ${styles.topicQuizChoiceWrong}`;
                            else choiceClass += ` ${styles.topicQuizChoiceDisabled}`;
                          }

                          return (
                            <button
                              key={choice}
                              className={choiceClass}
                              onClick={() => handleSelectTopicChoice(choice)}
                              disabled={isChecked}
                            >
                              {choice}
                            </button>
                          );
                        })}
                      </div>

                      {topicQuizChecked && (
                        <div className={styles.topicQuizExplanationBox}>
                          <div 
                            className={styles.topicQuizStatusText}
                            style={{ color: selectedTopicChoice === activeQuizQuestion.correct ? "var(--success)" : "var(--accent-red)" }}
                          >
                            {selectedTopicChoice === activeQuizQuestion.correct ? "✅ Richtig!" : `❌ Falsch! (Richtige Antwort: ${activeQuizQuestion.correct})`}
                          </div>
                          <p className={styles.topicQuizExplanationText}>
                            {activeQuizQuestion.explanation}
                          </p>
                        </div>
                      )}

                      <div className={styles.topicQuizActionRow}>
                        {!topicQuizChecked ? (
                          <button
                            className={styles.submitTopicAnswerBtn}
                            onClick={checkTopicQuizAnswer}
                            disabled={!selectedTopicChoice}
                          >
                            Antwort überprüfen
                          </button>
                        ) : (
                          <button
                            className={styles.closeTopicQuizSuccess}
                            onClick={nextSlide}
                          >
                            Nächste Lektion lernen ➔
                          </button>
                        )}
                      </div>
                    </div>
                  )}

                </div>
              ) : (
                <div className={styles.emptySlides}>
                  <p>Keine Grammatikregeln für diese Auswahl gefunden.</p>
                </div>
              )}
            </section>

          </div>
        )}
      </main>
    </div>
  );
}
