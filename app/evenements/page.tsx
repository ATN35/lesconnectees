import styles from "./page.module.css";
export default function EvenementsPage() {
  return (
    <main className={styles.main}>
      <h1 className={styles.title}>Événements & Actus</h1>
      <section className={styles.section}>
        <p>Retrouvez nos prochains événements, ateliers, rencontres et toutes les actualités de l’association.</p>
        <ul>
          <li>Journées Inspir’Actions : ateliers, témoignages, rencontres</li>
          <li>Forums, salons, interventions publiques</li>
          <li>Dernières actualités et retours sur nos actions</li>
        </ul>
      </section>
    </main>
  );
}