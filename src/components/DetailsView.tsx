import { useCardsStore } from "../store/useCardStore";
import styles from "../styles/detailsView.module.scss";

export default function DetailsView() {
  const selectedId = useCardsStore((s) => s.selectedId);
  const card = useCardsStore((s) => s.cards.find((c) => c.id === selectedId));

  if (!card) {
    return <div className={styles.empty}>No contact selected</div>;
  }

  return (
    <div className={styles.details}>
      <h2>{card.fullName}</h2>

      {card.position && (
        <p>
          <strong>Position:</strong> {card.position}
        </p>
      )}

      {card.companyName && (
        <p>
          <strong>Company:</strong> {card.companyName}
        </p>
      )}

      {card.telephone && (
        <p>
          <strong>Telephone:</strong> {card.telephone}
        </p>
      )}

      {card.email && (
        <p>
          <strong>Email:</strong> {card.email}
        </p>
      )}

      <p>
        <strong>Type:</strong> {card.contactType}
      </p>
    </div>
  );
}
