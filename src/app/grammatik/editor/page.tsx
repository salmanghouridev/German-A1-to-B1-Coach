"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { 
  ArrowLeft, 
  Save, 
  Plus, 
  Trash2, 
  Code, 
  Layout, 
  AlertTriangle, 
  Check, 
  RefreshCw,
  Search,
  BookOpen
} from "lucide-react";
import Header from "@/components/Header";
import styles from "./page.module.css";

interface GrammarExample {
  german: string;
  english: string;
  urdu: string;
}

interface QuizQuestion {
  sentence: string;
  choices: string[];
  correct: string;
  explanation: string;
}

interface GrammarRule {
  id: string;
  title: string;
  level: "A1" | "A2" | "B1";
  category: string;
  formula: string;
  explanation: string;
  urduExplanation: string;
  examples: GrammarExample[];
  quiz?: QuizQuestion[];
}

export default function GrammarEditorPage() {
  const [activeTab, setActiveTab] = useState<"visual" | "raw">("visual");
  const [rules, setRules] = useState<GrammarRule[]>([]);
  const [selectedRuleId, setSelectedRuleId] = useState<string | null>(null);
  
  // Raw JSON state
  const [rawJson, setRawJson] = useState<string>("");
  const [jsonError, setJsonError] = useState<string | null>(null);

  // Search & Filter
  const [searchTerm, setSearchTerm] = useState("");
  const [levelFilter, setLevelFilter] = useState<string>("ALL");

  // Notifications
  const [notification, setNotification] = useState<{
    type: "success" | "error" | "info";
    message: string;
  } | null>(null);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [isProduction, setIsProduction] = useState(false);

  // Load rules from API
  const loadDatabase = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/load-json");
      if (!res.ok) {
        throw new Error(await res.text());
      }
      const data = await res.json();
      setRules(data);
      if (data.length > 0) {
        setSelectedRuleId(data[0].id);
      }
      setRawJson(JSON.stringify(data, null, 2));
      showToast("success", "Grammatik-Daten erfolgreich geladen.");
    } catch (err: any) {
      showToast("error", `Fehler beim Laden: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (typeof window !== "undefined") {
      const isAuth = sessionStorage.getItem("gedit_authenticated") === "true";
      if (!isAuth) {
        window.location.href = "/gedit98";
        return;
      }
      const host = window.location.hostname;
      const isProd = host !== "localhost" && host !== "127.0.0.1";
      setIsProduction(isProd);
    }
    loadDatabase();
  }, []);

  // Show status toasts
  const showToast = (type: "success" | "error" | "info", message: string) => {
    setNotification({ type, message });
    setTimeout(() => {
      setNotification((prev) => (prev?.message === message ? null : prev));
    }, 5000);
  };

  // Sync state between tabs
  const handleTabChange = (tab: "visual" | "raw") => {
    if (tab === "raw") {
      setRawJson(JSON.stringify(rules, null, 2));
      setJsonError(null);
      setActiveTab("raw");
    } else {
      // Validate and parse raw JSON first before switching back
      try {
        const parsed = JSON.parse(rawJson);
        if (!Array.isArray(parsed)) {
          throw new Error("JSON root element must be a list/array");
        }
        setRules(parsed);
        if (parsed.length > 0 && (!selectedRuleId || !parsed.some((r: any) => r.id === selectedRuleId))) {
          setSelectedRuleId(parsed[0].id);
        }
        setJsonError(null);
        setActiveTab("visual");
      } catch (err: any) {
        setJsonError(err.message);
        showToast("error", `Syntax-Fehler im JSON. Umschalten blockiert.`);
      }
    }
  };

  // Save changes to local disk
  const saveToDisk = async (payloadToSave?: GrammarRule[]) => {
    if (isProduction) {
      alert("⚠️ Speicherfehler: Das Schreiben der Syllabus-Daten ist auf dem Live-Server deaktiviert. Änderungen sind nur auf localhost möglich.");
      showToast("error", "Schreibzugriff verweigert: Nur auf localhost erlaubt.");
      return;
    }
    const dataToSave = payloadToSave || rules;
    if (activeTab === "raw") {
      try {
        const parsed = JSON.parse(rawJson);
        if (!Array.isArray(parsed)) {
          throw new Error("JSON root element must be an array");
        }
        setSaving(true);
        const res = await fetch("/api/save-json", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(parsed),
        });
        if (!res.ok) {
          const errMsg = await res.text();
          throw new Error(errMsg);
        }
        setRules(parsed);
        setJsonError(null);
        showToast("success", "Speichern erfolgreich! Datei grammarDatabase.json aktualisiert.");
      } catch (err: any) {
        showToast("error", `Speicherfehler: ${err.message}`);
        setJsonError(err.message);
      } finally {
        setSaving(false);
      }
    } else {
      try {
        setSaving(true);
        const res = await fetch("/api/save-json", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(dataToSave),
        });
        if (!res.ok) {
          const errMsg = await res.text();
          throw new Error(errMsg);
        }
        showToast("success", "Speichern erfolgreich! Datei grammarDatabase.json aktualisiert.");
      } catch (err: any) {
        showToast("error", `Speicherfehler: ${err.message}`);
      } finally {
        setSaving(false);
      }
    }
  };

  // Form Fields updates for selected rule
  const currentRule = rules.find((r) => r.id === selectedRuleId) || null;

  const updateCurrentRuleField = (field: keyof GrammarRule, value: any) => {
    if (!selectedRuleId) return;
    const updated = rules.map((r) => {
      if (r.id === selectedRuleId) {
        return { ...r, [field]: value };
      }
      return r;
    });
    setRules(updated);
  };

  const updateExample = (index: number, field: keyof GrammarExample, value: string) => {
    if (!currentRule) return;
    const updatedExamples = [...currentRule.examples];
    updatedExamples[index] = { ...updatedExamples[index], [field]: value };
    updateCurrentRuleField("examples", updatedExamples);
  };

  const addExample = () => {
    if (!currentRule) return;
    const updatedExamples = [...currentRule.examples, { german: "", english: "", urdu: "" }];
    updateCurrentRuleField("examples", updatedExamples);
  };

  const removeExample = (index: number) => {
    if (!currentRule) return;
    const updatedExamples = currentRule.examples.filter((_, idx) => idx !== index);
    updateCurrentRuleField("examples", updatedExamples);
  };

  // Quiz update handlers
  const currentQuiz = currentRule?.quiz && currentRule.quiz.length > 0
    ? currentRule.quiz[0]
    : { sentence: "", choices: ["", "", "", ""], correct: "", explanation: "" };

  const updateQuizField = (field: keyof QuizQuestion, value: any) => {
    if (!currentRule) return;
    const existingQuiz = currentRule.quiz && currentRule.quiz.length > 0
      ? { ...currentRule.quiz[0] }
      : { sentence: "", choices: ["", "", "", ""], correct: "", explanation: "" };
    
    const updatedQuiz = { ...existingQuiz, [field]: value };
    updateCurrentRuleField("quiz", [updatedQuiz]);
  };

  const updateQuizChoice = (choiceIndex: number, value: string) => {
    if (!currentRule) return;
    const existingQuiz = currentRule.quiz && currentRule.quiz.length > 0
      ? { ...currentRule.quiz[0] }
      : { sentence: "", choices: ["", "", "", ""], correct: "", explanation: "" };
    
    const updatedChoices = [...existingQuiz.choices];
    updatedChoices[choiceIndex] = value;
    const updatedQuiz = { ...existingQuiz, choices: updatedChoices };
    updateCurrentRuleField("quiz", [updatedQuiz]);
  };

  // Rule creation & deletion
  const createNewRule = () => {
    const newId = `topic-${Date.now()}`;
    const newRule: GrammarRule = {
      id: newId,
      title: "Neue Grammatik-Regel",
      level: "A1",
      category: "Neue Kategorie",
      formula: "Struktur-Muster",
      explanation: "<p>Hier kommt die englische Erklärung und HTML Tabelle rein.</p>",
      urduExplanation: "<p>یہاں اردو میں رہنمائی اور ٹیبل درج کریں۔</p>",
      examples: [
        { german: "Beispielsatz", english: "Example sentence", urdu: "مثال کا جملہ" }
      ]
    };
    const newRules = [newRule, ...rules];
    setRules(newRules);
    setSelectedRuleId(newId);
    showToast("info", "Neue Regel erstellt. Änderungen müssen noch auf Platte gespeichert werden.");
  };

  const deleteRule = (ruleId: string) => {
    if (!confirm("Möchten Sie diese Grammatikregel wirklich löschen?")) return;
    const nextRules = rules.filter((r) => r.id !== ruleId);
    setRules(nextRules);
    if (nextRules.length > 0) {
      setSelectedRuleId(nextRules[0].id);
    } else {
      setSelectedRuleId(null);
    }
    showToast("info", "Regel gelöscht. Vergessen Sie nicht, auf Platte zu speichern.");
  };

  // Prettify JSON string
  const formatRawJson = () => {
    try {
      const parsed = JSON.parse(rawJson);
      setRawJson(JSON.stringify(parsed, null, 2));
      setJsonError(null);
      showToast("success", "JSON erfolgreich formatiert.");
    } catch (err: any) {
      setJsonError(err.message);
      showToast("error", "Formatieren fehlgeschlagen: Ungültiges JSON.");
    }
  };

  // Filter sidebar rules list
  const filteredSidebarRules = rules.filter((r) => {
    const matchesLevel = levelFilter === "ALL" || r.level === levelFilter;
    const matchesSearch = 
      r.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
      r.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      r.category.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesLevel && matchesSearch;
  });

  return (
    <div className={styles.container}>
      <Header />

      <main className={styles.main}>
        {/* Editor Page Title Section */}
        <section className={styles.pageHeader}>
          <div className={styles.titleArea}>
            <div className={styles.breadcrumbs}>
              <Link href="/grammatik" className={styles.breadcrumbLink}>Grammatik-Akademie</Link>
              <span>/</span>
              <span className={styles.breadcrumbCurrent}>JSON Editor & Dashboard</span>
            </div>
            <h1 className={styles.title}>
              Syllabus-Editor <span>(Localhost Only)</span>
            </h1>
            <p className={styles.subtitle}>
              Lade, bearbeite und validiere die Grammatikdaten direkt auf deinem Server-Speicher.
            </p>
          </div>
          
          <div className={styles.actionButtons}>
            <Link href="/grammatik">
              <button className={styles.backBtn}>
                <ArrowLeft size={16} /> Zurück zur Akademie
              </button>
            </Link>
            
            <button 
              className={styles.saveBtn} 
              onClick={() => saveToDisk()} 
              disabled={saving || loading}
              style={isProduction ? { opacity: 0.6, cursor: "not-allowed", background: "var(--accent-red)", borderColor: "var(--accent-red)", color: "#fff" } : undefined}
            >
              <Save size={16} /> {isProduction ? "Speichern gesperrt (Live)" : (saving ? "Speichert..." : "Auf Platte Speichern")}
            </button>
          </div>
        </section>

        {isProduction && (
          <div style={{ 
            background: "rgba(244, 63, 94, 0.1)", 
            border: "1px solid rgba(244, 63, 94, 0.3)", 
            borderRadius: "12px", 
            padding: "16px", 
            marginBottom: "24px", 
            display: "flex", 
            alignItems: "center", 
            gap: "16px" 
          }}>
            <AlertTriangle size={24} style={{ color: "var(--accent-red)", flexShrink: 0 }} />
            <div>
              <h4 style={{ color: "var(--accent-red)", fontWeight: 700, fontSize: "0.95rem", margin: "0 0 4px 0" }}>Produktionsmodus aktiv (Speichern deaktiviert)</h4>
              <p style={{ color: "var(--text-secondary)", fontSize: "0.85rem", margin: 0 }}>
                Sie greifen auf den Syllabus-Editor über ein Live-System zu. Das Speichern geänderter Grammatikdaten direkt auf den Server-Speicher ist aus Sicherheitsgründen deaktiviert. Bitte bearbeiten Sie die Dateien lokal.
              </p>
            </div>
          </div>
        )}

        {/* Status Notification Toast */}
        {notification && (
          <div className={`${styles.toast} ${styles[notification.type]}`}>
            {notification.type === "success" && <Check size={18} />}
            {notification.type === "error" && <AlertTriangle size={18} />}
            <span>{notification.message}</span>
          </div>
        )}

        {/* Tab Selection */}
        <div className={styles.tabsRow}>
          <button
            className={`${styles.tabBtn} ${activeTab === "visual" ? styles.activeTabBtn : ""}`}
            onClick={() => handleTabChange("visual")}
            disabled={loading}
          >
            <Layout size={16} /> Visuelles Dashboard (Form-Editor)
          </button>
          <button
            className={`${styles.tabBtn} ${activeTab === "raw" ? styles.activeTabBtn : ""}`}
            onClick={() => handleTabChange("raw")}
            disabled={loading}
          >
            <Code size={16} /> Raw JSON Quellcode-Editor
          </button>
        </div>

        {loading ? (
          <div className={styles.loadingBox}>
            <RefreshCw className={styles.spinner} />
            <p>Lade grammarDatabase.json vom Server...</p>
          </div>
        ) : activeTab === "visual" ? (
          /* VISUAL FORM EDITOR LAYOUT */
          <div className={styles.editorWorkspace}>
            
            {/* Sidebar with search and rules list */}
            <aside className={styles.sidebar}>
              <div className={styles.searchBox}>
                <Search size={16} className={styles.searchIcon} />
                <input
                  type="text"
                  placeholder="Thema suchen..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className={styles.sidebarSearchInput}
                />
              </div>

              <div className={styles.levelFilterRow}>
                {["ALL", "A1", "A2", "B1"].map((lvl) => (
                  <button
                    key={lvl}
                    className={`${styles.levelFilterBtn} ${levelFilter === lvl ? styles.levelFilterBtnActive : ""}`}
                    onClick={() => setLevelFilter(lvl)}
                  >
                    {lvl}
                  </button>
                ))}
              </div>

              <button className={styles.addRuleBtn} onClick={createNewRule}>
                <Plus size={16} /> Neues Thema anlegen
              </button>

              <div className={styles.rulesList}>
                {filteredSidebarRules.map((rule) => (
                  <div
                    key={rule.id}
                    className={`${styles.sidebarItem} ${selectedRuleId === rule.id ? styles.sidebarItemActive : ""}`}
                    onClick={() => setSelectedRuleId(rule.id)}
                  >
                    <div className={styles.sidebarItemMeta}>
                      <span className={`${styles.levelBadge} ${styles["level" + rule.level]}`}>
                        {rule.level}
                      </span>
                      <span className={styles.sidebarRuleId}>{rule.id}</span>
                    </div>
                    <span className={styles.sidebarItemTitle}>{rule.title}</span>
                  </div>
                ))}
                {filteredSidebarRules.length === 0 && (
                  <div className={styles.emptySidebar}>Keine Regeln entsprechen dem Filter.</div>
                )}
              </div>
            </aside>

            {/* Main Form Fields Panel */}
            <section className={styles.formPanel}>
              {currentRule ? (
                <div className={styles.formContent}>
                  <div className={styles.formGridHeader}>
                    <h2>Themen-Details bearbeiten: <span className={styles.activeIdHighlight}>{currentRule.id}</span></h2>
                    <button 
                      className={styles.deleteRuleBtn}
                      onClick={() => deleteRule(currentRule.id)}
                      title="Dieses Thema permanent löschen"
                    >
                      <Trash2 size={16} /> Thema löschen
                    </button>
                  </div>

                  <div className={styles.fieldGroupRow}>
                    <div className={styles.formField}>
                      <label>Eindeutige ID (z.B. topic-33)</label>
                      <input
                        type="text"
                        value={currentRule.id}
                        onChange={(e) => updateCurrentRuleField("id", e.target.value)}
                        placeholder="topic-number"
                      />
                    </div>

                    <div className={styles.formField}>
                      <label>Niveau / Level</label>
                      <select
                        value={currentRule.level}
                        onChange={(e) => updateCurrentRuleField("level", e.target.value as any)}
                      >
                        <option value="A1">A1 Niveau</option>
                        <option value="A2">A2 Niveau</option>
                        <option value="B1">B1 Niveau</option>
                      </select>
                    </div>
                  </div>

                  <div className={styles.fieldGroupRow}>
                    <div className={styles.formField}>
                      <label>Titel (Title)</label>
                      <input
                        type="text"
                        value={currentRule.title}
                        onChange={(e) => updateCurrentRuleField("title", e.target.value)}
                        placeholder="Z.B. 1. Nouns & Articles..."
                      />
                    </div>

                    <div className={styles.formField}>
                      <label>Kategorie (Category)</label>
                      <input
                        type="text"
                        value={currentRule.category}
                        onChange={(e) => updateCurrentRuleField("category", e.target.value)}
                        placeholder="Z.B. Nouns, Verbs, Satzbau"
                      />
                    </div>
                  </div>

                  <div className={styles.formField}>
                    <label>Struktur-Formel (Formula representation)</label>
                    <input
                      type="text"
                      className={styles.formulaInput}
                      value={currentRule.formula}
                      onChange={(e) => updateCurrentRuleField("formula", e.target.value)}
                      placeholder="Z.B. der / die / das..."
                    />
                  </div>

                  {/* HTML English Explanation Field */}
                  <div className={styles.formField}>
                    <label>Deutscher Grammatik-Tipp (Englische Erklärungen, HTML erlaubt)</label>
                    <textarea
                      rows={8}
                      value={currentRule.explanation}
                      onChange={(e) => updateCurrentRuleField("explanation", e.target.value)}
                      placeholder="Deutscher Grammatik-Tipp..."
                    />
                    
                    {/* Visual HTML Sandbox Preview */}
                    <div className={styles.previewBox}>
                      <span className={styles.previewLabel}><BookOpen size={12} /> Live Preview (Vorschau)</span>
                      <div 
                        className={styles.previewContent}
                        dangerouslySetInnerHTML={{ __html: currentRule.explanation || "<i>Keine Erklärung vorhanden.</i>" }}
                      />
                    </div>
                  </div>

                  {/* HTML Urdu Explanation Field */}
                  <div className={styles.formField}>
                    <label>🇵🇰 اردو میں رہنمائی (Urdu Guide, HTML allowed, RTL input)</label>
                    <textarea
                      rows={8}
                      value={currentRule.urduExplanation}
                      onChange={(e) => updateCurrentRuleField("urduExplanation", e.target.value)}
                      dir="rtl"
                      className={styles.urduTextarea}
                      placeholder="یہاں اردو وضاحت ٹائپ کریں..."
                    />
                    
                    {/* Visual HTML Sandbox Preview */}
                    <div className={styles.previewBox} dir="rtl">
                      <span className={styles.previewLabel} style={{ textAlign: "right" }}><BookOpen size={12} /> اردو لائیو پیش نظارہ (Urdu Preview)</span>
                      <div 
                        className={styles.previewContent}
                        style={{ textAlign: "right" }}
                        dangerouslySetInnerHTML={{ __html: currentRule.urduExplanation || "<i>کوئی اردو گائیڈ دستیاب نہیں ہے۔</i>" }}
                      />
                    </div>
                  </div>

                  {/* Examples Section */}
                  <div className={styles.examplesSection}>
                    <div className={styles.examplesSectionHeader}>
                      <h3>📝 Beispielsätze zum Üben (Interactive Translation Examples)</h3>
                      <button className={styles.addExampleBtn} onClick={addExample}>
                        <Plus size={14} /> Beispielsatz hinzufügen
                      </button>
                    </div>

                    <div className={styles.examplesList}>
                      {currentRule.examples.map((ex, idx) => (
                        <div key={idx} className={styles.exampleRowEditCard}>
                          <div className={styles.exampleRowEditCardHeader}>
                            <span>Satz #{idx + 1}</span>
                            <button 
                              className={styles.removeExampleBtn}
                              onClick={() => removeExample(idx)}
                              title="Diesen Satz entfernen"
                            >
                              <Trash2 size={14} /> Entfernen
                            </button>
                          </div>
                          
                          <div className={styles.exampleRowEditInputs}>
                            <div className={styles.exampleInputField}>
                              <label>Deutsch (German)</label>
                              <input
                                type="text"
                                value={ex.german}
                                onChange={(e) => updateExample(idx, "german", e.target.value)}
                                placeholder="Z.B. Der Hund schläft."
                              />
                            </div>
                            <div className={styles.exampleInputField}>
                              <label>English</label>
                              <input
                                type="text"
                                value={ex.english}
                                onChange={(e) => updateExample(idx, "english", e.target.value)}
                                placeholder="Z.B. The dog sleeps."
                              />
                            </div>
                            <div className={styles.exampleInputField} dir="rtl">
                              <label style={{ textAlign: "right" }}>اردو (Urdu)</label>
                              <input
                                type="text"
                                style={{ textAlign: "right" }}
                                value={ex.urdu}
                                onChange={(e) => updateExample(idx, "urdu", e.target.value)}
                                placeholder="کتا سو رہا ہے۔"
                              />
                            </div>
                          </div>
                        </div>
                      ))}
                      {currentRule.examples.length === 0 && (
                        <div className={styles.noExamplesWarning}>Keine Beispielsätze angelegt. Bitte fügen Sie mindestens einen hinzu!</div>
                      )}
                    </div>
                  </div>

                  {/* Quiz Section */}
                  <div className={styles.examplesSection} style={{ borderTop: "1px solid var(--border-color)", paddingTop: "20px", marginTop: "20px" }}>
                    <div className={styles.examplesSectionHeader}>
                      <h3>🎯 Lektions-Kurztest (Focus Mode Quiz Question)</h3>
                    </div>

                    <div className={styles.formContent} style={{ gap: "14px", marginTop: "10px" }}>
                      <div className={styles.formField}>
                        <label>Satz mit Lücke (Sentence with Blank, insert &quot;___&quot; where option goes)</label>
                        <input
                          type="text"
                          value={currentQuiz.sentence}
                          onChange={(e) => updateQuizField("sentence", e.target.value)}
                          placeholder="Ich kaufe ___ Tisch (m)."
                        />
                      </div>

                      <div className={styles.fieldGroupRow}>
                        <div className={styles.formField}>
                          <label>Option A (Index 0)</label>
                          <input
                            type="text"
                            value={currentQuiz.choices[0] || ""}
                            onChange={(e) => updateQuizChoice(0, e.target.value)}
                            placeholder="der"
                          />
                        </div>
                        <div className={styles.formField}>
                          <label>Option B (Index 1)</label>
                          <input
                            type="text"
                            value={currentQuiz.choices[1] || ""}
                            onChange={(e) => updateQuizChoice(1, e.target.value)}
                            placeholder="den"
                          />
                        </div>
                      </div>

                      <div className={styles.fieldGroupRow}>
                        <div className={styles.formField}>
                          <label>Option C (Index 2)</label>
                          <input
                            type="text"
                            value={currentQuiz.choices[2] || ""}
                            onChange={(e) => updateQuizChoice(2, e.target.value)}
                            placeholder="dem"
                          />
                        </div>
                        <div className={styles.formField}>
                          <label>Option D (Index 3)</label>
                          <input
                            type="text"
                            value={currentQuiz.choices[3] || ""}
                            onChange={(e) => updateQuizChoice(3, e.target.value)}
                            placeholder="des"
                          />
                        </div>
                      </div>

                      <div className={styles.formField}>
                        <label>Richtige Antwort (Correct Choice value)</label>
                        <select
                          value={currentQuiz.correct}
                          onChange={(e) => updateQuizField("correct", e.target.value)}
                        >
                          <option value="">-- Wählen Sie die korrekte Option --</option>
                          {currentQuiz.choices.filter(Boolean).map((choice) => (
                            <option key={choice} value={choice}>{choice}</option>
                          ))}
                        </select>
                      </div>

                      <div className={styles.formField}>
                        <label>Erklärung der Antwort (Grammar Explanation why this option is correct)</label>
                        <textarea
                          rows={3}
                          value={currentQuiz.explanation}
                          onChange={(e) => updateQuizField("explanation", e.target.value)}
                          placeholder="Z.B. Tisch ist maskulin. Das Verb 'kaufen' verlangt Akkusativ..."
                        />
                      </div>
                    </div>
                  </div>

                </div>
              ) : (
                <div className={styles.emptyForm}>
                  <p>Bitte wählen Sie links eine Grammatikregel aus oder legen Sie ein neues Thema an.</p>
                </div>
              )}
            </section>

          </div>
        ) : (
          /* RAW JSON SOURCE TEXTAREA EDITOR */
          <div className={styles.rawJsonEditorWorkspace}>
            <div className={styles.rawEditorHeader}>
              <div className={styles.rawEditorHeaderMeta}>
                <h3>grammarDatabase.json direkt bearbeiten</h3>
                <span className={styles.rawWarningBadge}>
                  <AlertTriangle size={14} /> Achtung: Format-Syntaxfehler verhindern das Abspeichern.
                </span>
              </div>
              <div className={styles.rawActions}>
                <button className={styles.formatBtn} onClick={formatRawJson}>
                  Format / JSON Prettify
                </button>
              </div>
            </div>

            {jsonError && (
              <div className={styles.jsonSyntaxErrorBox}>
                <AlertTriangle size={18} />
                <div>
                  <strong>JSON Syntax-Fehler gefunden:</strong>
                  <pre>{jsonError}</pre>
                </div>
              </div>
            )}

            <div className={styles.rawTextareaContainer}>
              <textarea
                value={rawJson}
                onChange={(e) => {
                  setRawJson(e.target.value);
                  try {
                    JSON.parse(e.target.value);
                    setJsonError(null);
                  } catch (err: any) {
                    setJsonError(err.message);
                  }
                }}
                className={styles.rawTextarea}
                spellCheck="false"
                rows={30}
              />
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
