import type {ISODate, ServiceLog, ServiceType} from "../types";

export function filterLogs(
    logs: ServiceLog[],
    q: string,
    type: ServiceType | "",
    from: ISODate | "",
    to: ISODate | ""
) {
    return logs.filter((l) => {
        if (q) {
            const hay = `${l.providerId} ${l.serviceOrder} ${l.carId} ${l.serviceDescription}`.toLowerCase();
            if (!hay.includes(q.toLowerCase())) return false;
        }
        if (type && l.type !== type) return false;
        if (from && l.startDate < from) return false;
        return !(to && l.startDate > to);
    });
}