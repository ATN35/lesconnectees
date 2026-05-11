import styles from "./page.module.css";
export default function QuiSommesNousPage() {
  return (
    <main className={styles.main}>
      <h1 className={styles.title}>Qui sommes-nous&nbsp;?</h1>
      <section className={styles.section}>
        <p>L’association Les Connectées œuvre pour l’inclusion numérique des femmes, la mixité et l’égalité des chances dans le numérique.</p>
        <ul>
          <li>Une équipe engagée et solidaire</li>
          <li>Des valeurs d’inclusion, d’entraide et d’empowerment</li>
          <li>Des actions concrètes sur le terrain depuis 2018</li>
        </ul>
      </section>
    </main>
  );
}