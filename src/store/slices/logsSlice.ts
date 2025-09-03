import { createSlice } from "@reduxjs/toolkit";
import type {ServiceLog} from "../../types";

interface LogsState {
    items: ServiceLog[];
}

const initialState: LogsState = { items: [] };

const logsSlice = createSlice({
    name: "logs",
    initialState,
    reducers: {},
});

export const logsReducer = logsSlice.reducer;
export const logsActions = logsSlice.actions;
