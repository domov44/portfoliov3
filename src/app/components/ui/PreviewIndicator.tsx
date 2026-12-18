import styles from './PreviewIndicator.module.css';

export default function PreviewIndicator() {
  return (
    <aside className={styles.indicator} role="status" aria-label="Preview mode">
      <span className={styles.dot} aria-hidden="true" />
      <span>Preview</span>
    </aside>
  );
}
