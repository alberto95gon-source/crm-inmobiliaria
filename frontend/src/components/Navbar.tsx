import Link from "next/link";
import styles from "./Navbar.module.css";

export default function Navbar() {
  return (
    <nav className={styles.navbar}>
      <div className={styles.logo}>
        <span className={styles.icon}>✦</span> SLaunchYP
      </div>
      <div className={styles.links}>
        <Link href="/">Home</Link>
        <Link href="/products">Products</Link>
        <Link href="/community">Community</Link>
        <Link href="/careers">Careers</Link>
        <Link href="/about">About us</Link>
      </div>
      <button className={styles.loginBtn}>Log in</button>
    </nav>
  );
}
