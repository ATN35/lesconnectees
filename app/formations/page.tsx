import styles from "./page.module.css";

export default function FormationsPage() {
  return (
    <main className={styles.main}>
      <h1 className={styles.title}>Formations</h1>
      <section className={styles.section}>
        <p>
          Découvrez nos parcours, ateliers et modules pour l’inclusion numérique des femmes, adaptés à tous les niveaux.
        </p>
        <ul>
          <li>Initiation à l’informatique et à Internet</li>
          <li>Ateliers pratiques : bureautique, réseaux sociaux, démarches en ligne</li>
          <li>Accompagnement personnalisé et collectif</li>
          <li>Formations animées par des intervenantes engagées</li>
        </ul>
      </section>
    </main>
  );
}