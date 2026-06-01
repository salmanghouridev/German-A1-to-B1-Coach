"use client";

import { useState, useEffect, useMemo, useCallback } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import { getFullVocabList } from "@/lib/vocabDatabaseLarge";
import styles from "./page.module.css";
import {
  Flame,
  Award,
  BookOpen,
  CheckCircle2,
  Volume2,
  Eye,
  Check,
  TrendingUp,
  Sparkles,
  Trophy,
  ArrowRight,
  BookMarked,
  HelpCircle,
  RefreshCw,
  Compass
} from "lucide-react";

const TOPICS = [
  { id: "Wohnen", name: "Wohnen", icon: "🏡", germanName: "Unterkunft & Suche", desc: "Housing & Renting" },
  { id: "Arbeit", name: "Arbeit", icon: "💼", germanName: "Beruf & Karriere", desc: "Job & Career" },
  { id: "Gesundheit", name: "Gesundheit", icon: "🍎", germanName: "Fitness & Medizin", desc: "Health & Care" },
  { id: "Reisen", name: "Reisen", icon: "✈️", germanName: "Urlaub & Verkehr", desc: "Travel & Transport" },
  { id: "Familie", name: "Familie", icon: "👨‍👩‍👧‍👦", germanName: "Beziehungen & Alltag", desc: "Family Life" },
  { id: "Freizeit", name: "Freizeit", icon: "🎨", germanName: "Hobbys & Sport", desc: "Leisure & Free time" },
  { id: "Einkaufen", name: "Einkaufen", icon: "🛍️", germanName: "Konsum & Geschäft", desc: "Shopping" },
  { id: "Umwelt", name: "Umwelt", icon: "🌱", germanName: "Natur & Klima", desc: "Environment" },
  { id: "Schule-Bildung", name: "Schule/Bildung", icon: "🎓", germanName: "Lernen & Studium", desc: "Education & Schools" },
  { id: "Alltagsprobleme", name: "Alltagsprobleme", icon: "⚠️", germanName: "Konflikte & Hilfe", desc: "Daily Problems" },
];

interface VocabWordParsed {
  id: string;
  word: string;
  english: string;
  urdu: string;
  topic: string;
  type: string;
  sentenceDe: string;
  sentenceEn: string;
}

