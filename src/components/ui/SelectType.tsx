import type {ServiceType} from "../../types";

export default function SelectType({ value, onValueChange }: { value: ServiceType; onValueChange: (v: ServiceType) => void }) {
    return (
        <select
            className="w-full shadow-sm rounded-lg border border-gray-300 dark:border-grey bg-white/80 dark:bg-grey-light px-3 py-2"
            value={value}
            onChange={(e) => onValueChange(e.target.value as ServiceType)}
        >
            <option value="planned">planned</option>
            <option value="unplanned">unplanned</option>
            <option value="emergency">emergency</option>
        </select>
    );
}