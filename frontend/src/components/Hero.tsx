import GlassCard from "./GlassCard";
import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.left}>
        <h1 className="animate-fade-in">
          Mortgage <br />
          Support <br />
          Made Easy
        </h1>
        <div className={styles.profiles}>
          <div className={styles.profileCircle} style={{ backgroundImage: "url('https://i.pravatar.cc/100?u=1')" }}></div>
          <div className={styles.profileCircle} style={{ backgroundImage: "url('https://i.pravatar.cc/100?u=2')" }}></div>
          <div className={styles.profileCircle} style={{ backgroundImage: "url('https://i.pravatar.cc/100?u=3')" }}></div>
        </div>
      </div>
      
      <div className={styles.right}>
        <div className={styles.imageWrapper}>
          <img src="/hero-villa.png" alt="Modern Villa" className={styles.heroImg} />
          <GlassCard />
        </div>
      </div>
    </section>
  );
}
