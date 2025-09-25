import { useCardsStore } from "../store/useCardStore";
import BusinessCard from "./BusinessCard";
import styles from "../styles/app.module.scss";

export default function Sidebar() {
  const cards = useCardsStore((s) => s.cards);
  const selectCard = useCardsStore((s) => s.selectCard);
  const removeCard = useCardsStore((s) => s.removeCard);
  const newCard = useCardsStore((s) => s.newCard);
  const editCard = useCardsStore((s) => s.editCard);

  return (
    <aside className={styles.sidebar}>
      <div className={styles.sidebarHeader}>
        <h3>Contacts</h3>
        <button className={styles.newBtn} onClick={newCard}>
          + New Contact
        </button>
      </div>
      <div className={styles.list}>
        {cards.length === 0 && (
          <div className={styles.empty}>No contacts yet</div>
        )}
        {cards.map((c) => (
          <BusinessCard
            key={c.id}
            card={c}
            onSelect={selectCard}
            onEdit={editCard}
            onDelete={removeCard}
          />
        ))}
      </div>
    </aside>
  );
}
