import { configureStore } from "@reduxjs/toolkit";
import {draftsReducer} from "./slices/draftsSlice.ts";

const store = configureStore({
    reducer: {
        drafts: draftsReducer,
    },
});

export type  RootState = ReturnType<typeof  store.getState>;
export type AppDispatch = typeof store.dispatch;

export default store;