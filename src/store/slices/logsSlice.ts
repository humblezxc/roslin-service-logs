import {createSlice, type PayloadAction} from "@reduxjs/toolkit";
import type {ServiceLog} from "../../types";
import {uid} from "../../utils/date.ts";

interface LogsState {
    items: ServiceLog[];
}

const initialState: LogsState = { items: [] };

const logsSlice = createSlice({
    name: "logs",
    initialState,
    reducers: {
        createLog: (state, action: PayloadAction<Omit<ServiceLog, "id" | "createdAt" | "updatedAt">>) => {
            const now = new Date().toISOString();
            state.items.unshift({ id: uid(), createdAt: now, updatedAt: now, ...action.payload });
        },
        deleteLog: (state, action: PayloadAction<string>) => {
            const idx = state.items.findIndex((x) => x.id === action.payload);
            if (idx >= 0) state.items.splice(idx, 1);
        },
    },
});

export const logsReducer = logsSlice.reducer;
export const logsActions = logsSlice.actions;