export default function Home() {
  const [selectedTopic, setSelectedTopic] = useState("Wohnen");
  const [allVocab, setAllVocab] = useState<VocabWordParsed[]>([]);
  
  // Dynamic Stats
  const [stats, setStats] = useState({
    totalVocab: 0,
    learnedVocab: 0,
    progressPercent: 0,
    totalXP: 0,
    rankLevel: "B1 Novize 🛡️",
    levelPercent: 0,
    streak: 0,
    grammarBest: 0,
    favoritesCount: 0,
    xpGoalPercent: 0,
  });
  
  const [topicProgress, setTopicProgress] = useState<Record<string, { learned: number; total: number; percent: number }>>({});
  
  // Interactive mini self-test state
  const [quizWord, setQuizWord] = useState<VocabWordParsed | null>(null);
  const [quizRevealed, setQuizRevealed] = useState(false);
  const [sessionCompletedCount, setSessionCompletedCount] = useState(0);

  // Sync selected topic with localStorage
  useEffect(() => {
    const saved = localStorage.getItem("selectedTopic");
    if (saved && TOPICS.some((t) => t.id === saved)) {
      setSelectedTopic(saved);
    }
  }, []);

  const handleTopicSelect = (id: string) => {
    setSelectedTopic(id);
    localStorage.setItem("selectedTopic", id);
  };

  const getTopicDisplayName = () => {
    return TOPICS.find((t) => t.id === selectedTopic)?.name || "Wohnen";
  };

  // Streak & study logger
  const recordStudyActivity = useCallback(() => {
    if (typeof window === "undefined") return;
    const todayStr = new Date().toDateString();
    const lastStudy = localStorage.getItem("last_study_date");
    let streak = parseInt(localStorage.getItem("study_streak_count") || "0", 10);
    
    if (lastStudy !== todayStr) {
      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);
      if (lastStudy === yesterday.toDateString()) {
        streak += 1;
      } else {
        streak = 1;
      }
      localStorage.setItem("study_streak_count", streak.toString());
      localStorage.setItem("last_study_date", todayStr);
    }
  }, []);

  // Main stats loader
  const loadDynamicStats = useCallback((vocabList: VocabWordParsed[] = allVocab) => {
    if (typeof window === "undefined" || vocabList.length === 0) return;
    
    const savedLearned = localStorage.getItem("vocab_learned") ? JSON.parse(localStorage.getItem("vocab_learned") || "{}") : {};
    const savedFavs = localStorage.getItem("vocab_favorites") ? JSON.parse(localStorage.getItem("vocab_favorites") || "{}") : {};
    const grammarBestScore = localStorage.getItem("grammar_quiz_best_score") ? parseInt(localStorage.getItem("grammar_quiz_best_score") || "0", 10) : 0;
    
    // Count learned and favorites
    let learnedCount = 0;
    let favsCount = 0;
    
    // Topic aggregation counts
    const topicTotals: Record<string, number> = {};
    const topicLearned: Record<string, number> = {};
    
    TOPICS.forEach((t) => {
      topicTotals[t.id] = 0;
      topicLearned[t.id] = 0;
    });
    
    vocabList.forEach((item) => {
      const isLearned = !!savedLearned[item.id];
      const isFav = !!savedFavs[item.id];
      
      if (isLearned) learnedCount++;
      if (isFav) favsCount++;
      
      if (topicTotals[item.topic] !== undefined) {
        topicTotals[item.topic]++;
        if (isLearned) {
          topicLearned[item.topic]++;
        }
      }
    });
    
    // Set topic progress dict
    const progressDict: Record<string, { learned: number; total: number; percent: number }> = {};
    TOPICS.forEach((t) => {
      const total = topicTotals[t.id] || 0;
      const learned = topicLearned[t.id] || 0;
      const percent = total > 0 ? Math.round((learned / total) * 100) : 0;
      progressDict[t.id] = { learned, total, percent };
    });
    setTopicProgress(progressDict);
    
    // XP Calculation
    const xpFromVocab = learnedCount * 10;
    const xpFromFavs = favsCount * 20;
    const xpFromGrammar = grammarBestScore * 50;
    const totalXP = xpFromVocab + xpFromFavs + xpFromGrammar;
    
    // Streak tracking
    const todayStr = new Date().toDateString();
    const lastStudy = localStorage.getItem("last_study_date");
    let streakCount = parseInt(localStorage.getItem("study_streak_count") || "0", 10);
    
    if (lastStudy) {
      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);
      const yesterdayStr = yesterday.toDateString();
      
      if (lastStudy !== todayStr && lastStudy !== yesterdayStr) {
        streakCount = 0;
        localStorage.setItem("study_streak_count", "0");
      }
    }
    
    // Levels engine
    let rankLevel = "B1 Novize 🛡️";
    let levelPercent = 0;
    let nextLevelCap = 200;
    let levelFloor = 0;
    
    if (totalXP <= 200) {
      rankLevel = "B1 Novize 🛡️";
      levelFloor = 0;
      nextLevelCap = 200;
      levelPercent = Math.round((totalXP / 200) * 100);
    } else if (totalXP <= 700) {
      rankLevel = "B1 Lerner 📚";
      levelFloor = 200;
      nextLevelCap = 700;
      levelPercent = Math.round(((totalXP - 200) / 500) * 100);
    } else if (totalXP <= 1500) {
      rankLevel = "B1 Kenner ⚡";
      levelFloor = 700;
      nextLevelCap = 1500;
      levelPercent = Math.round(((totalXP - 700) / 800) * 100);
    } else {
      rankLevel = "B1 Meister 🏆";
      levelFloor = 1500;
      nextLevelCap = 4000;
      levelPercent = Math.min(100, Math.round(((totalXP - 1500) / 2500) * 100));
    }
    
    setStats({
      totalVocab: vocabList.length,
      learnedVocab: learnedCount,
      progressPercent: vocabList.length > 0 ? Math.round((learnedCount / vocabList.length) * 100) : 0,
      totalXP,
      rankLevel,
      levelPercent,
      streak: streakCount,
      grammarBest: grammarBestScore,
      favoritesCount: favsCount,
      xpGoalPercent: Math.min(100, Math.round((totalXP / 2000) * 100)),
    });
  }, [allVocab]);

  // Load vocabulary from DB on client mount
  useEffect(() => {
    const rawList = getFullVocabList();
    const parsedList: VocabWordParsed[] = rawList.map((item, index) => {
      const word = item.word;
      let german = word;
      if (word.startsWith("der ")) { german = word.substring(4); }
      else if (word.startsWith("die ")) { german = word.substring(4); }
      else if (word.startsWith("das ")) { german = word.substring(4); }
      const commaIdx = german.indexOf(",");
      if (commaIdx !== -1) { german = german.substring(0, commaIdx).trim(); }
      
      let topic = "Alltagsprobleme";
      const gl = german.toLowerCase();
      if (gl.match(/(wohnung|zimmer|miete|haus|balkon|kaution|umzug|vermieter|küche)/)) topic = "Wohnen";
      else if (gl.match(/(arbeit|beruf|stelle|kollege|bewerbung|büro|gehalt)/)) topic = "Arbeit";
      else if (gl.match(/(arzt|krank|apotheke|medizin|gesund|fieber|erkältung)/)) topic = "Gesundheit";
      else if (gl.match(/(reise|urlaub|zug|bahnhof|abfahrt|ankunft|paket|flughafen)/)) topic = "Reisen";
      else if (gl.match(/(familie|hochzeit|kind|eltern|partner|freund)/)) topic = "Familie";
      else if (gl.match(/(hobby|spielen|sport|freizeit|kino|musik)/)) topic = "Freizeit";
      else if (gl.match(/(einkaufen|kaufen|teuer|billig|bezahlen|geschäft)/)) topic = "Einkaufen";
      else if (gl.match(/(umwelt|klima|natur|baum|wald|pflanze)/)) topic = "Umwelt";
      else if (gl.match(/(schule|lernen|ausbildung|studium|lehrer)/)) topic = "Schule-Bildung";
      
      let sentenceDe = item.sentence;
      let sentenceEn = "";
      const parenStart = item.sentence.indexOf("(");
      const parenEnd = item.sentence.indexOf(")");
      if (parenStart !== -1 && parenEnd !== -1 && parenEnd > parenStart) {
        sentenceDe = item.sentence.substring(0, parenStart).trim();
        sentenceEn = item.sentence.substring(parenStart + 1, parenEnd).trim();
      }
      
      const id = `vocab-${index}-${german.toLowerCase().replace(/[^a-z0-9]/g, "-")}`;
      return {
        id,
        word: german,
        english: item.english,
        urdu: item.urdu,
        topic,
        type: item.type,
        sentenceDe,
        sentenceEn
      };
    });
    
    setAllVocab(parsedList);
    loadDynamicStats(parsedList);
  }, []);

  // Filter vocabulary by selected topic for the self-test mini-quiz
  const topicWords = useMemo(() => {
    return allVocab.filter((w) => w.topic === selectedTopic);
  }, [allVocab, selectedTopic]);

  // Load random word for self-test widget
  const loadRandomWord = useCallback((wordsList = topicWords) => {
    if (wordsList.length > 0) {
      const randomIndex = Math.floor(Math.random() * wordsList.length);
      setQuizWord(wordsList[randomIndex]);
      setQuizRevealed(false);
    } else {
      setQuizWord(null);
    }
  }, []);

  // Reload quiz word when topic or word list shifts
  useEffect(() => {
    if (topicWords.length > 0) {
      loadRandomWord(topicWords);
    }
  }, [selectedTopic, topicWords, loadRandomWord]);

  // Pronounce card
  const speakWord = (wordText: string) => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(wordText);
      utterance.lang = "de-DE";
      utterance.rate = 0.82;
      window.speechSynthesis.speak(utterance);
    }
  };

  // Self-test learned action handler
  const handleMarkLearnedInQuiz = () => {
    if (!quizWord) return;
    
    const savedLearned = localStorage.getItem("vocab_learned") ? JSON.parse(localStorage.getItem("vocab_learned") || "{}") : {};
    savedLearned[quizWord.id] = true;
    localStorage.setItem("vocab_learned", JSON.stringify(savedLearned));
    
    recordStudyActivity();
    setSessionCompletedCount((prev) => prev + 1);
    
    // Instantly update local stats calculations
    loadDynamicStats();
    
    // Load next card
    loadRandomWord();
  };

  // Level badge theme resolver
  const getProgressColorClass = (percentage: number) => {
    if (percentage >= 80) return styles.progressHigh;
    if (percentage >= 40) return styles.progressMid;
    return styles.progressLow;
  };

  return (
    <div className={styles.container}>
      <Header />

      <main className={styles.main}>
        {/* REDESIGNED HERO SECTION (Ultra Premium Glass) */}
        <section className={styles.hero}>
          <div className={styles.heroOverlay}></div>
          <div className={styles.heroGrid}>
            <div className={styles.heroText}>
              <span className={styles.heroBadge}>
                <Sparkles size={13} className={styles.sparkleIcon} /> Premium B1 Sprachcoach
              </span>
              <h1 className={styles.heroTitle}>
                Dein interaktiver <span className="gradient-text-germany">B1 Deutschlehrer</span>
              </h1>
              <p className={styles.heroDesc}>
                Meistere Vokabeln, Grammatikregeln und typische Prüfungsaufgaben für das 
                <strong> TELC Deutsch B1 Zertifikat</strong> mit zweisprachigen Urdu-Erklärungen, Karteikarten und intelligenten Selbsttests.
              </p>
              
              {/* Gamified Level Progress Bar */}
              <div className={styles.levelProgressContainer}>
                <div className={styles.levelHeader}>
                  <span className={styles.levelBadgeText}>{stats.rankLevel}</span>
                  <span className={styles.levelXpText}>{stats.totalXP} Gesamt-XP</span>
                </div>
                <div className={styles.progressBarWrapper}>
                  <div 
                    className={styles.progressBarFill} 
                    style={{ width: `${stats.levelPercent}%` }}
                  ></div>
                </div>
                <div className={styles.levelFooter}>
                  <span>Level-Fortschritt</span>
                  <span>{stats.levelPercent}%</span>
                </div>
              </div>
            </div>

            {/* DYNAMIC METRIC CARDS GRID (Sleek Glass Cards) */}
            <div className={styles.metricGrid}>
              {/* Streak metric */}
              <div className={`${styles.metricCard} glassmorphism`}>
                <div className={styles.metricHeader}>
                  <span className={styles.metricLabel}>Lern-Streak</span>
                  <Flame size={20} className={stats.streak > 0 ? styles.streakActiveIcon : styles.streakInactiveIcon} />
                </div>
                <span className={styles.metricValue}>
                  {stats.streak} {stats.streak === 1 ? "Tag" : "Tage"}
                </span>
                <span className={styles.metricSub}>
                  {stats.streak > 0 ? "🔥 Streak aktiv! Dran bleiben!" : "Heute üben für Streak!"}
                </span>
              </div>

              {/* General vocab progress metric */}
              <div className={`${styles.metricCard} glassmorphism`}>
                <div className={styles.metricHeader}>
                  <span className={styles.metricLabel}>Lernfortschritt</span>
                  <TrendingUp size={20} style={{ color: "var(--success)" }} />
                </div>
                <span className={styles.metricValue}>{stats.progressPercent}%</span>
                <span className={styles.metricSub}>
                  {stats.learnedVocab} von {stats.totalVocab} Wörtern
                </span>
              </div>

              {/* Grammar quiz performance metric */}
              <div className={`${styles.metricCard} glassmorphism`}>
                <div className={styles.metricHeader}>
                  <span className={styles.metricLabel}>Grammatik-Bestwert</span>
                  <Award size={20} style={{ color: "#f59e0b" }} />
                </div>
                <span className={styles.metricValue}>
                  {stats.grammarBest > 0 ? `${stats.grammarBest} / 10` : "0 / 10"}
                </span>
                <span className={styles.metricSub}>
                  {stats.grammarBest > 0 ? "Sprachbausteine absolviert" : "Quiz noch nicht gelöst"}
                </span>
              </div>

              {/* Favorites metric */}
              <div className={`${styles.metricCard} glassmorphism`}>
                <div className={styles.metricHeader}>
                  <span className={styles.metricLabel}>Markierte Wörter</span>
                  <Trophy size={20} style={{ color: "#d97706" }} />
                </div>
                <span className={styles.metricValue}>{stats.favoritesCount} ★</span>
                <span className={styles.metricSub}>Schwere Wörter gespeichert</span>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 1: LERNTHEMA AUSWÄHLEN (Gamified Topic Selector with Live Progress) */}
        <section className={styles.topicSection}>
          <h2 className={styles.sectionTitle}>
            <Compass size={20} className={styles.sectionIcon} /> 1. Lernthema wählen <span>(Live Themen-Rotation)</span>
          </h2>
          <div className={styles.topicGrid}>
            {TOPICS.map((topic) => {
              const isSelected = selectedTopic === topic.id;
              const prog = topicProgress[topic.id] || { learned: 0, total: 0, percent: 0 };
              
              return (
                <div
                  key={topic.id}
                  className={`${styles.topicCard} ${isSelected ? styles.activeTopicCard : ""}`}
                  onClick={() => handleTopicSelect(topic.id)}
                >
                  {/* Glowing Accent Indicator */}
                  <span className={styles.topicIcon}>{topic.icon}</span>
                  <div className={styles.topicInfo}>
                    <span className={styles.topicName}>{topic.name}</span>
                    <span className={topic.desc.length > 20 ? styles.topicSubnameTruncated : styles.topicSubname}>
                      {topic.desc}
                    </span>
                  </div>
                  
                  {/* Live Topic Progress Badge */}
                  <div className={styles.topicBadgeCol}>
                    <span className={`${styles.topicProgPercent} ${getProgressColorClass(prog.percent)}`}>
                      {prog.percent}%
                    </span>
                    <span className={styles.topicProgRatio}>
                      {prog.learned}/{prog.total}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* TWO-COLUMN GRID: MODULES CARDS & LIVE COACH QUIZ WIDGET */}
        <div className={styles.dashboardSplitGrid}>
          {/* COLUMN 1: PRIMARY LEARNING MODULES */}
          <section className={styles.modulesSection}>
            <h2 className={styles.sectionTitle}>
              <BookOpen size={20} className={styles.sectionIcon} /> 2. Lernbereich wählen <span>({getTopicDisplayName()})</span>
            </h2>
            
            <div className={styles.modulesStack}>
              {/* VOCAB CENTER CARD */}
              <div className={`${styles.moduleCard} glassmorphism`}>
                <div className={styles.moduleHeaderRow}>
                  <span className={styles.moduleBadgeVocab}>Vokabel-Trainer</span>
                  <span className={styles.moduleMeta}>📚 A-Z B1 Wortschatz</span>
                </div>
                <h3 className={styles.moduleTitle}>Vokabel-Center</h3>
                <p className={styles.moduleDesc}>
                  Lerne B1-Wörter für das Thema <strong>{getTopicDisplayName()}</strong> mit interaktiven Listen, Column-Blurs und dem hocheffizienten Tastatur-gestützten Fokusmodus.
                </p>
                <div className={styles.moduleFooter}>
                  <span className={styles.moduleTime}>⏳ ~10 Min. tägl.</span>
                  <Link href={`/vocab?topic=${selectedTopic}`} className={styles.linkNoUnderline}>
                    <button className={styles.moduleBtnVocab}>Öffnen →</button>
                  </Link>
                </div>
              </div>

              {/* GRAMMAR ACADEMY CARD */}
              <div className={`${styles.moduleCard} glassmorphism`}>
                <div className={styles.moduleHeaderRow}>
                  <span className={styles.moduleBadgeGrammar}>Regeln & Quiz</span>
                  <span className={styles.moduleMeta}>⚙️ A1 - B1 Struktur</span>
                </div>
                <h3 className={styles.moduleTitle}>Grammatik-Akademie</h3>
                <p className={styles.moduleDesc}>
                  Meistere deutsche Grammatikregeln von A1 bis B1 mit interaktiven Formeltabellen, vollständigen Urdu-Guides und originalgetreuen B1-Sprachbausteine Lückensätzen.
                </p>
                <div className={styles.moduleFooter}>
                  <span className={styles.moduleTime}>⏳ ~15 Min. tägl.</span>
                  <Link href="/grammatik" className={styles.linkNoUnderline}>
                    <button className={styles.moduleBtnGrammar}>Öffnen →</button>
                  </Link>
                </div>
              </div>
            </div>
          </section>

          {/* COLUMN 2: INTERACTIVE COACH SELF-TEST MINI-QUIZ (The Wow Factor) */}
          <section className={styles.quizWidgetSection}>
            <h2 className={styles.sectionTitle}>
              <Sparkles size={20} className={styles.sectionIcon} style={{ color: "var(--accent-gold)" }} /> B1 Express-Test <span>(Aktivität)</span>
            </h2>
            
            <div className={`${styles.quizWidgetCard} glassmorphism`}>
              <div className={styles.quizWidgetHeader}>
                <div className={styles.quizWidgetHeaderLeft}>
                  <span className={styles.quizActiveLabel}>Das aktuelle Thema: {getTopicDisplayName()}</span>
                </div>
                <span className={styles.quizSessionCounter}>🎯 Gelöst: {sessionCompletedCount}</span>
              </div>

              {quizWord ? (
                <div className={styles.quizWidgetContent}>
                  {/* German Word Display Area */}
                  <div className={styles.quizGermanBox}>
                    <span className={styles.quizWordType}>{quizWord.type}</span>
                    <h3 className={styles.quizGermanWord}>{quizWord.word}</h3>
                    
                    <button 
                      onClick={() => speakWord(quizWord.word)} 
                      className={styles.quizSpeakerBtn}
                      title="Aussprache anhören"
                    >
                      <Volume2 size={16} /> <span>Aussprache 🔊</span>
                    </button>
                  </div>

                  {/* Hidden / Frosted Blur Translation Details */}
                  <div className={styles.quizDetailsContainer}>
                    {!quizRevealed ? (
                      <div className={styles.frostedCover}>
                        <HelpCircle size={32} className={styles.helpIconAnim} />
                        <span className={styles.frostedText}>Übersetzung & Beispielsatz verborgen</span>
                        <button 
                          onClick={() => setQuizRevealed(true)} 
                          className={styles.revealBtn}
                        >
                          Lösung aufdecken 👁️
                        </button>
                      </div>
                    ) : (
                      <div className={styles.revealedDetails} style={{ animation: "fadeIn 0.3s ease-out" }}>
                        {/* Translations columns */}
                        <div className={styles.quizTranslationsRow}>
                          <div className={styles.quizTransCol}>
                            <span className={styles.transLabel}>English:</span>
                            <span className={styles.transVal}>{quizWord.english}</span>
                          </div>
                          <div className={styles.quizTransCol} style={{ textAlign: "right", direction: "rtl" }}>
                            <span className={styles.transLabel} style={{ textAlign: "right" }}>🇵🇰 اردو ترجمہ:</span>
                            <span className={styles.transValUrdu}>{quizWord.urdu}</span>
                          </div>
                        </div>

                        {/* Sentence Examples */}
                        <div className={styles.quizSentenceRow}>
                          <span className={styles.sentenceLabel}>📝 Beispielsatz (DE):</span>
                          <span className={styles.sentenceDe}>&quot;{quizWord.sentenceDe}&quot;</span>
                          
                          {quizWord.sentenceEn && (
                            <>
                              <span className={styles.sentenceLabel}>Translation (EN):</span>
                              <span className={styles.sentenceEn}>{quizWord.sentenceEn}</span>
                            </>
                          )}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Widget Actions Footer */}
                  <div className={styles.quizWidgetFooter}>
                    {quizRevealed ? (
                      <div className={styles.quizActionButtonsRow}>
                        <button 
                          onClick={handleMarkLearnedInQuiz} 
                          className={styles.quizActionKnownBtn}
                        >
                          <Check size={16} /> Gewusst! (+10 XP)
                        </button>
                        <button 
                          onClick={() => loadRandomWord()} 
                          className={styles.quizActionRetryBtn}
                        >
                          Nein, lernen ❌
                        </button>
                      </div>
                    ) : (
                      <button 
                        onClick={() => loadRandomWord()} 
                        className={styles.quizActionSkipBtn}
                      >
                        Nächstes Wort <RefreshCw size={12} className={styles.skipIconSpin} />
                      </button>
                    )}
                  </div>
                </div>
              ) : (
                <div className={styles.quizWidgetEmpty}>
                  <BookMarked size={40} style={{ color: "var(--text-muted)", marginBottom: 12 }} />
                  <p>Keine Vokabeln für das gewählte Thema geladen.</p>
                </div>
              )}
            </div>
          </section>
        </div>

        {/* TIPS SECTION */}
        <section className={styles.tipsSection}>
          <div className={`${styles.coachTipCard} glassmorphism`}>
            <h4 className={styles.coachTipTitle}>💡 B1 Grammatik-Tipp</h4>
            <p className={styles.coachTipText}>
              Nebensätze mit **weil** und **obwohl** schieben das konjugierte Verb immer ans absolute Satzende!
              <br />
              <span className={styles.coachTipUrdu}>
                Urdu Hint: Subordinate clauses push the action verb to the very end.
              </span>
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}
