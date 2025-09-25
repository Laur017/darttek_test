import { create } from "zustand";
import { produce } from "immer";
import type { BusinessCard } from "../types";

type Mode = "empty" | "create" | "edit" | "view";

type State = {
  cards: BusinessCard[];
  selectedId?: string;
  mode: Mode;
  addCard: (card: BusinessCard) => void;
  updateCard: (id: string, patch: BusinessCard) => void;
  removeCard: (id: string) => void;
  selectCard: (id: string) => void;
  newCard: () => void;
  clearSelection: () => void;
  loadFrom: (cards: BusinessCard[]) => void;
  editCard: (id: string) => void;
};

const STORAGE_KEY = "business_cards";

export const useCardsStore = create<State>((set) => ({
  cards: [],
  selectedId: undefined,
  mode: "empty",

  addCard: (card) =>
    set(
      produce((state: State) => {
        state.cards.push(card);
        state.selectedId = card.id;
        state.mode = "edit";
      })
    ),

  updateCard: (id, patch) =>
    set(
      produce((state: State) => {
        const idx = state.cards.findIndex((c) => c.id === id);
        if (idx >= 0) state.cards[idx] = { ...state.cards[idx], ...patch };
      })
    ),

  removeCard: (id) =>
    set(
      produce((state: State) => {
        state.cards = state.cards.filter((c) => c.id !== id);
        if (state.selectedId === id) {
          state.selectedId = undefined;
          state.mode = "empty";
        }
      })
    ),

  selectCard: (id) =>
    set(() => ({
      selectedId: id,
      mode: "view",
    })),

  newCard: () =>
    set(() => ({
      selectedId: undefined,
      mode: "create",
    })),

  clearSelection: () =>
    set(() => ({
      selectedId: undefined,
      mode: "empty",
    })),

  loadFrom: (cards) => set(() => ({ cards })),
  editCard: (id) =>
    set(() => ({
      selectedId: id,
      mode: "edit",
    })),
}));

export function persistToStorage(cards: BusinessCard[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cards));
  } catch (e) {
    console.warn("Failed saving cards to localStorage", e);
  }
}

export function loadFromStorage(): BusinessCard[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    return JSON.parse(raw) as BusinessCard[];
  } catch (e) {
    console.warn("Failed loading cards from localStorage", e);
    return [];
  }
}
