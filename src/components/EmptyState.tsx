import styles from "../styles/app.module.scss";

export default function EmptyState() {
  return (
    <div className={styles.emptyState}>
      <h3>No contact selected</h3>
      <p>Create a new contact or select one from the list.</p>
    </div>
  );
}
