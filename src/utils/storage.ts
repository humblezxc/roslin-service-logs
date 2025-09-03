import type {Draft} from "../types";
import {computeAutoEnd, todayISO, uid} from "./date.ts";

export const defaultDraft = (): Draft => {
    const start = todayISO();
    const end = computeAutoEnd(start);
    return {
        id: uid(),
        providerId: "",
        serviceOrder: "",
        carId: "",
        odometer: null,
        engineHours: null,
        startDate: start,
        endDate: end,
        type: "planned",
        serviceDescription: "",
        __status: "saved",
        __savedAt: new Date().toISOString(),
    };
};


const LS_KEY = "my_service_logs_state_key";

export function loadState() {
    try {
        const raw = localStorage.getItem(LS_KEY);
        if (!raw) return undefined;
        return JSON.parse(raw);
    } catch (e) {
        console.warn("Failed to load state", e);
        return undefined;
    }
}

export function saveState(state: unknown) {
    try {
        localStorage.setItem(LS_KEY, JSON.stringify(state));
    } catch (e) {
        console.warn("Failed to save state", e);
    }
}