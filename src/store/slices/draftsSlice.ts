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
});

export const draftsReducer = draftsSlice.reducer;
export const draftsActions = draftsSlice.actions;
