"use client";

import { useState, useEffect, useMemo, useCallback } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import { getFullVocabList } from "@/lib/vocabDatabaseLarge";
import {
  Search,
  Eye,
  EyeOff,
  Star,
  Layers,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  SlidersHorizontal,
  Volume2,
  X,
  Keyboard,
  BookOpen,
  Sun,
  Moon,
  Clock,
  Sparkles,
  TrendingUp,
  CheckCircle,
  Target,
  Zap,
  ChevronDown,
  ArrowUpDown,
} from "lucide-react";

interface VocabularyItem {
  id: string;
  german: string;
  english: string;
  urdu: string;
  article?: "der" | "die" | "das";
  pos: "noun" | "verb" | "adjective" | "phrase" | "other";
  caseInfo?: string;
  plural?: string;
  pronunciation?: string;
  sentenceDe?: string;
  sentenceEn?: string;
  difficulty: "easy" | "medium" | "hard";
  topic: string;
  learned: boolean;
  favorite: boolean;
  image?: string;
}

export default function VocabularyPage() {
  const [vocabList, setVocabList] = useState<VocabularyItem[]>([]);
  const [favorites, setFavorites] = useState<Record<string, boolean>>({});
  const [isLocal, setIsLocal] = useState<boolean>(false);
  const [learnedWords, setLearnedWords] = useState<Record<string, boolean>>({});
  const [customDifficulty, setCustomDifficulty] = useState<Record<string, VocabularyItem["difficulty"]>>({});
  const [showSettings, setShowSettings] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [posFilter, setPosFilter] = useState<string>("ALL");
  const [topicFilter, setTopicFilter] = useState<string>("ALL");
  const [difficultyFilter, setDifficultyFilter] = useState<string>("ALL");
  const [statusFilter, setStatusFilter] = useState<string>("ALL");
  const [sortField, setSortField] = useState<"german" | "difficulty" | "learned">("german");
  const [sortAsc, setSortAsc] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(50);
  const [columnVisibility, setColumnVisibility] = useState<Record<string, boolean>>({
    favorite: true, learned: true, german: true, article: true, plural: false,
    pos: true, caseInfo: false, english: true, urdu: true, sentenceDe: false,
    sentenceEn: false, difficulty: false, topic: false,
  });
  const [studyMode, setStudyMode] = useState<"normal" | "meanings" | "articles" | "sentences" | "selftest">("normal");
  const [revealedCells, setRevealedCells] = useState<Record<string, boolean>>({});
  const [revealAll, setRevealAll] = useState(false);
  const [focusMode, setFocusMode] = useState(false);
  const [focusIndex, setFocusIndex] = useState(0);
  const [focusRevealDetails, setFocusRevealDetails] = useState(false);
  const [focusTheme, setFocusTheme] = useState<"light" | "dark">("dark");
  const [focusFilter, setFocusFilter] = useState<"all" | "learned" | "new">("all");
  const [showFocusSetup, setShowFocusSetup] = useState(false);
  const [showShortcutTip, setShowShortcutTip] = useState(true);
  const [timerDuration, setTimerDuration] = useState(1500);
  const [timerSeconds, setTimerSeconds] = useState(1500);
  const [timerActive, setTimerActive] = useState(false);

  const playCompletionSound = () => {
    try {
      const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const play = (freq: number, delay: number, dur: number) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, ctx.currentTime + delay);
        gain.gain.setValueAtTime(0, ctx.currentTime + delay);
        gain.gain.linearRampToValueAtTime(0.08, ctx.currentTime + delay + 0.05);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + delay + dur);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(ctx.currentTime + delay);
        osc.stop(ctx.currentTime + delay + dur + 0.1);
      };
      play(523.25, 0, 1.4);
      play(659.25, 0.12, 1.4);
      play(783.99, 0.24, 1.4);
      play(1046.50, 0.36, 1.8);
    } catch (e) {
      console.warn("Audio restricted", e);
    }
  };

  useEffect(() => {
    const savedFavs = localStorage.getItem("vocab_favorites");
    if (savedFavs) setFavorites(JSON.parse(savedFavs));
    const savedLearned = localStorage.getItem("vocab_learned");
    if (savedLearned) setLearnedWords(JSON.parse(savedLearned));
    const savedDiff = localStorage.getItem("vocab_difficulty");
    if (savedDiff) setCustomDifficulty(JSON.parse(savedDiff));
    const savedVisibility = localStorage.getItem("vocab_columns");
    if (savedVisibility) setColumnVisibility(JSON.parse(savedVisibility));
    const savedFocus = localStorage.getItem("vocab_focus_mode");
    if (savedFocus) setFocusMode(JSON.parse(savedFocus) === true);
    const savedFocusTheme = localStorage.getItem("vocab_focus_theme");
    if (savedFocusTheme) setFocusTheme(savedFocusTheme as any);
    const savedPageSize = localStorage.getItem("vocab_page_size");
    if (savedPageSize) setPageSize(Number(savedPageSize));

    if (typeof window !== "undefined") {
      const hostname = window.location.hostname;
      if (hostname === "localhost" || hostname === "127.0.0.1") {
        setIsLocal(true);
      }
    }

    const rawList = getFullVocabList();
    const parsedList: VocabularyItem[] = rawList.map((item, index) => {
      const word = item.word;
      let german = word;
      let article: VocabularyItem["article"] = undefined;
      let plural = "";
      if (word.startsWith("der ")) { article = "der"; german = word.substring(4); }
      else if (word.startsWith("die ")) { article = "die"; german = word.substring(4); }
      else if (word.startsWith("das ")) { article = "das"; german = word.substring(4); }
      const commaIdx = german.indexOf(",");
      if (commaIdx !== -1) { plural = german.substring(commaIdx + 1).trim(); german = german.substring(0, commaIdx).trim(); }
      let pos: VocabularyItem["pos"] = "other";
      const typeLower = item.type.toLowerCase();
      if (typeLower.includes("noun")) pos = "noun";
      else if (typeLower.includes("verb")) pos = "verb";
      else if (typeLower.includes("adjective")) pos = "adjective";
      else if (typeLower.includes("phrase")) pos = "phrase";
      let sentenceDe = item.sentence;
      let sentenceEn = "";
      const parenStart = item.sentence.indexOf("(");
      const parenEnd = item.sentence.indexOf(")");
      if (parenStart !== -1 && parenEnd !== -1 && parenEnd > parenStart) {
        sentenceDe = item.sentence.substring(0, parenStart).trim();
        sentenceEn = item.sentence.substring(parenStart + 1, parenEnd).trim();
      }
      let caseInfo = "";
      const sdl = sentenceDe.toLowerCase();
      if (german.toLowerCase().includes("warten auf") || sdl.includes("auf den") || sdl.includes("auf das") || sdl.includes("durch den")) caseInfo = "Akkusativ";
      else if (sdl.includes("bei dem") || sdl.includes("mit dem") || sdl.includes("aus der") || sdl.includes("seit einem")) caseInfo = "Dativ";
      const pronunciation = pos === "noun" && article ? `[${article} ${german.toLowerCase()}]` : `[${german.toLowerCase()}]`;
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
      let difficulty: VocabularyItem["difficulty"] = "easy";
      if (german.length > 10) difficulty = "hard";
      else if (german.length > 6) difficulty = "medium";
      return {
        id: `vocab-${index}-${german.toLowerCase().replace(/[^a-z0-9]/g, "-")}`,
        german, english: item.english, urdu: item.urdu, article, pos,
        caseInfo: caseInfo || undefined, plural: plural || undefined, pronunciation,
        sentenceDe, sentenceEn: sentenceEn || undefined, difficulty, topic, learned: false, favorite: false,
        image: item.image || "",
      };
    });
    setVocabList(parsedList);
  }, []);

  const savePreference = (key: string, data: any) => { localStorage.setItem(key, JSON.stringify(data)); };

  const toggleFavorite = useCallback((id: string) => {
    setFavorites((prev) => { const u = { ...prev, [id]: !prev[id] }; savePreference("vocab_favorites", u); return u; });
  }, []);
  const toggleLearned = useCallback((id: string) => {
    setLearnedWords((prev) => { const u = { ...prev, [id]: !prev[id] }; savePreference("vocab_learned", u); return u; });
  }, []);
  const changeDifficulty = useCallback((id: string, diff: VocabularyItem["difficulty"]) => {
    setCustomDifficulty((prev) => { const u = { ...prev, [id]: diff }; savePreference("vocab_difficulty", u); return u; });
  }, []);
  const toggleColumnVisibility = (c: string) => {
    setColumnVisibility((prev) => { const u = { ...prev, [c]: !prev[c] }; savePreference("vocab_columns", u); return u; });
  };

  const applyColumnPreset = (preset: "basic" | "sentences" | "grammar" | "exam") => {
    const f: Record<string, boolean> = { favorite: true, learned: true, german: true, article: false, plural: false, pos: false, caseInfo: false, english: false, urdu: false, sentenceDe: false, sentenceEn: false, difficulty: false, topic: false };
    if (preset === "basic") { f.english = true; f.urdu = true; f.pos = true; }
    else if (preset === "sentences") { f.english = true; f.sentenceDe = true; f.sentenceEn = true; }
    else if (preset === "grammar") { f.article = true; f.caseInfo = true; f.plural = true; f.pos = true; }
    setColumnVisibility(f); savePreference("vocab_columns", f);
  };

  const applyStudyPreset = (mode: typeof studyMode) => { setStudyMode(mode); setRevealedCells({}); setRevealAll(false); };
  const handleCellReveal = (itemId: string, fieldName: string) => { setRevealedCells((prev) => ({ ...prev, [`${itemId}-${fieldName}`]: true })); };

  const fullProcessedList = useMemo(() => vocabList.map((item) => ({
    ...item, favorite: !!favorites[item.id], learned: !!learnedWords[item.id], difficulty: customDifficulty[item.id] || item.difficulty
  })), [vocabList, favorites, learnedWords, customDifficulty]);

  const totalCount = fullProcessedList.length;
  const learnedCount = useMemo(() => fullProcessedList.filter((w) => w.learned).length, [fullProcessedList]);
  const favoriteCount = useMemo(() => fullProcessedList.filter((w) => w.favorite).length, [fullProcessedList]);
  const learnedPercentage = totalCount > 0 ? Math.round((learnedCount / totalCount) * 100) : 0;

  const filteredList = useMemo(() => fullProcessedList.filter((item) => {
    const sl = searchQuery.toLowerCase();
    const ms = searchQuery === "" || item.german.toLowerCase().includes(sl) || item.english.toLowerCase().includes(sl) || item.urdu.includes(searchQuery);
    const mp = posFilter === "ALL" || item.pos === posFilter.toLowerCase();
    const mt = topicFilter === "ALL" || item.topic === topicFilter;
    const md = difficultyFilter === "ALL" || item.difficulty === difficultyFilter.toLowerCase();
    let st = true;
    if (statusFilter === "LEARNED") st = item.learned;
    else if (statusFilter === "UNLEARNED") st = !item.learned;
    else if (statusFilter === "FAVORITES") st = item.favorite;
    return ms && mp && mt && md && st;
  }), [fullProcessedList, searchQuery, posFilter, topicFilter, difficultyFilter, statusFilter]);

  const sortedList = useMemo(() => [...filteredList].sort((a, b) => {
    let c = 0;
    if (sortField === "german") c = a.german.localeCompare(b.german);
    else if (sortField === "difficulty") { const dw = { easy: 1, medium: 2, hard: 3 }; c = dw[a.difficulty] - dw[b.difficulty]; }
    else if (sortField === "learned") c = (a.learned ? 1 : 0) - (b.learned ? 0 : 1);
    return sortAsc ? c : -c;
  }), [filteredList, sortField, sortAsc]);

  const focusList = useMemo(() => {
    if (focusFilter === "learned") return sortedList.filter((item) => item.learned);
    if (focusFilter === "new") return sortedList.filter((item) => !item.learned);
    return sortedList;
  }, [sortedList, focusFilter]);

  const paginatedList = useMemo(() => { const s = (currentPage - 1) * pageSize; return sortedList.slice(s, s + pageSize); }, [sortedList, currentPage, pageSize]);
  const totalPages = Math.max(1, Math.ceil(sortedList.length / pageSize));

  useEffect(() => { setCurrentPage(1); }, [searchQuery, posFilter, topicFilter, difficultyFilter, statusFilter, pageSize]);
  useEffect(() => { if (focusIndex >= focusList.length) setFocusIndex(Math.max(0, focusList.length - 1)); }, [focusList.length, focusIndex]);

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    if (timerActive && timerSeconds > 0) interval = setInterval(() => setTimerSeconds((p) => p - 1), 1000);
    else if (timerSeconds === 0 && timerActive) { setTimerActive(false); playCompletionSound(); }
    return () => { if (interval) clearInterval(interval); };
  }, [timerActive, timerSeconds]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const ae = document.activeElement;
      if (ae && (ae.tagName === "INPUT" || ae.tagName === "TEXTAREA" || ae.tagName === "SELECT")) return;
      if (focusMode) {
        if (e.key === "ArrowRight") { e.preventDefault(); setFocusIndex((p) => (p + 1) % focusList.length); setFocusRevealDetails(false); }
        else if (e.key === "ArrowLeft") { e.preventDefault(); setFocusIndex((p) => (p - 1 + focusList.length) % focusList.length); setFocusRevealDetails(false); }
        else if (e.key.toLowerCase() === "h") { e.preventDefault(); setFocusRevealDetails((p) => !p); }
        else if (e.key.toLowerCase() === "l") { e.preventDefault(); const cw = focusList[focusIndex]; if (cw) toggleLearned(cw.id); }
        else if (e.key.toLowerCase() === "s") { e.preventDefault(); const cw = focusList[focusIndex]; if (cw) toggleFavorite(cw.id); }
        else if (e.key === "Escape") { e.preventDefault(); setFocusMode(false); savePreference("vocab_focus_mode", false); }
      }
      if (e.key.toLowerCase() === "f" && !focusMode) {
        e.preventDefault(); setShowFocusSetup(true);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [focusMode, focusList, focusIndex, toggleLearned, toggleFavorite]);

  const getArticleColor = (a: "der" | "die" | "das") => {
    if (a === "der") return { bg: "#dbeafe", text: "#2563eb", border: "#93c5fd" };
    if (a === "die") return { bg: "#fce7f3", text: "#db2777", border: "#f9a8d4" };
    return { bg: "#d1fae5", text: "#059669", border: "#6ee7b7" };
  };

  const isFieldHidden = (itemId: string, fieldName: string) => {
    if (revealAll) return false;
    if (revealedCells[`${itemId}-${fieldName}`]) return false;
    if (studyMode === "meanings") return fieldName === "english" || fieldName === "urdu";
    if (studyMode === "articles") return fieldName === "article";
    if (studyMode === "sentences") return fieldName === "sentenceDe" || fieldName === "sentenceEn";
    if (studyMode === "selftest") return ["article", "plural", "pos", "caseInfo", "english", "urdu", "sentenceDe", "sentenceEn"].includes(fieldName);
    return false;
  };

  const speakWord = (w: string) => {
    if ("speechSynthesis" in window) { window.speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(w); u.lang = "de-DE"; u.rate = 0.82; window.speechSynthesis.speak(u); }
  };

  const formatTime = (s: number) => `${Math.floor(s / 60).toString().padStart(2, "0")}:${(s % 60).toString().padStart(2, "0")}`;
  const activeFocusItem = focusList[focusIndex];

  const RevealButton = ({ onClick, label }: { onClick: () => void; label: string }) => (
    <button onClick={onClick} style={{ background: "linear-gradient(135deg, #f0fdfa 0%, #ccfbf1 100%)", border: "1px solid #99f6e4", color: "#0f766e", fontSize: "0.6rem", fontWeight: 800, padding: "3px 10px", borderRadius: "6px", cursor: "pointer", letterSpacing: "0.03em", transition: "all 0.15s" }}>
      {label}
    </button>
  );

  // ─── RENDER ───────────────────────────────────────────────
  return (
    <div style={{ minHeight: "100vh", background: "var(--bg-primary)", fontFamily: "var(--font-family)", display: "flex", flexDirection: "column", position: "relative", overflow: focusMode ? "hidden" : undefined }}>

      {!focusMode && <Header />}

      {!focusMode && (
        <main style={{ flex: 1, width: "100%", maxWidth: 1200, margin: "0 auto", padding: "32px 24px", display: "flex", flexDirection: "column", gap: 24 }}>

          {/* ── HERO HEADER ── */}
          <section style={{ background: "linear-gradient(135deg, var(--bg-secondary) 0%, var(--bg-tertiary) 100%)", border: "1px solid var(--border-color)", borderRadius: 20, padding: "32px 36px", position: "relative", overflow: "hidden" }}>
            <div style={{ position: "absolute", top: -60, right: -60, width: 200, height: 200, background: "radial-gradient(circle, rgba(13,148,136,0.08) 0%, transparent 70%)", pointerEvents: "none" }} />
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 20, position: "relative", zIndex: 1 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                <div style={{ width: 48, height: 48, borderRadius: 14, background: "linear-gradient(135deg, var(--accent-gold) 0%, var(--accent-red) 100%)", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: 800, fontSize: "1.1rem", boxShadow: "0 4px 14px rgba(13,148,136,0.25)" }}>
                  B1
                </div>
                <div>
                  <h1 style={{ fontSize: "1.5rem", fontWeight: 800, letterSpacing: "-0.03em", color: "var(--text-primary)", margin: 0, lineHeight: 1.2 }}>
                    Vokabel-Trainer
                  </h1>
                  <p style={{ fontSize: "0.82rem", color: "#64748b", margin: "4px 0 0", fontWeight: 500 }}>
                    Lerne B1-Wörter gezielt mit Filtern, Blurs und dem Pomodoro-Fokusmodus
                  </p>
                </div>
              </div>
              <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                <button onClick={() => setShowFocusSetup(true)}
                  style={{ padding: "10px 20px", background: "linear-gradient(135deg, #0f172a 0%, #1e293b 100%)", color: "#fff", border: "none", borderRadius: 12, fontSize: "0.8rem", fontWeight: 700, cursor: "pointer", display: "flex", alignItems: "center", gap: 8, boxShadow: "0 4px 12px rgba(15,23,42,0.15)", transition: "all 0.2s" }}>
                  <BookOpen size={15} color="#2dd4bf" /> Focus Mode starten
                </button>
                <Link href="/">
                  <button style={{ padding: "10px 20px", background: "var(--surface-card)", color: "var(--text-primary)", border: "1px solid var(--border-color)", borderRadius: 12, fontSize: "0.8rem", fontWeight: 600, cursor: "pointer", transition: "all 0.2s" }}>
                    ← Dashboard
                  </button>
                </Link>
              </div>
            </div>
          </section>

          {/* ── STAT CARDS ── */}
          <section style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 16 }}>
            {[
              { icon: <Layers size={18} color="#64748b" />, label: "Gesamt", value: `${totalCount}`, sub: "Wörter geladen", accent: "#64748b" },
              { icon: <TrendingUp size={18} color="#0d9488" />, label: "Gefiltert", value: `${sortedList.length}`, sub: "sichtbare Ergebnisse", accent: "#0d9488" },
              { icon: <CheckCircle size={18} color="#10b981" />, label: "Gelernt", value: `${learnedCount}`, sub: `${learnedPercentage}% abgeschlossen`, accent: "#10b981" },
              { icon: <Star size={18} color="var(--accent-gold)" />, label: "Favoriten", value: `${favoriteCount}`, sub: "markierte Wörter", accent: "var(--accent-gold)" },
            ].map((s, i) => (
              <div key={i} style={{ background: "var(--surface-card)", border: "1px solid var(--border-color)", borderRadius: 16, padding: "20px 22px", display: "flex", flexDirection: "column", gap: 8, boxShadow: "0 1px 3px rgba(15,23,42,0.03)", transition: "all 0.2s", cursor: "default" }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <span style={{ fontSize: "0.7rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.06em", color: "var(--text-muted)" }}>{s.label}</span>
                  {s.icon}
                </div>
                <span style={{ fontSize: "1.6rem", fontWeight: 800, color: "var(--text-primary)", letterSpacing: "-0.02em" }}>{s.value}</span>
                <span style={{ fontSize: "0.72rem", color: "#94a3b8", fontWeight: 500 }}>{s.sub}</span>
              </div>
            ))}
          </section>

          {/* ── PROGRESS BAR ── */}
          <div style={{ background: "var(--surface-card)", border: "1px solid var(--border-color)", borderRadius: 14, padding: "16px 22px", boxShadow: "0 1px 3px rgba(15,23,42,0.03)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
              <span style={{ fontSize: "0.75rem", fontWeight: 700, color: "var(--text-secondary)" }}>Lernfortschritt</span>
              <span style={{ fontSize: "0.75rem", fontWeight: 800, color: "var(--accent-gold)" }}>{learnedPercentage}%</span>
            </div>
            <div style={{ width: "100%", height: 8, background: "var(--bg-tertiary)", borderRadius: 8, overflow: "hidden" }}>
              <div style={{ height: "100%", width: `${learnedPercentage}%`, background: "linear-gradient(90deg, #0d9488, #14b8a6, #10b981)", borderRadius: 8, transition: "width 0.6s ease" }} />
            </div>
          </div>

          {/* ── SEARCH & FILTER TOOLBAR ── */}
          <section style={{ background: "var(--surface-card)", border: "1px solid var(--border-color)", borderRadius: 16, padding: "20px 24px", boxShadow: "0 1px 3px rgba(15,23,42,0.03)", display: "flex", flexDirection: "column", gap: 16 }}>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap", alignItems: "stretch" }}>
              {/* Search */}
              <div style={{ position: "relative", flex: "1 1 300px", minWidth: 200 }}>
                <Search size={15} style={{ position: "absolute", left: 14, top: 13, color: "#94a3b8" }} />
                <input
                  type="text" placeholder="Suche nach Wort, Englisch oder Urdu..."
                  value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}
                  style={{ width: "100%", padding: "10px 14px 10px 40px", background: "var(--bg-secondary)", border: "1px solid var(--border-color)", borderRadius: 12, fontSize: "0.82rem", fontWeight: 500, outline: "none", transition: "all 0.2s", color: "var(--text-primary)" }}
                />
              </div>
              {/* Quick filters inline */}
              {[
                { val: statusFilter, set: setStatusFilter, opts: [["ALL", "Alle Status"], ["LEARNED", "✅ Gelernt"], ["UNLEARNED", "⏳ Offen"], ["FAVORITES", "⭐ Favoriten"]] },
                { val: posFilter, set: setPosFilter, opts: [["ALL", "Alle Wortarten"], ["NOUN", "Nomen"], ["VERB", "Verben"], ["ADJECTIVE", "Adjektive"], ["PHRASE", "Redewendungen"], ["OTHER", "Andere"]] },
              ].map((filter, fi) => (
                <select key={fi} value={filter.val} onChange={(e) => filter.set(e.target.value)}
                  style={{ padding: "10px 14px", background: "var(--bg-secondary)", border: "1px solid var(--border-color)", borderRadius: 12, fontSize: "0.78rem", fontWeight: 600, color: "var(--text-secondary)", cursor: "pointer", outline: "none", minWidth: 140 }}>
                  {filter.opts.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
                </select>
              ))}
              {/* Settings toggle */}
              <button onClick={() => setShowSettings(!showSettings)}
                style={{ padding: "10px 18px", background: showSettings ? "rgba(13, 148, 136, 0.1)" : "var(--bg-secondary)", border: `1px solid ${showSettings ? "var(--accent-gold)" : "var(--border-color)"}`, borderRadius: 12, fontSize: "0.78rem", fontWeight: 700, color: showSettings ? "var(--accent-gold)" : "var(--text-secondary)", cursor: "pointer", display: "flex", alignItems: "center", gap: 6, transition: "all 0.2s", whiteSpace: "nowrap" }}>
                <SlidersHorizontal size={14} /> Erweitert <ChevronDown size={13} style={{ transform: showSettings ? "rotate(180deg)" : "none", transition: "0.2s" }} />
              </button>
            </div>

            {/* Expanded settings */}
            {showSettings && (
              <div style={{ borderTop: "1px solid var(--border-color)", paddingTop: 16, display: "flex", flexDirection: "column", gap: 16, animation: "fadeIn 0.2s ease-out" }}>
                {/* Extra filters row */}
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))", gap: 10 }}>
                  <select value={topicFilter} onChange={(e) => setTopicFilter(e.target.value)}
                    style={{ padding: "8px 12px", background: "var(--bg-secondary)", border: "1px solid var(--border-color)", borderRadius: 10, fontSize: "0.76rem", fontWeight: 600, color: "var(--text-secondary)", cursor: "pointer", outline: "none" }}>
                    <option value="ALL">🏷️ Alle Themen</option>
                    {["Wohnen", "Arbeit", "Gesundheit", "Reisen", "Familie", "Freizeit", "Einkaufen", "Umwelt", "Schule-Bildung", "Alltagsprobleme"].map(t => <option key={t} value={t}>{t}</option>)}
                  </select>
                  <select value={difficultyFilter} onChange={(e) => setDifficultyFilter(e.target.value)}
                    style={{ padding: "8px 12px", background: "var(--bg-secondary)", border: "1px solid var(--border-color)", borderRadius: 10, fontSize: "0.76rem", fontWeight: 600, color: "var(--text-secondary)", cursor: "pointer", outline: "none" }}>
                    <option value="ALL">🔥 Alle Stufen</option>
                    <option value="EASY">Einfach</option><option value="MEDIUM">Mittel</option><option value="HARD">Schwer</option>
                  </select>
                  <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
                    <select value={sortField} onChange={(e) => setSortField(e.target.value as any)}
                      style={{ flex: 1, padding: "8px 12px", background: "var(--bg-secondary)", border: "1px solid var(--border-color)", borderRadius: 10, fontSize: "0.76rem", fontWeight: 600, color: "var(--text-secondary)", cursor: "pointer", outline: "none" }}>
                      <option value="german">A–Z Sortierung</option><option value="difficulty">Nach Schwierigkeit</option><option value="learned">Nach Lernstatus</option>
                    </select>
                    <button onClick={() => setSortAsc(!sortAsc)} style={{ padding: "8px 10px", background: "var(--bg-secondary)", border: "1px solid var(--border-color)", borderRadius: 10, cursor: "pointer", fontSize: "0.78rem", fontWeight: 800, color: "var(--text-secondary)" }}>
                      {sortAsc ? "▲" : "▼"}
                    </button>
                  </div>
                </div>

                {/* Preset buttons */}
                <div style={{ display: "flex", gap: 20, flexWrap: "wrap" }}>
                  <div style={{ display: "flex", flexDirection: "column", gap: 6, flex: 1, minWidth: 250 }}>
                    <span style={{ fontSize: "0.68rem", fontWeight: 700, color: "#94a3b8", textTransform: "uppercase", letterSpacing: "0.06em" }}>Spalten-Presets</span>
                    <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                      {([["basic", "📄 Basis"], ["sentences", "💬 Sätze"], ["grammar", "🏷️ Grammatik"], ["exam", "📝 Nur Deutsch"]] as const).map(([k, l]) => (
                        <button key={k} onClick={() => applyColumnPreset(k)}
                          style={{ padding: "6px 14px", background: "var(--bg-secondary)", border: "1px solid var(--border-color)", borderRadius: 8, fontSize: "0.72rem", fontWeight: 600, color: "var(--text-secondary)", cursor: "pointer", transition: "all 0.15s" }}>
                          {l}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: 6, flex: 1, minWidth: 250 }}>
                    <span style={{ fontSize: "0.68rem", fontWeight: 700, color: "#94a3b8", textTransform: "uppercase", letterSpacing: "0.06em" }}>Selbsttest-Modus</span>
                    <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                      {([["normal", "Normal"], ["meanings", "Bedeutungen"], ["articles", "Artikel"], ["sentences", "Sätze"], ["selftest", "🎯 Komplett"]] as const).map(([k, l]) => (
                        <button key={k} onClick={() => applyStudyPreset(k)}
                          style={{ padding: "6px 14px", background: studyMode === k ? (k === "selftest" ? "#be123c" : "var(--accent-black)") : "var(--bg-secondary)", border: `1px solid ${studyMode === k ? "transparent" : "var(--border-color)"}`, borderRadius: 8, fontSize: "0.72rem", fontWeight: 700, color: studyMode === k ? "#fff" : "var(--text-secondary)", cursor: "pointer", transition: "all 0.15s" }}>
                          {l}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Column toggles */}
                <div style={{ display: "flex", flexDirection: "column", gap: 6, borderTop: "1px solid #f1f5f9", paddingTop: 12 }}>
                  <span style={{ fontSize: "0.68rem", fontWeight: 700, color: "#94a3b8", textTransform: "uppercase", letterSpacing: "0.06em" }}>Spalten ein-/ausblenden</span>
                  <div style={{ display: "flex", gap: 4, flexWrap: "wrap" }}>
                    {Object.keys(columnVisibility).map((col) => (
                      <button key={col} onClick={() => toggleColumnVisibility(col)}
                        style={{ padding: "4px 10px", background: columnVisibility[col] ? "var(--accent-black)" : "var(--bg-secondary)", border: `1px solid ${columnVisibility[col] ? "var(--accent-black)" : "var(--border-color)"}`, borderRadius: 6, fontSize: "0.62rem", fontWeight: 800, color: columnVisibility[col] ? "#fff" : "var(--text-muted)", cursor: "pointer", textTransform: "uppercase", letterSpacing: "0.03em", transition: "all 0.15s" }}>
                        {col.replace("sentenceDe", "Satz DE").replace("sentenceEn", "Satz EN").replace("caseInfo", "Fall")}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Blur helpers */}
                <div style={{ display: "flex", gap: 8 }}>
                  <button onClick={() => setRevealAll(!revealAll)} style={{ padding: "6px 14px", background: revealAll ? "rgba(239, 68, 68, 0.1)" : "var(--bg-secondary)", border: `1px solid ${revealAll ? "rgba(239, 68, 68, 0.3)" : "var(--border-color)"}`, borderRadius: 8, fontSize: "0.72rem", fontWeight: 700, color: revealAll ? "#f87171" : "var(--text-secondary)", cursor: "pointer" }}>
                    {revealAll ? "🙈 Verbergen" : "👁️ Alle aufdecken"}
                  </button>
                  <button onClick={() => { setRevealedCells({}); setRevealAll(false); }} style={{ padding: "6px 14px", background: "var(--bg-secondary)", border: "1px solid var(--border-color)", borderRadius: 8, fontSize: "0.72rem", fontWeight: 600, color: "var(--text-secondary)", cursor: "pointer", display: "flex", alignItems: "center", gap: 4 }}>
                    <RotateCcw size={11} /> Zurücksetzen
                  </button>
                </div>
              </div>
            )}
          </section>

          {/* ── THE TABLE ── */}
          <section style={{ background: "var(--surface-card)", border: "1px solid var(--border-color)", borderRadius: 16, overflow: "hidden", boxShadow: "0 1px 3px rgba(15,23,42,0.04), 0 4px 12px rgba(15,23,42,0.02)" }}>
            <div style={{ overflowX: "auto" }}>
              <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left" }}>
                <thead>
                  <tr style={{ background: "var(--accent-black)", color: "var(--text-primary)", fontSize: "0.68rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em" }}>
                    {columnVisibility.favorite && <th style={{ padding: "14px 12px", textAlign: "center", width: 44 }}>★</th>}
                    {columnVisibility.learned && <th style={{ padding: "14px 12px", textAlign: "center", width: 44 }}>✓</th>}
                    {columnVisibility.german && <th style={{ padding: "14px 16px", minWidth: 160 }}>Deutsch</th>}
                    {columnVisibility.article && <th style={{ padding: "14px 12px", width: 80 }}>Artikel</th>}
                    {columnVisibility.plural && <th style={{ padding: "14px 12px", width: 100 }}>Plural</th>}
                    {columnVisibility.pos && <th style={{ padding: "14px 12px", width: 90 }}>Wortart</th>}
                    {columnVisibility.caseInfo && <th style={{ padding: "14px 12px", width: 90 }}>Fall</th>}
                    {columnVisibility.english && <th style={{ padding: "14px 16px", minWidth: 200 }}>English</th>}
                    {columnVisibility.urdu && <th style={{ padding: "14px 16px", minWidth: 180, textAlign: "right" }}>اردو</th>}
                    {columnVisibility.sentenceDe && <th style={{ padding: "14px 16px", minWidth: 280 }}>Beispielsatz</th>}
                    {columnVisibility.sentenceEn && <th style={{ padding: "14px 16px", minWidth: 280 }}>Translation</th>}
                    {columnVisibility.difficulty && <th style={{ padding: "14px 12px", width: 80 }}>Stufe</th>}
                    {columnVisibility.topic && <th style={{ padding: "14px 12px", width: 120 }}>Thema</th>}
                  </tr>
                </thead>
                <tbody>
                  {paginatedList.length === 0 ? (
                    <tr><td colSpan={13} style={{ padding: "60px 20px", textAlign: "center", color: "#94a3b8", fontWeight: 700, fontSize: "0.9rem" }}>Keine Ergebnisse. Passe deine Filter an.</td></tr>
                  ) : (
                    paginatedList.map((item, idx) => {
                      const isEven = idx % 2 === 0;
                      return (
                        <tr key={item.id} style={{ background: item.learned ? "var(--learned-row-bg, #f0fdf4)" : isEven ? "var(--bg-primary)" : "var(--bg-secondary)", borderBottom: "1px solid var(--border-color)", transition: "background 0.15s" }}
                          onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = "var(--bg-hover-row, #f0fdfa)"; }}
                          onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = item.learned ? "var(--learned-row-bg, #f0fdf4)" : isEven ? "var(--bg-primary)" : "var(--bg-secondary)"; }}>

                          {columnVisibility.favorite && (
                            <td style={{ padding: "10px 12px", textAlign: "center" }}>
                              <button onClick={() => toggleFavorite(item.id)} style={{ background: "none", border: "none", cursor: "pointer", color: item.favorite ? "var(--accent-gold)" : "#cbd5e1", fontSize: "1rem", transition: "all 0.15s", transform: item.favorite ? "scale(1.1)" : "scale(1)" }}>
                                {item.favorite ? "★" : "☆"}
                              </button>
                            </td>
                          )}

                          {columnVisibility.learned && (
                            <td style={{ padding: "10px 12px", textAlign: "center" }}>
                              <input type="checkbox" checked={item.learned} onChange={() => toggleLearned(item.id)}
                                style={{ width: 16, height: 16, accentColor: "#0d9488", cursor: "pointer" }} />
                            </td>
                          )}

                          {columnVisibility.german && (
                            <td style={{ padding: "10px 16px" }}>
                              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                                {item.image && (
                                  <a href={item.image} target="_blank" rel="noopener noreferrer" style={{ display: "block", flexShrink: 0 }} title="Bild in neuem Tab öffnen">
                                    <div style={{ width: 26, height: 26, borderRadius: 6, overflow: "hidden", border: "1px solid var(--border-color)", transition: "transform 0.15s", background: "#fff", display: "flex", alignItems: "center", justifyContent: "center" }}
                                      onMouseEnter={(e) => { e.currentTarget.style.transform = "scale(1.15)"; }}
                                      onMouseLeave={(e) => { e.currentTarget.style.transform = "scale(1)"; }}
                                    >
                                      <img src={item.image} alt={item.german} style={{ maxWidth: "100%", maxHeight: "100%", objectFit: "contain" }} />
                                    </div>
                                  </a>
                                )}
                                <span style={{ fontWeight: 700, color: "var(--text-primary)", fontSize: "0.88rem", letterSpacing: "-0.01em" }}>{item.german}</span>
                                <button onClick={() => speakWord(item.german)}
                                  style={{ background: "none", border: "none", cursor: "pointer", color: "#94a3b8", padding: 2, borderRadius: 4, transition: "color 0.15s", lineHeight: 0 }}
                                  onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = "#0d9488"; }}
                                  onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = "#94a3b8"; }}>
                                  <Volume2 size={13} />
                                </button>
                              </div>
                              {item.pronunciation && <span style={{ fontSize: "0.62rem", color: "#94a3b8", fontFamily: "var(--font-mono)", display: "block", marginTop: 2 }}>{item.pronunciation}</span>}
                            </td>
                          )}

                          {columnVisibility.article && (
                            <td style={{ padding: "10px 12px" }}>
                              {isFieldHidden(item.id, "article") ? (
                                <RevealButton onClick={() => handleCellReveal(item.id, "article")} label="Zeigen" />
                              ) : item.article ? (
                                <span style={{ ...(() => { const c = getArticleColor(item.article); return { background: c.bg, color: c.text, border: `1px solid ${c.border}` }; })(), padding: "3px 10px", borderRadius: 6, fontWeight: 800, fontSize: "0.72rem", fontFamily: "var(--font-mono)", textTransform: "uppercase" as const, letterSpacing: "0.04em" }}>
                                  {item.article}
                                </span>
                              ) : <span style={{ color: "#cbd5e1" }}>—</span>}
                            </td>
                          )}

                          {columnVisibility.plural && (
                            <td style={{ padding: "10px 12px", fontFamily: "var(--font-mono)", fontSize: "0.72rem", color: "#64748b" }}>
                              {isFieldHidden(item.id, "plural") ? <RevealButton onClick={() => handleCellReveal(item.id, "plural")} label="Zeigen" />
                                : item.plural ? <span style={{ background: "#f1f5f9", border: "1px solid #e2e8f0", padding: "2px 8px", borderRadius: 5, fontWeight: 600 }}>{item.plural}</span> : <span style={{ color: "#cbd5e1" }}>—</span>}
                            </td>
                          )}

                          {columnVisibility.pos && (
                            <td style={{ padding: "10px 12px" }}>
                              {isFieldHidden(item.id, "pos") ? <RevealButton onClick={() => handleCellReveal(item.id, "pos")} label="Zeigen" />
                                : <span style={{ fontSize: "0.65rem", fontWeight: 800, textTransform: "uppercase", padding: "3px 8px", borderRadius: 5, letterSpacing: "0.04em",
                                    background: item.pos === "noun" ? "#f5f3ff" : item.pos === "verb" ? "#eff6ff" : item.pos === "adjective" ? "#f0fdfa" : "#f8fafc",
                                    color: item.pos === "noun" ? "#7c3aed" : item.pos === "verb" ? "#2563eb" : item.pos === "adjective" ? "#0d9488" : "#64748b",
                                    border: `1px solid ${item.pos === "noun" ? "#ddd6fe" : item.pos === "verb" ? "#bfdbfe" : item.pos === "adjective" ? "#99f6e4" : "#e2e8f0"}` }}>
                                  {item.pos}
                                </span>}
                            </td>
                          )}

                          {columnVisibility.caseInfo && (
                            <td style={{ padding: "10px 12px" }}>
                              {isFieldHidden(item.id, "caseInfo") ? <RevealButton onClick={() => handleCellReveal(item.id, "caseInfo")} label="Zeigen" />
                                : item.caseInfo ? <span style={{ fontSize: "0.65rem", fontWeight: 800, background: "var(--bg-secondary)", color: "var(--text-primary)", border: "1px solid var(--border-color)", padding: "3px 8px", borderRadius: 5, textTransform: "uppercase", letterSpacing: "0.04em" }}>{item.caseInfo}</span> : <span style={{ color: "#cbd5e1" }}>—</span>}
                            </td>
                          )}

                          {columnVisibility.english && (
                            <td style={{ padding: "10px 16px", fontWeight: 600, color: "var(--text-secondary)", fontSize: "0.82rem" }}>
                              {isFieldHidden(item.id, "english") ? <RevealButton onClick={() => handleCellReveal(item.id, "english")} label="👁️ English" /> : item.english}
                            </td>
                          )}

                          {columnVisibility.urdu && (
                            <td style={{ padding: "10px 16px", fontWeight: 700, color: "var(--text-primary)", textAlign: "right", fontSize: "0.9rem", direction: "rtl" }} dir="rtl">
                              {isFieldHidden(item.id, "urdu") ? <RevealButton onClick={() => handleCellReveal(item.id, "urdu")} label="👁️ اردو" /> : item.urdu}
                            </td>
                          )}

                          {columnVisibility.sentenceDe && (
                            <td style={{ padding: "10px 16px", fontStyle: "italic", color: "#0f766e", fontSize: "0.78rem", fontWeight: 600 }}>
                              {isFieldHidden(item.id, "sentenceDe") ? <RevealButton onClick={() => handleCellReveal(item.id, "sentenceDe")} label="👁️ Satz" /> : `"${item.sentenceDe}"`}
                            </td>
                          )}

                          {columnVisibility.sentenceEn && (
                            <td style={{ padding: "10px 16px", fontStyle: "italic", color: "#94a3b8", fontSize: "0.72rem" }}>
                              {isFieldHidden(item.id, "sentenceEn") ? <RevealButton onClick={() => handleCellReveal(item.id, "sentenceEn")} label="👁️ EN" /> : item.sentenceEn || "—"}
                            </td>
                          )}

                          {columnVisibility.difficulty && (
                            <td style={{ padding: "10px 12px" }}>
                              <select value={item.difficulty} onChange={(e) => changeDifficulty(item.id, e.target.value as any)}
                                style={{ padding: "3px 6px", borderRadius: 6, fontSize: "0.65rem", fontWeight: 800, cursor: "pointer", border: "1px solid",
                                  background: item.difficulty === "easy" ? "#f0fdf4" : item.difficulty === "medium" ? "#fffbeb" : "#fff1f2",
                                  color: item.difficulty === "easy" ? "#15803d" : item.difficulty === "medium" ? "#b45309" : "#be123c",
                                  borderColor: item.difficulty === "easy" ? "#bbf7d0" : item.difficulty === "medium" ? "#fde68a" : "#fecdd3" }}>
                                <option value="easy">Easy</option><option value="medium">Medium</option><option value="hard">Hard</option>
                              </select>
                            </td>
                          )}

                          {columnVisibility.topic && (
                            <td style={{ padding: "10px 12px" }}>
                              <span style={{ fontSize: "0.62rem", fontWeight: 700, background: "#f0fdfa", color: "#0f766e", border: "1px solid #ccfbf1", padding: "3px 8px", borderRadius: 6, textTransform: "uppercase", letterSpacing: "0.03em" }}>
                                {item.topic}
                              </span>
                            </td>
                          )}
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>

            {/* ── PAGINATION FOOTER ── */}
            <div style={{ background: "var(--bg-secondary)", borderTop: "1px solid var(--border-color)", padding: "14px 20px", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <span style={{ fontSize: "0.75rem", fontWeight: 600, color: "var(--text-secondary)" }}>Pro Seite:</span>
                <select value={pageSize} onChange={(e) => { const n = Number(e.target.value); setPageSize(n); savePreference("vocab_page_size", n); }}
                  style={{ padding: "6px 10px", background: "var(--bg-secondary)", border: "1px solid var(--border-color)", borderRadius: 8, fontSize: "0.75rem", fontWeight: 600, color: "var(--text-secondary)", cursor: "pointer" }}>
                  <option value={20}>20</option><option value={50}>50</option><option value={100}>100</option>
                </select>
              </div>

              <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                {[
                  { label: "⏮", action: () => setCurrentPage(1), disabled: currentPage === 1 },
                  { label: "‹ Zurück", action: () => setCurrentPage((p) => Math.max(1, p - 1)), disabled: currentPage === 1 },
                ].map((b, i) => (
                  <button key={i} onClick={b.action} disabled={b.disabled}
                    style={{ padding: "6px 12px", background: "var(--bg-secondary)", border: "1px solid var(--border-color)", borderRadius: 8, fontSize: "0.75rem", fontWeight: 600, color: b.disabled ? "var(--text-muted)" : "var(--text-secondary)", cursor: b.disabled ? "default" : "pointer", opacity: b.disabled ? 0.5 : 1 }}>
                    {b.label}
                  </button>
                ))}
                <span style={{ padding: "0 12px", fontSize: "0.75rem", fontWeight: 700, color: "var(--text-secondary)" }}>
                  Seite <strong style={{ color: "var(--text-primary)" }}>{currentPage}</strong> von <strong style={{ color: "var(--text-primary)" }}>{totalPages}</strong>
                </span>
                {[
                  { label: "Weiter ›", action: () => setCurrentPage((p) => Math.min(totalPages, p + 1)), disabled: currentPage === totalPages },
                  { label: "⏭", action: () => setCurrentPage(totalPages), disabled: currentPage === totalPages },
                ].map((b, i) => (
                  <button key={i} onClick={b.action} disabled={b.disabled}
                    style={{ padding: "6px 12px", background: b.disabled ? "var(--bg-secondary)" : (i === 0 ? "linear-gradient(135deg, var(--accent-gold), var(--accent-red))" : "var(--bg-secondary)"), border: `1px solid ${b.disabled ? "var(--border-color)" : (i === 0 ? "var(--accent-gold)" : "var(--border-color)")}`, borderRadius: 8, fontSize: "0.75rem", fontWeight: 700, color: b.disabled ? "var(--text-muted)" : (i === 0 ? "#fff" : "var(--text-secondary)"), cursor: b.disabled ? "default" : "pointer", opacity: b.disabled ? 0.5 : 1 }}>
                    {b.label}
                  </button>
                ))}
              </div>
            </div>
          </section>

        </main>
      )}

      {/* ══════════════════ FOCUS MODE ══════════════════ */}
      {focusMode && (
        <div style={{ position: "fixed", inset: 0, zIndex: 50, display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 28, background: focusTheme === "dark" ? "#0f172a" : "#ffffff", color: focusTheme === "dark" ? "#e2e8f0" : "#0f172a", transition: "all 0.3s" }}>
          {/* Header */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", maxWidth: 800, width: "100%", margin: "0 auto", paddingBottom: 16, borderBottom: `1px solid ${focusTheme === "dark" ? "#1e293b" : "#f1f5f9"}`, flexWrap: "wrap", gap: 12 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <div style={{ width: 40, height: 40, borderRadius: 12, background: "linear-gradient(135deg, #0d9488, #0f766e)", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: 800, fontSize: "0.9rem" }}>B1</div>
              <div>
                <div style={{ fontWeight: 800, fontSize: "1rem" }}>Fokus-Modus</div>
                <div style={{ fontSize: "0.68rem", color: "#64748b", fontWeight: 600 }}>{focusList.length} Wörter · {formatTime(timerSeconds)}</div>
              </div>
            </div>
            {/* Timer */}
            <div style={{ display: "flex", alignItems: "center", gap: 8, background: focusTheme === "dark" ? "#1e293b" : "#f8fafc", border: `1px solid ${focusTheme === "dark" ? "#334155" : "#e2e8f0"}`, padding: "8px 16px", borderRadius: 12 }}>
              <div style={{ position: "relative", width: 32, height: 32 }}>
                <svg width="32" height="32" style={{ transform: "rotate(-90deg)" }}>
                  <circle cx="16" cy="16" r="14" stroke={focusTheme === "dark" ? "#1e293b" : "#e2e8f0"} strokeWidth="2.5" fill="transparent" />
                  <circle cx="16" cy="16" r="14" stroke="#0d9488" strokeWidth="2.5" fill="transparent"
                    strokeDasharray={88} strokeDashoffset={timerDuration > 0 ? 88 - (timerSeconds / timerDuration) * 88 : 0}
                    style={{ transition: "stroke-dashoffset 1s linear" }} />
                </svg>
              </div>
              <span style={{ fontFamily: "var(--font-mono)", fontWeight: 800, fontSize: "1.1rem", color: "#0d9488", letterSpacing: "0.05em" }}>{formatTime(timerSeconds)}</span>
              <div style={{ display: "flex", gap: 6, marginLeft: 4 }}>
                <button onClick={() => setTimerActive(!timerActive)} style={{ background: "none", border: "none", cursor: "pointer", fontSize: "1rem" }}>{timerActive ? "⏸" : "▶️"}</button>
                <button onClick={() => { setTimerActive(false); setTimerSeconds(timerDuration); }} style={{ background: "none", border: "none", cursor: "pointer", fontSize: "0.8rem" }}>🔄</button>
                <select value={timerDuration} onChange={(e) => { const s = Number(e.target.value); setTimerActive(false); setTimerDuration(s); setTimerSeconds(s); }}
                  style={{ background: "transparent", border: "none", fontSize: "0.68rem", fontWeight: 700, color: focusTheme === "dark" ? "#94a3b8" : "#64748b", cursor: "pointer", outline: "none" }}>
                  <option value={300}>5m</option><option value={900}>15m</option><option value={1500}>25m</option><option value={3000}>50m</option>
                </select>
              </div>
            </div>
            {/* Actions */}
            <div style={{ display: "flex", gap: 8 }}>
              <button onClick={() => { const n = focusTheme === "dark" ? "light" : "dark"; setFocusTheme(n); savePreference("vocab_focus_theme", n); }}
                style={{ padding: 8, border: `1px solid ${focusTheme === "dark" ? "#334155" : "#e2e8f0"}`, borderRadius: 10, background: focusTheme === "dark" ? "#1e293b" : "#fff", cursor: "pointer", color: focusTheme === "dark" ? "var(--accent-gold)" : "#64748b", lineHeight: 0 }}>
                {focusTheme === "dark" ? <Sun size={15} /> : <Moon size={15} />}
              </button>
              <button onClick={() => { setFocusMode(false); savePreference("vocab_focus_mode", false); }}
                style={{ padding: "8px 16px", border: `1px solid ${focusTheme === "dark" ? "#334155" : "#e2e8f0"}`, borderRadius: 10, background: focusTheme === "dark" ? "#1e293b" : "#fff", cursor: "pointer", fontSize: "0.72rem", fontWeight: 700, color: focusTheme === "dark" ? "#94a3b8" : "#64748b", display: "flex", alignItems: "center", gap: 4 }}>
                <X size={13} /> Beenden
              </button>
            </div>
          </div>

          {/* Focus Card */}
          <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", padding: "24px 0" }}>
            {focusList.length === 0 ? (
              <div style={{ textAlign: "center", padding: 40, background: focusTheme === "dark" ? "#1e293b" : "#f8fafc", border: `1px solid ${focusTheme === "dark" ? "#334155" : "#e2e8f0"}`, borderRadius: 20 }}>
                <p style={{ color: "#64748b", fontWeight: 700 }}>Keine Vokabeln.</p>
              </div>
            ) : (
              <div style={{ width: "100%", maxWidth: 560, border: `1px solid ${focusTheme === "dark" ? "#334155" : "#e2e8f0"}`, borderRadius: 24, padding: "36px 40px", background: focusTheme === "dark" ? "#1e293b" : "#fff", boxShadow: focusTheme === "dark" ? "0 20px 40px rgba(0,0,0,0.3)" : "0 20px 40px rgba(15,23,42,0.06)", position: "relative", overflow: "hidden" }}>
                {/* Top accent line */}
                <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 4, background: "linear-gradient(90deg, #0d9488, #14b8a6, #10b981)" }} />

                {/* Tags */}
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
                  <span style={{ fontSize: "0.68rem", fontWeight: 700, color: "#94a3b8", background: focusTheme === "dark" ? "#0f172a" : "#f8fafc", border: `1px solid ${focusTheme === "dark" ? "#334155" : "#e2e8f0"}`, padding: "4px 12px", borderRadius: 8 }}>
                    {focusIndex + 1} / {focusList.length}
                  </span>
                  <span style={{ fontSize: "0.62rem", fontWeight: 800, textTransform: "uppercase", color: "#0d9488", background: "#f0fdfa", border: "1px solid #ccfbf1", padding: "4px 10px", borderRadius: 6, letterSpacing: "0.04em" }}>
                    {activeFocusItem.topic}
                  </span>
                </div>

                {/* Card Image */}
                {activeFocusItem.image && (
                  <div style={{ display: "flex", justifyContent: "center", marginBottom: 24 }}>
                    <div style={{ 
                      width: "100%", 
                      height: 200, 
                      borderRadius: 16, 
                      overflow: "hidden", 
                      border: `1px solid ${focusTheme === "dark" ? "#334155" : "#e2e8f0"}`,
                      background: "#ffffff",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      padding: "8px"
                    }}>
                      <img src={activeFocusItem.image} alt={activeFocusItem.german} style={{ maxWidth: "100%", maxHeight: "100%", objectFit: "contain" }} />
                    </div>
                  </div>
                )}

                {/* Word */}
                <div style={{ textAlign: "center", marginBottom: 24 }}>
                  <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: 12, flexWrap: "wrap", marginBottom: 8 }}>
                    {activeFocusItem.article && (() => { const c = getArticleColor(activeFocusItem.article); return (
                      <span style={{ background: c.bg, color: c.text, border: `2px solid ${c.border}`, padding: "4px 14px", borderRadius: 10, fontWeight: 800, fontSize: "1rem", fontFamily: "var(--font-mono)", textTransform: "uppercase" }}>
                        {activeFocusItem.article}
                      </span>
                    ); })()}
                    <h2 style={{ fontSize: "2.2rem", fontWeight: 800, letterSpacing: "-0.03em", color: focusTheme === "dark" ? "#f8fafc" : "#0f172a", margin: 0, lineHeight: 1.1 }}>
                      {activeFocusItem.german}
                    </h2>
                    <button onClick={() => speakWord(activeFocusItem.german)}
                      style={{ background: focusTheme === "dark" ? "#0f172a" : "#f1f5f9", border: `1px solid ${focusTheme === "dark" ? "#334155" : "#e2e8f0"}`, borderRadius: 10, padding: 8, cursor: "pointer", color: "#64748b", lineHeight: 0 }}>
                      <Volume2 size={16} />
                    </button>
                  </div>
                  {activeFocusItem.pronunciation && <span style={{ fontSize: "0.78rem", color: "#94a3b8", fontFamily: "var(--font-mono)" }}>{activeFocusItem.pronunciation}</span>}
                  {activeFocusItem.plural && <p style={{ fontSize: "0.72rem", color: "#94a3b8", marginTop: 6 }}>Plural: <strong>{activeFocusItem.plural}</strong></p>}
                </div>

                {/* Details Section */}
                <div style={{ borderTop: `1px solid ${focusTheme === "dark" ? "#334155" : "#f1f5f9"}`, borderBottom: `1px solid ${focusTheme === "dark" ? "#334155" : "#f1f5f9"}`, padding: "24px 0", minHeight: 160, display: "flex", flexDirection: "column", justifyContent: "center" }}>
                  {!focusRevealDetails ? (
                    <div style={{ textAlign: "center" }}>
                      <p style={{ color: "#94a3b8", fontSize: "0.82rem", fontWeight: 600, marginBottom: 14 }}>Übersetzungen und Sätze sind verborgen</p>
                      <button onClick={() => setFocusRevealDetails(true)}
                        style={{ padding: "12px 28px", background: "linear-gradient(135deg, #0d9488, #0f766e)", color: "#fff", border: "none", borderRadius: 12, fontSize: "0.82rem", fontWeight: 700, cursor: "pointer", boxShadow: "0 4px 14px rgba(13,148,136,0.25)", transition: "all 0.2s" }}>
                        👁️ Details anzeigen (H)
                      </button>
                    </div>
                  ) : (
                    <div style={{ display: "flex", flexDirection: "column", gap: 12, animation: "fadeIn 0.2s ease-out" }}>
                      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                        <div style={{ background: focusTheme === "dark" ? "#0f172a" : "#f8fafc", border: `1px solid ${focusTheme === "dark" ? "#334155" : "#e2e8f0"}`, borderRadius: 12, padding: "14px 16px" }}>
                          <span style={{ fontSize: "0.58rem", fontWeight: 700, textTransform: "uppercase", color: "#94a3b8", letterSpacing: "0.06em" }}>English</span>
                          <p style={{ fontSize: "0.88rem", fontWeight: 700, marginTop: 4, color: focusTheme === "dark" ? "#f8fafc" : "#0f172a" }}>{activeFocusItem.english}</p>
                        </div>
                        <div style={{ background: focusTheme === "dark" ? "#0f172a" : "#f8fafc", border: `1px solid ${focusTheme === "dark" ? "#334155" : "#e2e8f0"}`, borderRadius: 12, padding: "14px 16px", textAlign: "right", direction: "rtl" }}>
                          <span style={{ fontSize: "0.58rem", fontWeight: 700, textTransform: "uppercase", color: "#94a3b8", letterSpacing: "0.06em", direction: "ltr", display: "block" }}>Urdu</span>
                          <p style={{ fontSize: "1rem", fontWeight: 800, marginTop: 4, color: "#0d9488" }}>{activeFocusItem.urdu}</p>
                        </div>
                      </div>
                      {activeFocusItem.sentenceDe && (
                        <div style={{ background: focusTheme === "dark" ? "#0f172a" : "#f8fafc", border: `1px solid ${focusTheme === "dark" ? "#334155" : "#e2e8f0"}`, borderRadius: 12, padding: "14px 16px" }}>
                          <span style={{ fontSize: "0.58rem", fontWeight: 700, textTransform: "uppercase", color: "#94a3b8", letterSpacing: "0.06em" }}>Beispielsatz</span>
                          <p style={{ fontSize: "0.82rem", fontWeight: 700, fontStyle: "italic", marginTop: 4, color: "#0f766e" }}>"{activeFocusItem.sentenceDe}"</p>
                          {activeFocusItem.sentenceEn && <p style={{ fontSize: "0.72rem", color: "#94a3b8", fontStyle: "italic", marginTop: 8, paddingTop: 8, borderTop: `1px solid ${focusTheme === "dark" ? "#1e293b" : "#f1f5f9"}` }}>{activeFocusItem.sentenceEn}</p>}
                        </div>
                      )}
                      <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                        <span style={{ fontSize: "0.62rem", fontWeight: 700, textTransform: "uppercase", background: focusTheme === "dark" ? "#0f172a" : "#f1f5f9", border: `1px solid ${focusTheme === "dark" ? "#334155" : "#e2e8f0"}`, padding: "4px 10px", borderRadius: 6, color: "#64748b" }}>
                          {activeFocusItem.pos}
                        </span>
                        {activeFocusItem.caseInfo && <span style={{ fontSize: "0.62rem", fontWeight: 700, background: "#f0fdfa", color: "#0f766e", border: "1px solid #ccfbf1", padding: "4px 10px", borderRadius: 6 }}>{activeFocusItem.caseInfo}</span>}
                      </div>
                    </div>
                  )}
                </div>

                {/* Actions */}
                <div style={{ display: "flex", gap: 10, marginTop: 20 }}>
                  <button onClick={() => toggleLearned(activeFocusItem.id)}
                    style={{ flex: 1, padding: "12px 16px", border: `1px solid ${activeFocusItem.learned ? "#86efac" : focusTheme === "dark" ? "#334155" : "#e2e8f0"}`, borderRadius: 12, background: activeFocusItem.learned ? "#f0fdf4" : (focusTheme === "dark" ? "#0f172a" : "#f8fafc"), color: activeFocusItem.learned ? "#15803d" : "#64748b", fontSize: "0.78rem", fontWeight: 700, cursor: "pointer", transition: "all 0.15s" }}>
                    {activeFocusItem.learned ? "✓ Gelernt" : "Als gelernt markieren (L)"}
                  </button>
                  <button onClick={() => toggleFavorite(activeFocusItem.id)}
                    style={{ padding: "12px 16px", border: `1px solid ${activeFocusItem.favorite ? "#fcd34d" : focusTheme === "dark" ? "#334155" : "#e2e8f0"}`, borderRadius: 12, background: activeFocusItem.favorite ? "#fffbeb" : (focusTheme === "dark" ? "#0f172a" : "#f8fafc"), color: activeFocusItem.favorite ? "#b45309" : "#64748b", fontSize: "0.78rem", fontWeight: 700, cursor: "pointer", transition: "all 0.15s" }}>
                    {activeFocusItem.favorite ? "★ Wichtig" : "☆ Favorit (S)"}
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Footer nav */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", maxWidth: 800, width: "100%", margin: "0 auto", paddingTop: 16, borderTop: `1px solid ${focusTheme === "dark" ? "#1e293b" : "#f1f5f9"}`, flexWrap: "wrap", gap: 12 }}>
            {showShortcutTip ? (
              <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: "0.68rem", fontWeight: 600, color: "#64748b", background: focusTheme === "dark" ? "#1e293b" : "#f8fafc", border: `1px solid ${focusTheme === "dark" ? "#334155" : "#e2e8f0"}`, padding: "8px 14px", borderRadius: 10 }}>
                <Keyboard size={13} color="#0d9488" />
                {["←", "→", "H", "L", "S"].map((k) => <kbd key={k} className={focusTheme === "dark" ? "dark-keycap" : "keycap"}>{k}</kbd>)}
                <button onClick={() => setShowShortcutTip(false)} style={{ background: "none", border: "none", cursor: "pointer", color: "#94a3b8", lineHeight: 0, marginLeft: 4 }}><X size={12} /></button>
              </div>
            ) : (
              <button onClick={() => setShowShortcutTip(true)} style={{ background: "none", border: "none", cursor: "pointer", fontSize: "0.72rem", fontWeight: 600, color: "#64748b", display: "flex", alignItems: "center", gap: 4 }}>
                <Keyboard size={12} /> Shortcuts
              </button>
            )}

            <div style={{ display: "flex", gap: 8 }}>
              <button onClick={() => { setFocusIndex((p) => (p - 1 + focusList.length) % focusList.length); setFocusRevealDetails(false); }}
                disabled={focusList.length <= 1}
                style={{ padding: "10px 18px", background: focusTheme === "dark" ? "#1e293b" : "#fff", border: `1px solid ${focusTheme === "dark" ? "#334155" : "#e2e8f0"}`, borderRadius: 10, fontSize: "0.78rem", fontWeight: 700, cursor: "pointer", color: focusTheme === "dark" ? "#94a3b8" : "#475569", display: "flex", alignItems: "center", gap: 4 }}>
                <ChevronLeft size={14} /> Zurück
              </button>
              <button onClick={() => { setFocusIndex((p) => (p + 1) % focusList.length); setFocusRevealDetails(false); }}
                disabled={focusList.length <= 1}
                style={{ padding: "10px 18px", background: "linear-gradient(135deg, #0d9488, #0f766e)", border: "none", borderRadius: 10, fontSize: "0.78rem", fontWeight: 700, cursor: "pointer", color: "#fff", display: "flex", alignItems: "center", gap: 4, boxShadow: "0 4px 12px rgba(13,148,136,0.2)" }}>
                Weiter <ChevronRight size={14} />
              </button>
            </div>
          </div>
        </div>
      )}
      {showFocusSetup && (
        <div style={{ position: "fixed", inset: 0, zIndex: 100, display: "flex", alignItems: "center", justifyContent: "center", padding: 20, background: "rgba(15, 23, 42, 0.4)", backdropFilter: "blur(12px)", transition: "all 0.3s" }}>
          <div style={{ width: "100%", maxWidth: 480, border: "1px solid #e2e8f0", borderRadius: 24, padding: "32px 36px", background: "#ffffff", boxShadow: "0 20px 40px rgba(15,23,42,0.1)", position: "relative" }}>
            
            {/* Top accent line */}
            <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 4, background: "linear-gradient(90deg, #0d9488, #14b8a6, #10b981)", borderRadius: "24px 24px 0 0" }} />

            {/* Header */}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div style={{ width: 36, height: 36, borderRadius: 10, background: "linear-gradient(135deg, #0d9488, #0f766e)", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: 800, fontSize: "0.85rem" }}>🎯</div>
                <div>
                  <h3 style={{ fontSize: "1.2rem", fontWeight: 800, letterSpacing: "-0.02em", color: "#0f172a", margin: 0 }}>Fokus-Sitzung vorbereiten</h3>
                  <p style={{ fontSize: "0.75rem", color: "#64748b", margin: "2px 0 0", fontWeight: 500 }}>Wähle deine Vokabel-Lernmethode</p>
                </div>
              </div>
              <button onClick={() => setShowFocusSetup(false)} style={{ background: "none", border: "none", cursor: "pointer", color: "#94a3b8", display: "flex", alignItems: "center" }}>
                <X size={18} />
              </button>
            </div>

            {/* Options Selection */}
            <div style={{ display: "flex", flexDirection: "column", gap: 12, marginBottom: 28 }}>
              {/* Option 1: All */}
              <div onClick={() => setFocusFilter("all")}
                style={{
                  padding: "16px 20px",
                  borderRadius: 16,
                  border: `2px solid ${focusFilter === "all" ? "#0d9488" : "#f1f5f9"}`,
                  background: focusFilter === "all" ? "#f0fdfa" : "#fff",
                  cursor: "pointer",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  transition: "all 0.2s"
                }}>
                <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                  <span style={{ fontSize: "1.4rem" }}>📑</span>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: "0.88rem", color: "#0f172a" }}>Alle Wörter</div>
                    <div style={{ fontSize: "0.72rem", color: "#64748b", marginTop: 2 }}>Derzeit aktive gefilterte Liste</div>
                  </div>
                </div>
                <span style={{ fontSize: "0.75rem", fontWeight: 800, color: focusFilter === "all" ? "#0d9488" : "#64748b", background: focusFilter === "all" ? "#ccfbf1" : "#f1f5f9", padding: "4px 10px", borderRadius: 8 }}>
                  {sortedList.length} Wörter
                </span>
              </div>

              {/* Option 2: Learned Only */}
              <div onClick={() => setFocusFilter("learned")}
                style={{
                  padding: "16px 20px",
                  borderRadius: 16,
                  border: `2px solid ${focusFilter === "learned" ? "#0d9488" : "#f1f5f9"}`,
                  background: focusFilter === "learned" ? "#f0fdfa" : "#fff",
                  cursor: "pointer",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  transition: "all 0.2s"
                }}>
                <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                  <span style={{ fontSize: "1.4rem" }}>✅</span>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: "0.88rem", color: "#0f172a" }}>Nur gelernte Wörter</div>
                    <div style={{ fontSize: "0.72rem", color: "#64748b", marginTop: 2 }}>Bereits als gelernt markiert</div>
                  </div>
                </div>
                <span style={{ fontSize: "0.75rem", fontWeight: 800, color: focusFilter === "learned" ? "#0d9488" : "#64748b", background: focusFilter === "learned" ? "#ccfbf1" : "#f1f5f9", padding: "4px 10px", borderRadius: 8 }}>
                  {sortedList.filter(w => w.learned).length} Wörter
                </span>
              </div>

              {/* Option 3: New Only */}
              <div onClick={() => setFocusFilter("new")}
                style={{
                  padding: "16px 20px",
                  borderRadius: 16,
                  border: `2px solid ${focusFilter === "new" ? "#0d9488" : "#f1f5f9"}`,
                  background: focusFilter === "new" ? "#f0fdfa" : "#fff",
                  cursor: "pointer",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  transition: "all 0.2s"
                }}>
                <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                  <span style={{ fontSize: "1.4rem" }}>✨</span>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: "0.88rem", color: "#0f172a" }}>Nur neue Wörter</div>
                    <div style={{ fontSize: "0.72rem", color: "#64748b", marginTop: 2 }}>Noch nicht gelernt / Neue Begriffe</div>
                  </div>
                </div>
                <span style={{ fontSize: "0.75rem", fontWeight: 800, color: focusFilter === "new" ? "#0d9488" : "#64748b", background: focusFilter === "new" ? "#ccfbf1" : "#f1f5f9", padding: "4px 10px", borderRadius: 8 }}>
                  {sortedList.filter(w => !w.learned).length} Wörter
                </span>
              </div>
            </div>

            {/* Start Button */}
            <div style={{ display: "flex", gap: 12 }}>
              <button onClick={() => setShowFocusSetup(false)}
                style={{ flex: 1, padding: "12px 18px", border: "1px solid #e2e8f0", borderRadius: 12, background: "#fff", color: "#475569", fontSize: "0.82rem", fontWeight: 700, cursor: "pointer" }}>
                Abbrechen
              </button>
              <button
                onClick={() => {
                  const filteredCount = focusFilter === "learned" 
                    ? sortedList.filter(w => w.learned).length 
                    : focusFilter === "new" 
                      ? sortedList.filter(w => !w.learned).length 
                      : sortedList.length;

                  if (filteredCount === 0) {
                    alert("Keine Wörter in dieser Auswahl vorhanden! Bitte wähle eine andere Option.");
                    return;
                  }
                  
                  setShowFocusSetup(false);
                  setFocusIndex(0);
                  setFocusMode(true);
                  savePreference("vocab_focus_mode", true);
                  setFocusRevealDetails(false);
                }}
                style={{ flex: 1.5, padding: "12px 18px", border: "none", borderRadius: 12, background: "linear-gradient(135deg, #0d9488, #0f766e)", color: "#fff", fontSize: "0.82rem", fontWeight: 700, cursor: "pointer", boxShadow: "0 4px 12px rgba(13,148,136,0.2)" }}>
                Starten
              </button>
            </div>

          </div>
        </div>
      )}
    </div>
  );
}
