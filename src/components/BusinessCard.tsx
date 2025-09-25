import type { BusinessCard } from "../types";
import styles from "../styles/businessCard.module.scss";

type Props = {
  card: BusinessCard;
  onSelect: (id: string) => void;
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
};

export default function BusinessCard({
  card,
  onSelect,
  onEdit,
  onDelete,
}: Props) {
  return (
    <div className={`${styles.card} ${styles[card.contactType]}`}>
      <div className={styles.name} onClick={() => onSelect(card.id)}>
        {card.fullName}
      </div>

      <div className={styles.actions}>
        <button
          className={styles.editBtn}
          onClick={(e) => {
            e.stopPropagation();
            onEdit(card.id);
          }}
        >
          ✎
        </button>
        <button
          className={styles.deleteBtn}
          onClick={(e) => {
            e.stopPropagation();
            onDelete(card.id);
          }}
        >
          ✕
        </button>
      </div>
    </div>
  );
}
