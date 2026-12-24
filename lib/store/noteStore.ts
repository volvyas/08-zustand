import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { NewNote } from "@/types/note";

export const initialDraft: NewNote = {
  title: "",
  content: "",
  tag: "Todo",
};

interface NoteDraftStore {
  draft: NewNote;
  setDraft: (note: Partial<NewNote>) => void;
  clearDraft: () => void;
}

export const useNoteDraftStore = create<NoteDraftStore>()(
  persist(
    (set) => ({
      draft: initialDraft,
      setDraft: (note) =>
        set((state) => ({ draft: { ...state.draft, ...note } })),
      clearDraft: () => set({ draft: initialDraft }),
    }),
    {
      name: "note-draft",
      partialize: (state) => ({ draft: state.draft }),
      // The draft lives in localStorage, which the server cannot read.
      // NoteForm rehydrates after mounting, so the server HTML and the first
      // client render match.
      skipHydration: true,
    },
  ),
);
