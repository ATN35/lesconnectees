import styles from "./page.module.css";
export default function ContactPage() {
  return (
    <main className={styles.main}>
      <h1 className={styles.title}>Contact</h1>
      <section className={styles.section}>
        <p>Une question, une demande, un projet ? Contactez-nous via le formulaire ou par email, nous vous répondrons rapidement.</p>
        <a href="mailto:contact@lesconnectees.org" className={styles.contactMail}>
          contact@lesconnectees.org
        </a>
      </section>
    </main>
  );
}

