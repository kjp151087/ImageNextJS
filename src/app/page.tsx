import styles from './page.module.css';
import Gallery from './components/Gallery';

export default function Home() {
  return (
    <main className={styles.main}>
      <header className={styles.header}>
        <h1 className={styles.title}>Visual Voyage</h1>
        <p className={styles.subtitle}>
          Explore a curated collection of 200 stunning moments captured in time.
        </p>
      </header>

      <Gallery />
    </main>
  );
}
