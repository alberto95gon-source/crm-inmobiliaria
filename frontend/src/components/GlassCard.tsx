import { ArrowUpRight } from "lucide-react";
import styles from "./GlassCard.module.css";

export default function GlassCard() {
  return (
    <div className={styles.glassCard}>
      <div className={styles.header}>
        <div className={styles.title}>
          <h3>Modern</h3>
          <h2>Apartment</h2>
        </div>
        <div className={styles.arrowCircle}>
          <ArrowUpRight size={20} color="black" />
        </div>
      </div>
      
      <div className={styles.imagePlaceholder}>
        <img src="https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=400&q=80" alt="Apartment" />
      </div>
      
      <div className={styles.footer}>
        <div className={styles.price}>
          <span className={styles.amount}>$2,400,000</span>
          <span className={styles.terms}>6% | 2 Years</span>
        </div>
        <button className={styles.detailsBtn}>See Details</button>
      </div>
    </div>
  );
}
