/**
 * AnimatedBackground
 * Pure-CSS animated space background — no canvas, no JS timers.
 * Four star-density layers drift at different speeds for a parallax feel.
 * Two nebula layers pulse softly for a cinematic glow.
 * All animation pauses gracefully under prefers-reduced-motion.
 */
import styles from './AnimatedBackground.module.css'

export default function AnimatedBackground() {
  return (
    <div className={styles.bg} aria-hidden="true">
      {/* Nebula glow blobs */}
      <div className={styles.nebula} />
      <div className={styles.nebula2} />

      {/* Star layers — four depths, all tile seamlessly */}
      <div className={styles.stars}>
        <div className={`${styles.layer} ${styles.layer1}`} />
        <div className={`${styles.layer} ${styles.layer2}`} />
        <div className={`${styles.layer} ${styles.layer3}`} />
        <div className={`${styles.layer} ${styles.layer4}`} />
      </div>

      {/* Subtle perspective grid */}
      <div className={styles.grid} />
    </div>
  )
}
