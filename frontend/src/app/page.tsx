"use client";

import { MoveRight } from "lucide-react";
import styles from "./page.module.css";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Stats from "@/components/Stats";

export default function Home() {
  return (
    <main className={styles.main}>
      <Navbar />
      <div className={styles.content}>
        <Hero />
        <Stats />
      </div>
      
      {/* Background Decor */}
      <div className={styles.bgGlow}></div>
    </main>
  );
}
