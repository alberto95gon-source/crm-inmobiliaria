import styles from "./Stats.module.css";

const statData = [
  { value: "1,300+", label: "Total Charger" },
  { value: "19,000+", label: "Total Customer" },
  { value: "250,000+", label: "Total Booking" },
];

export default function Stats() {
  return (
    <section className={styles.stats}>
      {statData.map((stat, index) => (
        <div key={index} className={styles.statItem}>
          <div className={styles.value}>{stat.value}</div>
          <div className={styles.label}>{stat.label}</div>
        </div>
      ))}
    </section>
  );
}
