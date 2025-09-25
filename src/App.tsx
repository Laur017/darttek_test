import { useEffect } from "react";
import Sidebar from "./components/Sidebar";
import CardForm from "./components/CardForm";
import EmptyState from "./components/EmptyState";
import DetailsView from "./components/DetailsView";
import {
  useCardsStore,
  persistToStorage,
  loadFromStorage,
} from "./store/useCardStore";
import styles from "./styles/app.module.scss";

export default function App() {
  const mode = useCardsStore((s) => s.mode);
  const cards = useCardsStore((s) => s.cards);
  const loadFrom = useCardsStore((s) => s.loadFrom);

  useEffect(() => {
    const stored = loadFromStorage();
    if (stored && stored.length > 0) loadFrom(stored);
  }, []);

  useEffect(() => {
    persistToStorage(cards);
  }, [cards]);

  return (
    <div className={styles.app}>
      <Sidebar />
      <main className={styles.main}>
        {mode === "empty" && <EmptyState />}
        {mode === "create" && <CardForm />}
        {mode === "edit" && <CardForm />}
        {mode === "view" && <DetailsView />}
      </main>
    </div>
  );
}
