"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Lock, LogOut, AlertTriangle, BookOpen, Settings } from "lucide-react";
import Header from "@/components/Header";
import styles from "./page.module.css";

export default function GeditDashboardPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const isAuth = sessionStorage.getItem("gedit_authenticated") === "true";
      setIsAuthenticated(isAuth);
    }
    setIsLoading(false);
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    // Validate credentials
    if (username === "salmanghori" && password === "Supersayan@1998") {
      sessionStorage.setItem("gedit_authenticated", "true");
      setIsAuthenticated(true);
    } else {
      setError("Ungültiger Benutzername oder Passwort.");
    }
  };

  const handleLogout = () => {
    sessionStorage.removeItem("gedit_authenticated");
    setIsAuthenticated(false);
    setUsername("");
    setPassword("");
    setError(null);
  };

  if (isLoading) {
    return (
      <div className={styles.container}>
        <p>Laden...</p>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <Header />
      <div className={styles.backgroundGlow} />

      {!isAuthenticated ? (
        <form className={styles.loginCard} onSubmit={handleLogin}>
          <div className={styles.header}>
            <div className={styles.menuItemIcon} style={{ margin: "0 auto 16px", width: "fit-content" }}>
              <Lock size={28} />
            </div>
            <h1 className={styles.title}>Admin Login</h1>
            <p className={styles.subtitle}>Bitte authentifizieren Sie sich, um fortzufahren.</p>
          </div>

          {error && (
            <div className={styles.errorBanner}>
              <AlertTriangle size={16} />
              <span>{error}</span>
            </div>
          )}

          <div className={styles.formGroup}>
            <label className={styles.label} htmlFor="username">Benutzername</label>
            <input
              type="text"
              id="username"
              className={styles.input}
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Benutzername eingeben"
              required
            />
          </div>

          <div className={styles.formGroup}>
            <label className={styles.label} htmlFor="password">Passwort</label>
            <input
              type="password"
              id="password"
              className={styles.input}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Passwort eingeben"
              required
            />
          </div>

          <button type="submit" className={styles.submitBtn}>
            Anmelden ➔
          </button>
        </form>
      ) : (
        <div className={styles.dashboardCard}>
          <span className={styles.adminWelcome}>Admin Bereich</span>
          <h1 className={styles.title} style={{ fontSize: "2.2rem" }}>Datenbanken-Editor</h1>
          <p className={styles.subtitle}>
            Willkommen zurück! Wählen Sie das Modul aus, das Sie bearbeiten möchten.
          </p>

          <div className={styles.menuGrid}>
            <Link href="/grammatik/editor" className={styles.menuItem}>
              <div className={styles.menuItemIcon}>
                <BookOpen size={32} />
              </div>
              <div>
                <h3 className={styles.menuItemTitle}>Syllabus-Editor</h3>
                <p className={styles.menuItemDesc}>
                  Grammatikregeln, Strukturformeln, Übungen und Quizfragen bearbeiten.
                </p>
              </div>
            </Link>

            <Link href="/vocab/editor" className={styles.menuItem}>
              <div className={styles.menuItemIcon}>
                <Settings size={32} />
              </div>
              <div>
                <h3 className={styles.menuItemTitle}>Vokabel-Editor</h3>
                <p className={styles.menuItemDesc}>
                  B1 Vokabeln, Übersetzungen (Englisch/Urdu), Wortarten und Beispielsätze verwalten.
                </p>
              </div>
            </Link>
          </div>

          <div style={{ marginTop: "24px" }}>
            <button className={styles.logoutBtn} onClick={handleLogout}>
              <LogOut size={14} style={{ display: "inline-block", marginRight: "6px", verticalAlign: "middle" }} />
              Abmelden
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
