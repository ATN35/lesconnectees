import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles['footer-main']}>
        <div className={styles['footer-col']}>
          <div className={styles['footer-logo']}>
            Les Connectées <span className={styles['footer-iinaf']}>IINAF</span>
          </div>
          <div className={styles['footer-baseline']}>
            Insertion et Inclusion Numérique pour l’Autonomie,<br />
            Notamment des Femmes
          </div>
          <div className={styles['footer-legal']}>
            Association loi 1901 · Rennes
          </div>
          <div className={styles['footer-eu']}>
            🇪🇺 Cofinancée par l’Union Européenne · FEDER ITI
          </div>
        </div>
        <div className={styles['footer-col']}>
          <div className={styles['footer-title']}>Navigation</div>
          <nav>
            <a href="/actions">Nos actions</a>
            <a href="/publics">Nos publics</a>
            <a href="/agir">S’impliquer</a>
            <a href="/contact">Contact</a>
          </nav>
        </div>
        <div className={styles['footer-col']}>
          <div className={styles['footer-title']}>Liens utiles</div>
          <a href="https://www.jeveuxaider.gouv.fr" target="_blank" rel="noopener">Bénévolat · JeVeuxAider</a>
          <a href="https://www.helloasso.com/associations/les-connectees-iinaf" target="_blank" rel="noopener">Don · HelloAsso</a>
          <a href="https://lesconnectees.org" target="_blank" rel="noopener">Site officiel</a>
        </div>
      </div>
      <div className={styles['footer-bottom']}>
        <span>© 2024 Les Connectées IINAF · Rennes Métropole</span>
        <span>Association loi 1901 · SIRET 918 194 770</span>
      </div>
    </footer>
  );
}
