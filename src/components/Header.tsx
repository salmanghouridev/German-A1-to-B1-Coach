"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./Header.module.css";
import { Sun, Moon } from "lucide-react";

export default function Header() {
  const pathname = usePathname();
  const [theme, setTheme] = useState<"light" | "dark">("dark");

  useEffect(() => {
    if (typeof window !== "undefined") {
      const savedTheme = localStorage.getItem("global_theme") as "light" | "dark" | null;
      const initial = savedTheme ? savedTheme : "dark";
      setTheme(initial);
      document.documentElement.setAttribute("data-theme", initial);
      localStorage.setItem("global_theme", initial);
    }
  }, []);

  const toggleTheme = () => {
    const nextTheme = theme === "light" ? "dark" : "light";
    setTheme(nextTheme);
    document.documentElement.setAttribute("data-theme", nextTheme);
    localStorage.setItem("global_theme", nextTheme);
  };

  const navItems = [
    { name: "Dashboard", path: "/" },
    { name: "Vokabeln", path: "/vocab" },
    { name: "Grammatik", path: "/grammatik" },
  ];

  return (
    <header className={styles.header}>
      {/* Decorative Germany Flag Line */}
      <div className={styles.flagBar}>
        <div className={styles.flagBlack}></div>
        <div className={styles.flagRed}></div>
        <div className={styles.flagGold}></div>
      </div>
      
      <div className={styles.container}>
        {/* Logo */}
        <Link href="/" className={styles.logoArea}>
          <div className={styles.logoIcon}>B1</div>
          <div className={styles.logoText}>
            TELC <span>Deutsch Coach</span>
          </div>
        </Link>

        {/* Right Nav Area (Desktop + Toggle) */}
        <div className={styles.rightArea}>
          <nav className={styles.nav}>
            {navItems.map((item) => {
              const isActive = pathname === item.path;
              return (
                <Link
                  key={item.path}
                  href={item.path}
                  className={`${styles.navLink} ${isActive ? styles.activeNavLink : ""}`}
                >
                  {item.name}
                </Link>
              );
            })}
            <span className={styles.badge}>TELC B1</span>
          </nav>

          {/* Glowing Dark Mode Switcher */}
          <button 
            onClick={toggleTheme} 
            className={styles.themeToggle} 
            title={theme === "light" ? "Dunkelmodus aktivieren" : "Lichtmodus aktivieren"}
            aria-label="Toggle Theme"
          >
            {theme === "light" ? <Moon size={18} /> : <Sun size={18} />}
          </button>
        </div>
      </div>
    </header>
  );
}
