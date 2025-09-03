import Label from "./ui/Label.tsx";
import TextInput from "./ui/Input.tsx";
import Button from "./ui/Button.tsx";

export default function LogsTable() {
    return (
        <>
            <div className="flex flex-wrap gap-3 items-end">
                <div className="grow min-w-[220px]">
                    <Label>Search</Label>
                    <TextInput placeholder="provider, order, car, description…" />
                </div>
                <div className="w-[200px]">
                    <Label>Type</Label>
                    <select
                        className="w-full rounded-xl border border-gray-300 dark:border-gray-700 bg-white/80 dark:bg-gray-900/60 px-3 py-2"
                    >
                        <option value="">(any)</option>
                        <option value="planned">planned</option>
                        <option value="unplanned">unplanned</option>
                        <option value="emergency">emergency</option>
                    </select>
                </div>
                <div>
                    <Label>Start from</Label>
                    <TextInput type="date" />
                </div>
                <div>
                    <Label>Start to</Label>
                    <TextInput type="date" />
                </div>
                <div className="grow" />
                <Button variant="outline">Clear All Logs</Button>
            </div>

            <div className="overflow-x-auto rounded-lg border border-gray-200 dark:border-grey-light">
                <table className="min-w-full text-sm">
                    <thead className="bg-gray-50 dark:bg-gray-800/60">
                    <tr className="text-left">
                        <th className="p-3">Provider</th>
                        <th className="p-3">Order</th>
                        <th className="p-3">Car</th>
                        <th className="p-3">Odometer</th>
                        <th className="p-3">Engine h</th>
                        <th className="p-3">Start</th>
                        <th className="p-3">End</th>
                        <th className="p-3">Type</th>
                        <th className="p-3">Description</th>
                        <th className="p-3">Actions</th>
                    </tr>
                    </thead>
                    <tbody>
                    </tbody>
                </table>
            </div>
        </>
    );
}