import Select, {type Option } from "./Select";
import type { ServiceType } from "../../types";

const opts: Option<ServiceType>[] = [
    { value: "planned", label: "planned", className: "dark:bg-black"},
    { value: "unplanned", label: "unplanned", className: "dark:bg-black" },
    { value: "emergency", label: "emergency", className: "dark:bg-black" },
];

export default function SelectType({ value, onValueChange }: { value: ServiceType; onValueChange: (v: ServiceType) => void }) {
    return <Select<ServiceType> options={opts} value={value} onChange={onValueChange} placeholder={null} />;
}
