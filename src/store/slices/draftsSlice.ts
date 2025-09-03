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
    reducers: {},
    reducers: {
        createDraft: (state, action: PayloadAction<{ preset?: Partial<Draft> } | undefined>) => {
            const draft = { ...defaultDraft(), ...(action.payload?.preset ?? {}) } as Draft;
            state.items.unshift(draft);
            state.currentId = draft.id;
        },
        updateDraft: (state, action: PayloadAction<{ id: string; patch: Partial<Omit<Draft, "id">> }>) => {
            const d = state.items.find((x) => x.id === action.payload.id);
            if (d) Object.assign(d, action.payload.patch);
        },
    },
});

export const draftsReducer = draftsSlice.reducer;
export const draftsActions = draftsSlice.actions;
