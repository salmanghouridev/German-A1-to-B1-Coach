"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./Header.module.css";

export default function Header() {
  const pathname = usePathname();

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

        {/* Desktop Navigation */}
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
      </div>
    </header>
  );
}
