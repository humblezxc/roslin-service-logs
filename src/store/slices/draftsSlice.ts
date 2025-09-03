import { createSlice } from "@reduxjs/toolkit";
import type {Draft} from "../../types";

interface DraftsState {
    items: Draft[];
    currentId: string | null;
}

const initialState: DraftsState = { items: [], currentId: null };

const draftsSlice = createSlice({
    name: "drafts",
    initialState,
    reducers: {
        createDraft: (state, action: PayloadAction<{ preset?: Partial<Draft> } | undefined>) => {
            const draft = { ...defaultDraft(), ...(action.payload?.preset ?? {}) } as Draft;
            state.items.unshift(draft);
            state.currentId = draft.id;
        },
        setCurrentDraft: (state, action: PayloadAction<string | null>) => {
            state.currentId = action.payload;
        },
        updateDraft: (state, action: PayloadAction<{ id: string; patch: Partial<Omit<Draft, "id">> }>) => {
            const d = state.items.find((x) => x.id === action.payload.id);
            if (d) Object.assign(d, action.payload.patch);
        },
        deleteDraft: (state, action: PayloadAction<string>) => {
            const idx = state.items.findIndex((x) => x.id === action.payload);
            if (idx >= 0) state.items.splice(idx, 1);
            if (state.currentId === action.payload) state.currentId = state.items[0]?.id ?? null;
        },
        clearDrafts: (state) => {
            state.items = [];
            state.currentId = null;
        },
    },
});

export const draftsReducer = draftsSlice.reducer;
export const draftsActions = draftsSlice.actions;
