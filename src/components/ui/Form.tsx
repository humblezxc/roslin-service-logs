import Label from "./Label";
import TextInput from "./Input";
import SelectType from "./SelectType";
import TextArea from "./TextArea";
import type { ServiceType, ISODate } from "../../types";
import { Text } from "@radix-ui/themes";

type CommonFields = {
    providerId: string;
    serviceOrder: string;
    carId: string;
    odometer: number | null;
    engineHours: number | null;
    type: ServiceType;
    startDate: ISODate;
    endDate: ISODate;
    serviceDescription: string;
};

type LogFieldsProps<V extends CommonFields> = {
    values: V;
    setField: <K extends keyof V>(key: K, value: V[K]) => void;
    showDescriptionHint?: boolean;
};

export default function LogFields<V extends CommonFields>({
                                                              values,
                                                              setField,
                                                              showDescriptionHint = false,
                                                          }: LogFieldsProps<V>) {
    const onChange =
        <K extends keyof V>(key: K) =>
            (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
                if (key === "odometer" || key === "engineHours") {
                    const val = e.target.value === "" ? (null as V[K]) : (Number((e.target as HTMLInputElement).value) as unknown as V[K]);
                    setField(key, val);
                    return;
                }
                setField(key, e.target.value as unknown as V[K]);
            };

    const onSelect =
        <K extends keyof V>(key: K) =>
            (v: any) => {
                setField(key, v as V[K]);
            };

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="flex flex-col gap-2">
                <Label>Provider ID *</Label>
                <TextInput value={values.providerId} onChange={onChange("providerId")} />
            </div>

            <div className="flex flex-col gap-2">
                <Label>Service Order *</Label>
                <TextInput value={values.serviceOrder} onChange={onChange("serviceOrder")} />
            </div>

            <div className="flex flex-col gap-2">
                <Label>Car ID *</Label>
                <TextInput value={values.carId} onChange={onChange("carId")} />
            </div>

            <div className="flex flex-col gap-2">
                <Label>Odometer (mi)</Label>
                <TextInput type="number" value={values.odometer ?? ""} onChange={onChange("odometer")} />
            </div>

            <div className="flex flex-col gap-2">
                <Label>Engine Hours</Label>
                <TextInput type="number" value={values.engineHours ?? ""} onChange={onChange("engineHours")} />
            </div>

            <div className="flex flex-col gap-2">
                <Label>Type *</Label>
                <SelectType value={values.type} onValueChange={onSelect("type")} />
            </div>

            <div className="flex flex-col gap-2">
                <Label>Start Date *</Label>
                <TextInput type="date" value={values.startDate} onChange={onChange("startDate")} />
            </div>

            <div className="flex flex-col gap-2">
                <Label>End Date *</Label>
                <TextInput type="date" value={values.endDate} onChange={onChange("endDate")} />
                {showDescriptionHint && <Text className="text-xs">End date auto-keeps +1 day after start date.</Text>}
            </div>

            <div className="md:col-span-2 flex flex-col gap-2">
                <Label>Service Description *</Label>
                <TextArea value={values.serviceDescription} onChange={onChange("serviceDescription")} />
            </div>
        </div>
    );
}
