export type ServiceType = "planned" | "unplanned" | "emergency";
export type ISODate = string;

export interface ServiceLog {
    id: string;
    providerId: string;
    serviceOrder: string;
    carId: string;
    odometer: number | null;
    engineHours: number | null;
    startDate: ISODate;
    endDate: ISODate;
    type: ServiceType;
    serviceDescription: string;
    createdAt: string;
    updatedAt: string;
}

export interface Draft extends Omit<ServiceLog, "id" | "createdAt" | "updatedAt"> {
    id: string;
    __status: "idle" | "saving" | "saved";
    __savedAt?: string;
}
