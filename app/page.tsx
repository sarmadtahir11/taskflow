import Link from "next/link";
import { UI_STYLES } from "@/constants";
import Button from "@/components/Button";

export default function Home() {
  return (
    <main className={UI_STYLES.landingPage}>
      <nav className={UI_STYLES.landingNav}>
        <h1 className={UI_STYLES.logo}>TaskFlow</h1>

        <div className={UI_STYLES.landingNavLinks}>
          <Button text="Sign In" href="/signin" variant="landing" />
          <Button text="Sign Up" href="/signup" variant="landing" />
        </div>
      </nav>

      <section className={UI_STYLES.heroSection}>
        <h2 className={UI_STYLES.heroTitle}>
          Manage Your Tasks.
          <span className={UI_STYLES.heroHighlight}>
            {" "}Achieve More.
          </span>
        </h2>

        <p className={UI_STYLES.heroDescription}>
          Organize your daily work, track your progress
          and stay productive with TaskFlow.
        </p>
      </section>

      <section className={UI_STYLES.featuresGrid}>
        <div className={UI_STYLES.featureCard}>
          <h3 className={UI_STYLES.featureTitle}>Organize Tasks</h3>
          <p className={UI_STYLES.featureDescription}>
            Manage all your tasks in one place.
          </p>
        </div>

        <div className={UI_STYLES.featureCard}>
          <h3 className={UI_STYLES.featureTitle}>Track Progress</h3>
          <p className={UI_STYLES.featureDescription}>
            Monitor your daily productivity.
          </p>
        </div>

        <div className={UI_STYLES.featureCard}>
          <h3 className={UI_STYLES.featureTitle}>Stay Productive</h3>
          <p className={UI_STYLES.featureDescription}>
            Complete your work on time.
          </p>
        </div>
      </section>
    </main>
  );
}