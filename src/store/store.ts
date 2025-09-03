import { configureStore, combineReducers } from "@reduxjs/toolkit";
import { loadState, saveState } from "../utils/storage";
import {draftsReducer} from "./slices/draftsSlice.ts";

const preloadedState = loadState();

const rootReducer = combineReducers({
    drafts: draftsReducer,
});

export const store = configureStore({
    reducer: rootReducer,
    preloadedState,
});

store.subscribe(() => saveState(store.getState()));

export type RootState = ReturnType<typeof rootReducer>;
export type AppDispatch = typeof store.dispatch;

export default store;
