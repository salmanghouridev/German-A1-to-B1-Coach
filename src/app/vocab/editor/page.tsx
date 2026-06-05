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
  Volume2
} from "lucide-react";
import Header from "@/components/Header";
import styles from "./page.module.css";

type VocabRecord = Record<string, [string, string, string, string, string?]>;

interface FormFields {
  word: string;
  english: string;
  urdu: string;
  type: string;
  sentence: string;
  image: string;
}

export default function VocabEditorPage() {
  const [activeTab, setActiveTab] = useState<"visual" | "raw">("visual");
  const [vocab, setVocab] = useState<VocabRecord>({});
  const [selectedWord, setSelectedWord] = useState<string | null>(null);
  
  // Fields state for the currently active editing word
  const [formFields, setFormFields] = useState<FormFields | null>(null);

  // Raw JSON state
  const [rawJson, setRawJson] = useState<string>("");
  const [jsonError, setJsonError] = useState<string | null>(null);

  // Search & Filter
  const [searchTerm, setSearchTerm] = useState("");
  const [typeFilter, setTypeFilter] = useState<string>("ALL");

  // Notifications
  const [notification, setNotification] = useState<{
    type: "success" | "error" | "info";
    message: string;
  } | null>(null);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [isProduction, setIsProduction] = useState(false);

  // Load vocabulary from API
  const loadDatabase = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/load-vocab");
      if (!res.ok) {
        throw new Error(await res.text());
      }
      const data = await res.json();
      setVocab(data);
      
      const keys = Object.keys(data).sort((a, b) => a.localeCompare(b));
      if (keys.length > 0) {
        selectWordItem(keys[0], data);
      }
      
      setRawJson(JSON.stringify(data, null, 2));
      showToast("success", "Vokabel-Daten erfolgreich geladen.");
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

  // Set the selected word in state and forms
  const selectWordItem = (word: string, currentVocab = vocab) => {
    setSelectedWord(word);
    const item = currentVocab[word];
    if (item) {
      setFormFields({
        word: word,
        english: item[0],
        urdu: item[1],
        type: item[2],
        sentence: item[3],
        image: item[4] || "",
      });
    } else {
      setFormFields(null);
    }
  };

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
      // Sync visual changes to raw string
      setRawJson(JSON.stringify(vocab, null, 2));
      setJsonError(null);
      setActiveTab("raw");
    } else {
      // Validate and parse raw JSON first before switching back
      try {
        const parsed = JSON.parse(rawJson);
        if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
          throw new Error("JSON root element must be a key-value object");
        }
        setVocab(parsed);
        const keys = Object.keys(parsed).sort((a, b) => a.localeCompare(b));
        if (keys.length > 0) {
          if (!selectedWord || !parsed[selectedWord]) {
            selectWordItem(keys[0], parsed);
          } else {
            selectWordItem(selectedWord, parsed);
          }
        } else {
          setSelectedWord(null);
          setFormFields(null);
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
  const saveToDisk = async (payloadToSave?: VocabRecord) => {
    if (isProduction) {
      alert("⚠️ Speicherfehler: Das Schreiben der Vokabel-Daten ist auf dem Live-Server deaktiviert. Änderungen sind nur auf localhost möglich.");
      showToast("error", "Schreibzugriff verweigert: Nur auf localhost erlaubt.");
      return;
    }
    const dataToSave = payloadToSave || vocab;
    
    if (activeTab === "raw") {
      try {
        const parsed = JSON.parse(rawJson);
        if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
          throw new Error("JSON root element must be a key-value object");
        }
        setSaving(true);
        const res = await fetch("/api/save-vocab", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(parsed),
        });
        if (!res.ok) {
          const errMsg = await res.text();
          throw new Error(errMsg);
        }
        setVocab(parsed);
        setJsonError(null);
        showToast("success", "Speichern erfolgreich! Datei vocab.json aktualisiert.");
      } catch (err: any) {
        showToast("error", `Speicherfehler: ${err.message}`);
        setJsonError(err.message);
      } finally {
        setSaving(false);
      }
    } else {
      try {
        setSaving(true);
        const res = await fetch("/api/save-vocab", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(dataToSave),
        });
        if (!res.ok) {
          const errMsg = await res.text();
          throw new Error(errMsg);
        }
        showToast("success", "Speichern erfolgreich! Datei vocab.json aktualisiert.");
      } catch (err: any) {
        showToast("error", `Speicherfehler: ${err.message}`);
      } finally {
        setSaving(false);
      }
    }
  };

  // Form Fields updates for selected vocabulary key
  const handleUpdateFormField = (field: keyof FormFields, value: string) => {
    if (!formFields) return;
    const nextFields = { ...formFields, [field]: value };
    setFormFields(nextFields);

    // Live update the vocab list in memory (without writing to disk yet)
    if (selectedWord) {
      const updatedVocab = { ...vocab };
      
      // If the German word itself is changed, we delete the old key and create the new key
      if (field === "word") {
        const newKey = value.trim();
        if (newKey && newKey !== selectedWord) {
          // Temporarily swap key
          updatedVocab[newKey] = [
            nextFields.english,
            nextFields.urdu,
            nextFields.type,
            nextFields.sentence,
            nextFields.image || ""
          ] as [string, string, string, string, string?];
          delete updatedVocab[selectedWord];
          setSelectedWord(newKey);
        }
      } else {
        updatedVocab[selectedWord] = [
          field === "english" ? value : nextFields.english,
          field === "urdu" ? value : nextFields.urdu,
          field === "type" ? value : nextFields.type,
          field === "sentence" ? value : nextFields.sentence,
          field === "image" ? value : nextFields.image,
        ] as [string, string, string, string, string?];
      }
      setVocab(updatedVocab);
    }
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (isProduction) {
      alert("⚠️ Bildupload ist auf dem Live-Server deaktiviert. Sie können Bilder nur hochladen, wenn Sie die Anwendung lokal ausführen.");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);

    setUploading(true);
    try {
      const res = await fetch("/api/upload-image", {
        method: "POST",
        body: formData,
      });

      if (!res.ok) {
        const errText = await res.text();
        throw new Error(errText || "Upload failed");
      }

      const data = await res.json();
      if (data.success && data.imageUrl) {
        handleUpdateFormField("image", data.imageUrl);
        showToast("success", `Bild erfolgreich hochgeladen: ${data.imageUrl}`);
      } else {
        throw new Error("Fehlerhafter Response vom Server");
      }
    } catch (err: any) {
      showToast("error", `Fehler beim Hochladen: ${err.message}`);
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  };

  const handlePaste = async (e: React.ClipboardEvent<HTMLDivElement>) => {
    const file = e.clipboardData.files?.[0];
    if (!file || !file.type.startsWith("image/")) return;

    // Prevent default browser action for image pasting
    e.preventDefault();

    if (isProduction) {
      alert("⚠️ Paste-Upload ist auf dem Live-Server deaktiviert. Sie können Bilder nur hochladen/einfügen, wenn Sie die Anwendung lokal ausführen.");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);

    setUploading(true);
    try {
      const res = await fetch("/api/upload-image", {
        method: "POST",
        body: formData,
      });

      if (!res.ok) {
        const errText = await res.text();
        throw new Error(errText || "Upload failed");
      }

      const data = await res.json();
      if (data.success && data.imageUrl) {
        handleUpdateFormField("image", data.imageUrl);
        showToast("success", `Bild erfolgreich aus Zwischenablage hochgeladen: ${data.imageUrl}`);
      } else {
        throw new Error("Fehlerhafter Response vom Server");
      }
    } catch (err: any) {
      showToast("error", `Clipboard-Upload fehlgeschlagen: ${err.message}`);
    } finally {
      setUploading(false);
    }
  };

  // Add / Delete Vocabulary entries
  const createNewWord = () => {
    const defaultWord = "neues Wort";
    let newWord = defaultWord;
    let idx = 1;
    while (vocab[newWord]) {
      newWord = `${defaultWord} ${idx}`;
      idx++;
    }

    const updatedVocab: VocabRecord = {
      [newWord]: ["new word", "نیا لفظ", "Noun", "Beispielsatz (English explanation)", ""] as [string, string, string, string, string?],
      ...vocab
    };
    setVocab(updatedVocab);
    selectWordItem(newWord, updatedVocab);
    showToast("info", "Neue Vokabel angelegt. Vergessen Sie nicht, auf Platte zu speichern.");
  };

  const deleteWord = (wordToDelete: string) => {
    if (!confirm(`Möchten Sie das Wort "${wordToDelete}" wirklich löschen?`)) return;
    const updatedVocab = { ...vocab };
    delete updatedVocab[wordToDelete];
    setVocab(updatedVocab);

    const keys = Object.keys(updatedVocab).sort((a, b) => a.localeCompare(b));
    if (keys.length > 0) {
      selectWordItem(keys[0], updatedVocab);
    } else {
      setSelectedWord(null);
      setFormFields(null);
    }
    showToast("info", `Wort "${wordToDelete}" gelöscht. Auf Platte speichern zum Bestätigen.`);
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

  // Text synthesis read aloud
  const speakWord = (w: string) => {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const cleanWord = w.replace(/^(der|die|das)\s+/i, "");
      const u = new SpeechSynthesisUtterance(cleanWord);
      u.lang = "de-DE";
      u.rate = 0.82;
      window.speechSynthesis.speak(u);
    }
  };

  // Helper parsing for live preview matching standard vocab list style
  const getPreviewItem = () => {
    if (!formFields) return null;
    let german = formFields.word;
    let article: "der" | "die" | "das" | undefined = undefined;
    let plural = "";
    
    if (german.startsWith("der ")) { article = "der"; german = german.substring(4); }
    else if (german.startsWith("die ")) { article = "die"; german = german.substring(4); }
    else if (german.startsWith("das ")) { article = "das"; german = german.substring(4); }
    
    const commaIdx = german.indexOf(",");
    if (commaIdx !== -1) {
      plural = german.substring(commaIdx + 1).trim();
      german = german.substring(0, commaIdx).trim();
    }

    let sentenceDe = formFields.sentence;
    let sentenceEn = "";
    const parenStart = formFields.sentence.indexOf("(");
    const parenEnd = formFields.sentence.indexOf(")");
    if (parenStart !== -1 && parenEnd !== -1 && parenEnd > parenStart) {
      sentenceDe = formFields.sentence.substring(0, parenStart).trim();
      sentenceEn = formFields.sentence.substring(parenStart + 1, parenEnd).trim();
    }

    return { german, article, plural, sentenceDe, sentenceEn, image: formFields.image };
  };

  const previewItem = getPreviewItem();

  // Filter sidebar vocabulary keys list
  const filteredSidebarKeys = Object.keys(vocab)
    .filter((key) => {
      const item = vocab[key];
      const matchesSearch = 
        key.toLowerCase().includes(searchTerm.toLowerCase()) || 
        item[0].toLowerCase().includes(searchTerm.toLowerCase()) || 
        item[1].includes(searchTerm);
        
      const matchesType = typeFilter === "ALL" || item[2].toLowerCase() === typeFilter.toLowerCase();
      
      return matchesSearch && matchesType;
    })
    .sort((a, b) => a.localeCompare(b));

  return (
    <div className={styles.container}>
      <Header />

      <main className={styles.main}>
        {/* Editor Page Title Section */}
        <section className={styles.pageHeader}>
          <div className={styles.titleArea}>
            <div className={styles.breadcrumbs}>
              <Link href="/vocab" className={styles.breadcrumbLink}>Vokabel-Trainer</Link>
              <span>/</span>
              <span className={styles.breadcrumbCurrent}>Vocab Editor & Dashboard</span>
            </div>
            <h1 className={styles.title}>
              Vokabel-Editor <span>(Localhost Only)</span>
            </h1>
            <p className={styles.subtitle}>
              Lade und pflege deinen B1 Vokabelbestand directly on your local file system storage.
            </p>
          </div>
          
          <div className={styles.actionButtons}>
            <Link href="/vocab">
              <button className={styles.backBtn}>
                <ArrowLeft size={16} /> Zurück zum Trainer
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
                Sie greifen auf den Vokabel-Editor über ein Live-System zu. Das Speichern geänderter Vokabeldaten direkt auf den Server-Speicher ist aus Sicherheitsgründen deaktiviert. Bitte bearbeiten Sie die Dateien lokal.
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
            <p>Lade vocab.json vom Server...</p>
          </div>
        ) : activeTab === "visual" ? (
          /* VISUAL FORM EDITOR LAYOUT */
          <div className={styles.editorWorkspace}>
            
            {/* Sidebar with search and vocab keys */}
            <aside className={styles.sidebar}>
              <div className={styles.searchBox}>
                <Search size={16} className={styles.searchIcon} />
                <input
                  type="text"
                  placeholder="Wort suchen..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className={styles.sidebarSearchInput}
                />
              </div>

              <div className={styles.filterRow}>
                <select 
                  value={typeFilter} 
                  onChange={(e) => setTypeFilter(e.target.value)}
                  className={styles.typeSelectFilter}
                >
                  <option value="ALL">Alle Wortarten</option>
                  <option value="Noun">Nomen (Noun)</option>
                  <option value="Verb">Verben (Verb)</option>
                  <option value="Adjective">Adjektive (Adjective)</option>
                  <option value="Adverb">Adverben (Adverb)</option>
                  <option value="Preposition">Präpositionen</option>
                  <option value="Conjunction">Konjunktionen</option>
                  <option value="Phrase">Redewendungen (Phrase)</option>
                </select>
              </div>

              <button className={styles.addRuleBtn} onClick={createNewWord}>
                <Plus size={16} /> Neue Vokabel anlegen
              </button>

              <div className={styles.vocabKeysList}>
                {filteredSidebarKeys.map((key) => {
                  const item = vocab[key];
                  const keyType = item ? item[2] : "";
                  return (
                    <div
                      key={key}
                      className={`${styles.sidebarItem} ${selectedWord === key ? styles.sidebarItemActive : ""}`}
                      onClick={() => selectWordItem(key)}
                    >
                      <div className={styles.sidebarItemMeta}>
                        <span className={styles.sidebarItemWordType}>{keyType || "other"}</span>
                      </div>
                      <span className={styles.sidebarItemTitle}>{key}</span>
                    </div>
                  );
                })}
                {filteredSidebarKeys.length === 0 && (
                  <div className={styles.emptySidebar}>Keine Wörter entsprechen dem Filter.</div>
                )}
              </div>
            </aside>

            {/* Main Form Fields Panel */}
            <section className={styles.formPanel}>
              {formFields && selectedWord ? (
                <div className={styles.formContent} onPaste={handlePaste}>
                  
                  <div className={styles.formGridHeader}>
                    <h2>Vokabel Details bearbeiten</h2>
                    <button 
                      className={styles.deleteRuleBtn}
                      onClick={() => deleteWord(selectedWord)}
                      title="Diese Vokabel permanent löschen"
                    >
                      <Trash2 size={16} /> Wort löschen
                    </button>
                  </div>

                  {/* German Word (Key) */}
                  <div className={styles.formField}>
                    <label>Deutsches Wort (inkl. Artikel / Pluralzweitform z.B. &quot;der Abend, -e&quot;)</label>
                    <input
                      type="text"
                      value={formFields.word}
                      onChange={(e) => handleUpdateFormField("word", e.target.value)}
                      placeholder="der Abend, -e"
                    />
                  </div>

                  <div className={styles.fieldGroupRow}>
                    {/* English translation */}
                    <div className={styles.formField}>
                      <label>Englische Übersetzung (English)</label>
                      <input
                        type="text"
                        value={formFields.english}
                        onChange={(e) => handleUpdateFormField("english", e.target.value)}
                        placeholder="evening"
                      />
                    </div>

                    {/* Word Type */}
                    <div className={styles.formField}>
                      <label>Wortart (Part of Speech)</label>
                      <input
                        type="text"
                        value={formFields.type}
                        onChange={(e) => handleUpdateFormField("type", e.target.value)}
                        placeholder="Noun, Verb, Adjective, Phrase..."
                        list="word-types"
                      />
                      <datalist id="word-types">
                        <option value="Noun" />
                        <option value="Verb" />
                        <option value="Adjective" />
                        <option value="Adverb" />
                        <option value="Preposition" />
                        <option value="Conjunction" />
                        <option value="Phrase" />
                        <option value="Numeral" />
                      </datalist>
                    </div>
                  </div>

                  {/* Urdu Translation */}
                  <div className={styles.formField}>
                    <label>🇵🇰 اردو ترجمہ (Urdu translation, RTL layout)</label>
                    <input
                      type="text"
                      value={formFields.urdu}
                      onChange={(e) => handleUpdateFormField("urdu", e.target.value)}
                      placeholder="شام"
                      dir="rtl"
                      className={styles.urduInput}
                    />
                  </div>

                  {/* Example Sentence */}
                  <div className={styles.formField}>
                    <label>Beispielsatz mit englischer Übersetzung in Klammern</label>
                    <textarea
                      rows={4}
                      value={formFields.sentence}
                      onChange={(e) => handleUpdateFormField("sentence", e.target.value)}
                      placeholder="Am Abend trinke ich gerne Tee. (In the evening I like to drink tea.)"
                    />
                  </div>

                  {/* Vocabulary Image Option */}
                  <div className={styles.formField}>
                    <label>🖼️ Bild-Optionen (Optional)</label>
                    <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
                      <input
                        type="text"
                        value={formFields.image}
                        onChange={(e) => handleUpdateFormField("image", e.target.value)}
                        placeholder="https://images.unsplash.com/... oder hochgeladener Pfad"
                        style={{ flex: 1 }}
                      />
                      
                      <div style={{ position: "relative" }}>
                        <button
                          type="button"
                          onClick={() => document.getElementById("vocab-image-uploader")?.click()}
                          className={styles.formatBtn}
                          style={{ margin: 0, padding: "10px 16px", whiteSpace: "nowrap", opacity: isProduction ? 0.5 : 1, cursor: isProduction ? "not-allowed" : "pointer" }}
                          disabled={uploading || isProduction}
                        >
                          {uploading ? "Wird hochgeladen..." : "Datei hochladen 📤"}
                        </button>
                        <input
                          type="file"
                          id="vocab-image-uploader"
                          accept="image/*"
                          style={{ display: "none" }}
                          onChange={handleImageUpload}
                          disabled={isProduction}
                        />
                      </div>
                    </div>
                    {isProduction && (
                      <span style={{ fontSize: "0.75rem", color: "var(--accent-red)", marginTop: "4px", display: "block" }}>
                        ⚠️ Bildupload ist auf dem Live-Server deaktiviert.
                      </span>
                    )}
                  </div>

                  {/* Vokabel Card Live Preview Mockup */}
                  {previewItem && (
                    <div className={styles.vocabPreviewContainer}>
                      <span className={styles.previewTitle}>Live Preview (Vokabel Trainer Stil)</span>
                      
                      <div className={styles.vocabMockRow}>
                        <div className={styles.mockGermanCell}>
                          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                            {formFields.image && (
                              <div style={{ width: 24, height: 24, borderRadius: 4, overflow: "hidden", border: "1px solid var(--border-color)", flexShrink: 0, background: "#fff", display: "flex", alignItems: "center", justifyContent: "center" }}>
                                <img src={formFields.image} alt={previewItem.german} style={{ maxWidth: "100%", maxHeight: "100%", objectFit: "contain" }} />
                              </div>
                            )}
                            <span className={styles.mockGermanText}>{previewItem.german}</span>
                            <button onClick={() => speakWord(formFields.word)} className={styles.mockSoundBtn}>
                              <Volume2 size={13} />
                            </button>
                          </div>
                          {previewItem.plural && <span className={styles.mockPlural}>Plural: {previewItem.plural}</span>}
                        </div>

                        <div className={styles.mockArticleCell}>
                          {previewItem.article ? (
                            <span className={`${styles.mockArticleBadge} ${styles["article" + previewItem.article]}`}>
                              {previewItem.article}
                            </span>
                          ) : (
                            <span className={styles.mockDash}>—</span>
                          )}
                        </div>

                        <div className={styles.mockTypeCell}>
                          <span className={styles.mockTypeBadge}>
                            {formFields.type}
                          </span>
                        </div>

                        <div className={styles.mockEnglishCell}>
                          {formFields.english}
                        </div>

                        <div className={styles.mockUrduCell} dir="rtl">
                          {formFields.urdu}
                        </div>
                      </div>

                      <div className={styles.mockSentenceRow}>
                        <strong>Satz: </strong>
                        <span className={styles.mockSentenceDe}>&quot;{previewItem.sentenceDe}&quot;</span>
                        {previewItem.sentenceEn && (
                          <span className={styles.mockSentenceEn}> — {previewItem.sentenceEn}</span>
                        )}
                      </div>
                    </div>
                  )}

                </div>
              ) : (
                <div className={styles.emptyForm}>
                  <p>Bitte wählen Sie links ein Wort aus oder legen Sie eine neue Vokabel an.</p>
                </div>
              )}
            </section>

          </div>
        ) : (
          /* RAW JSON SOURCE TEXTAREA EDITOR */
          <div className={styles.rawJsonEditorWorkspace}>
            <div className={styles.rawEditorHeader}>
              <div className={styles.rawEditorHeaderMeta}>
                <h3>vocab.json direkt bearbeiten</h3>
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
