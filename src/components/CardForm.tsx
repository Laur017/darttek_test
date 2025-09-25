import { useEffect, useState } from "react";
import { useCardsStore } from "../store/useCardStore";
import type { BusinessCard } from "../types";
import styles from "../styles/cardForm.module.scss";
import { v4 as uuidv4 } from "uuid";

export default function CardForm() {
  const mode = useCardsStore((s) => s.mode);
  const selectedId = useCardsStore((s) => s.selectedId);
  const addCard = useCardsStore((s) => s.addCard);
  const updateCard = useCardsStore((s) => s.updateCard);
  const clearSelection = useCardsStore((s) => s.clearSelection);
  const cards = useCardsStore((s) => s.cards);
  const [errors, setErrors] = useState<string[]>([]);

  const [form, setForm] = useState<BusinessCard>({
    id: "",
    fullName: "",
    position: "",
    companyName: "",
    telephone: "",
    email: "",
    contactType: "personal",
  });

  useEffect(() => {
    if (mode === "edit" && selectedId) {
      const card = cards.find((c) => c.id === selectedId);
      if (card) setForm(card);
    } else if (mode === "create") {
      setForm({
        id: "",
        fullName: "",
        position: "",
        companyName: "",
        telephone: "",
        email: "",
        contactType: "personal",
      });
    }
  }, [mode, selectedId, cards]);

  const handleChange = (field: keyof BusinessCard, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    if (mode === "create") {
      addCard({ ...(form as BusinessCard), id: uuidv4() });
    } else if (mode === "edit" && selectedId) {
      updateCard(selectedId, form);
    }
  };

  const validate = () => {
    const newErrors: string[] = [];

    if (!form.fullName.trim()) {
      newErrors.push("Full Name is required.");
    }

    if (
      (form.contactType === "corporate" ||
        form.contactType === "third-party") &&
      !form.companyName?.trim()
    ) {
      newErrors.push(
        "Company is required for corporate or third-party contacts."
      );
    }
    if (form.contactType === "corporate" && !form.position?.trim()) {
      newErrors.push("Position is required for corporate contacts.");
    }

    if (!form.email?.trim()) {
      newErrors.push("Email is required.");
    } else {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(form.email)) {
        newErrors.push("Email format is invalid.");
      }
    }

    if (!form.telephone?.trim()) {
      newErrors.push("Phone is required.");
    } else {
      const phoneRegex = /^\+356\s?\d{4}\s?\d{4}$/;
      if (!phoneRegex.test(form.telephone)) {
        newErrors.push(
          "Telephone must be a valid Maltese number (e.g., +356 1234 5678)."
        );
      }
    }

    setErrors(newErrors);
    return newErrors.length === 0;
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <h2>{mode === "create" ? "New Contact" : "Edit Contact"}</h2>

      <div className={styles.field}>
        <label>Full Name</label>
        <input
          type="text"
          value={form.fullName || ""}
          onChange={(e) => handleChange("fullName", e.target.value)}
        />
      </div>
      <div className={styles.field}>
        <label>Contact Type</label>
        <select
          value={form.contactType || "personal"}
          onChange={(e) => handleChange("contactType", e.target.value)}
        >
          <option value="personal">Personal</option>
          <option value="corporate">Corporate</option>
          <option value="third-party">Third-Party</option>
        </select>
      </div>

      <div className={styles.field}>
        <label>Position</label>
        <input
          type="text"
          value={form.position || ""}
          onChange={(e) => handleChange("position", e.target.value)}
        />
      </div>

      <div className={styles.field}>
        <label>Company</label>
        <input
          type="text"
          value={form.companyName || ""}
          onChange={(e) => handleChange("companyName", e.target.value)}
        />
      </div>

      <div className={styles.field}>
        <label>Telephone</label>
        <input
          type="text"
          value={form.telephone || ""}
          onChange={(e) => handleChange("telephone", e.target.value)}
        />
      </div>

      <div className={styles.field}>
        <label>Email</label>
        <input
          type="email"
          value={form.email || ""}
          onChange={(e) => handleChange("email", e.target.value)}
        />
      </div>

      {errors.length > 0 && (
        <div className={styles.errors}>
          <ul>
            {errors.map((err, i) => (
              <li key={i}>{err}</li>
            ))}
          </ul>
        </div>
      )}

      <div className={styles.actions}>
        <button type="button" className="cancel" onClick={clearSelection}>
          Cancel
        </button>
        <button type="submit" className="save">
          Save
        </button>
      </div>
    </form>
  );
}
