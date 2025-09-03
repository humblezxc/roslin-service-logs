import Label from "./ui/Label.tsx";
import TextInput from "./ui/Input.tsx";
import Button from "./ui/Button.tsx";
import {useAppDispatch, useAppSelector} from "../hooks/redux.ts";
import {logsActions} from "../store/slices/logsSlice.ts";
import Modal from "./Modal.tsx";
import {useMemo, useState} from "react";
import EditLogForm from "./EditLogForm.tsx";
import type {ISODate, ServiceType} from "../types";
import {filterLogs} from "../utils/filters.ts";
import Select, {type Option} from "./ui/Select.tsx";

export default function LogsTable() {
    const logs = useAppSelector(state => state.logs.items);
    const dispatch = useAppDispatch();

    const [q, setQ] = useState("");
    const [type, setType] = useState<ServiceType | "">("");
    const [from, setFrom] = useState<ISODate | "">("");
    const [to, setTo] = useState<ISODate | "">("");

    const filtered = useMemo(() => filterLogs(logs, q, type, from, to), [logs, q, type, from, to]);

    const [editId, setEditId] = useState<string | null>(null);
    const editing = logs.find((l) => l.id === editId);

    const typeOptions: Option<string>[] = [
        { value: "", label: "(any)", className: "dark:bg-black" },
        { value: "planned", label: "planned", className: "dark:bg-black" },
        { value: "unplanned", label: "unplanned", className: "dark:bg-black" },
        { value: "emergency", label: "emergency", className: "dark:bg-black" },
    ];
    
    return (
        <>
            <div className="flex flex-wrap gap-3 items-end">
                <div className="grow min-w-[220px] flex flex-col gap-2">
                    <Label>Search</Label>
                    <TextInput placeholder="provider, order, car, description…" value={q} onChange={(e) => setQ(e.target.value)} />
                </div>
                <div className="w-[200px] flex flex-col gap-2">
                    <Label>Type</Label>
                    <Select
                        options={typeOptions}
                        value={type || ""}
                        onChange={(v) => setType((v as never) as ServiceType | "")}
                    />
                </div>
                <div className="flex flex-col gap-2">
                    <Label>Start from</Label>
                    <TextInput type="date" value={from} onChange={(e) => setFrom(e.target.value as ISODate)} />
                </div>
                <div className="flex flex-col gap-2">
                    <Label>Start to</Label>
                    <TextInput type="date" value={to} onChange={(e) => setTo(e.target.value as ISODate)} />
                </div>
                <div className="grow" />
                <Button variant="outline" onClick={() => dispatch(logsActions.clearLogs())}>Clear All Logs</Button>
            </div>

            <div className="overflow-x-auto rounded-lg border border-gray-200 dark:border-grey-light">
                <table className="min-w-full text-sm">
                    <thead className="bg-gray-50 dark:bg-grey-light">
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
                    {filtered.map((l) => (
                        <tr key={l.id} className="border-t border-gray-100 dark:border-gray-800">
                            <td className="p-3 font-medium">{l.providerId}</td>
                            <td className="p-3">{l.serviceOrder}</td>
                            <td className="p-3">{l.carId}</td>
                            <td className="p-3">{l.odometer ?? "—"}</td>
                            <td className="p-3">{l.engineHours ?? "—"}</td>
                            <td className="p-3 whitespace-nowrap">{l.startDate}</td>
                            <td className="p-3 whitespace-nowrap">{l.endDate}</td>
                            <td className="p-3 capitalize">{l.type}</td>
                            <td className="p-3 max-w-[320px] truncate" title={l.serviceDescription}>{l.serviceDescription}</td>
                            <td className="p-3">
                                <div className="flex gap-2">
                                    <Button variant="outline" onClick={() => setEditId(l.id)}>Edit</Button>
                                    <Button variant="danger" onClick={() => dispatch(logsActions.deleteLog(l.id))}>Delete</Button>
                                </div>
                            </td>
                        </tr>
                    ))}
                    {filtered.length === 0 && (
                        <tr>
                            <td colSpan={10} className="p-6 text-center">No logs to show.</td>
                        </tr>
                    )}
                    </tbody>
                </table>
            </div>
            <Modal open={!!editId} onClose={() => setEditId(null)} title="Edit Service Log">
                {editing && <EditLogForm log={editing} onClose={() => setEditId(null)} />}
            </Modal>
        </>
    );
}