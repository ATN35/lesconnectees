import Image from "next/image";
import styles from "./PartenairesCarousel.module.css";

const partenaires = [
  { name: "Ville de Rennes", logo: "/partenaires/rennes.png" },
  { name: "Région Bretagne", logo: "/partenaires/bretagne.png" },
  { name: "Fondation Orange", logo: "/partenaires/orange.png" },
  { name: "La Poste", logo: "/partenaires/laposte.png" },
  { name: "Emmaüs Connect", logo: "/partenaires/emmaus.png" },
  { name: "Google.org", logo: "/partenaires/google.png" },
];

export default function PartenairesCarousel() {
  // On duplique la liste pour un défilement infini
  const logos = [...partenaires, ...partenaires];
  return (
    <section id="partenaires" className={styles.carouselSection}>
      <h2 className={styles.carouselTitle}>Nos partenaires</h2>
      <div className={styles.carouselTrackWrapper}>
        <div className={styles.carouselTrack}>
          {logos.map((p, i) => (
            <div key={i} className={styles.carouselItem}>
              <Image src={p.logo} alt={p.name} width={120} height={60} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
