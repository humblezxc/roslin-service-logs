import type {ISODate} from "../types";

export const uid = () => Math.random().toString(36).slice(2) + Date.now().toString(36);
export const todayISO = () => new Date().toISOString().slice(0, 10);

export const plusDaysISO = (d: Date, n: number): ISODate => {
    const dd = new Date(d);
    dd.setDate(dd.getDate() + n);
    return dd.toISOString().slice(0, 10);
};

export const computeAutoEnd = (startISO: ISODate): ISODate => plusDaysISO(new Date(startISO), 1);
