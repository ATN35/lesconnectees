"use client";
import Link from "next/link";
import { useState } from "react";
import Image from "next/image";
import { usePathname } from 'next/navigation';
import styles from './NavBar.module.css'
import BoutonContact from './BoutonContact';

export default function NavBar() {
  const pathname = usePathname();
  const isHome = pathname === '/';
  const [open, setOpen] = useState(false);
  // Définir les pages où le trait orange doit apparaître
  const underlinePages = ['/formations', '/evenements', '/quisommesnous'];
  return (
    <nav id="nav" className={`${styles.navbar}${isHome ? ' navbar-on-image' : ''}`}>
      <div className={styles.navContent}>
        <Link href="/" className={styles.navBrand} aria-label="Accueil Les Connectées">
          <Image
            src="/lesconnecteeslogo.png"
            alt="Logo Les Connectées"
            width={140}
            height={48}
            style={{
              objectFit: 'contain',
              borderRadius: 0,
              border: 'none',
              background: 'transparent',
              display: 'block',
            }}
            priority
          />
        </Link>
        <button
          className={`${styles.navBurger}${open ? ` ${styles.open}` : ""}`}
          aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>
        <div className={`${styles.navLinks}${open ? ` ${styles.navLinksOpen}` : ""}`}>
          <Link
            href="/formations"
            onClick={() => setOpen(false)}
            className={underlinePages.includes('/formations') ? styles.navLinkUnderline : undefined}
          >Formations</Link>
          <Link
            href="/evenements"
            onClick={() => setOpen(false)}
            className={underlinePages.includes('/evenements') ? styles.navLinkUnderline : undefined}
          >Événements & Actus</Link>
          <Link
            href="/quisommesnous"
            onClick={() => setOpen(false)}
            className={underlinePages.includes('/quisommesnous') ? styles.navLinkUnderline : undefined}
          >Qui sommes-nous&nbsp;?</Link>
          <Link href="/contact" onClick={() => setOpen(false)} style={{ textDecoration: 'none' }}>
            <BoutonContact label="Contact" />
          </Link>
        </div>
      </div>
    </nav>
  );
}
