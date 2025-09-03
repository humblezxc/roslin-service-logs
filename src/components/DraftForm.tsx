import Label from "./ui/Label.tsx";
import TextInput from "./ui/Input.tsx";
import SelectType from "./ui/SelectType.tsx";
import TextArea from "./ui/TextArea.tsx";
import Button from "./ui/Button.tsx";
import {useAppDispatch, useAppSelector} from "../hooks/redux.ts";
import {useEffect} from "react";
import {draftsActions} from "../store/slices/draftsSlice.ts";
import type {Draft} from "../types";
import {computeAutoEnd} from "../utils/date.ts";
import Badge from "./ui/Badge.tsx";
import {useAutosaveDraft} from "../hooks/autoSave.ts";
import {logsActions} from "../store/slices/logsSlice.ts";
import store from "../store/store.ts";

export default function DraftForm() {
    const dispatch = useAppDispatch();
    const current = useAppSelector((state) =>
        state.drafts.items.find((d) => d.id === state.drafts.currentId)
    );
    const all = useAppSelector((state) => state.drafts.items);
    const { triggerSave } = useAutosaveDraft();

    useEffect(() => {
        if (!current) return;
        const desired = computeAutoEnd(current.startDate);
        if (current.endDate !== desired) {
            dispatch(draftsActions.updateDraft({id: current.id, patch: {endDate: desired}}));
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [current?.startDate]);

    if (!current) {
        return (
            <div className="rounded-2xl border border-dashed border-gray-300 dark:border-grey p-8 text-center">
                No draft selected. Create one to start.
            </div>
        );
    }


    const setField = <K extends keyof Draft>(key: K, value: Draft[K]) => {
        dispatch(draftsActions.updateDraft({ id: current.id, patch: { [key]: value } as Partial<Draft> }));
        triggerSave(current.id);
    };

    return (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-6">
                <div className="flex items-center justify-between">
                    <h2 className="text-xl font-semibold">Draft form</h2>
                    <Badge current={current} />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div className="flex flex-col gap-2">
                        <Label htmlFor="providerId">Provider ID *</Label>
                        <TextInput id="providerId" required value={current.providerId} onChange={(e) => setField("providerId", e.target.value)} />
                    </div>
                    <div className="flex flex-col gap-2">
                        <Label htmlFor="serviceOrder">Service Order *</Label>
                        <TextInput id="serviceOrder" required value={current.serviceOrder} onChange={(e) => setField("serviceOrder", e.target.value)} />
                    </div>
                    <div className="flex flex-col gap-2">
                        <Label htmlFor="carId">Car ID *</Label>
                        <TextInput id="carId" required value={current.carId} onChange={(e) => setField("carId", e.target.value)} />
                    </div>
                    <div className="flex flex-col gap-2">
                        <Label htmlFor="odometer">Odometer (mi)</Label>
                        <TextInput id="odometer" type="number" inputMode="numeric" value={current.odometer ?? ""} onChange={(e) => setField("odometer", e.target.value === "" ? null : Number(e.target.value))} />
                    </div>
                    <div className="flex flex-col gap-2">
                        <Label htmlFor="engineHours">Engine Hours</Label>
                        <TextInput id="engineHours" type="number" inputMode="numeric" value={current.engineHours ?? ""} onChange={(e) => setField("engineHours", e.target.value === "" ? null : Number(e.target.value))} />
                    </div>
                    <div className="flex flex-col gap-2">
                        <Label htmlFor="type">Type *</Label>
                        <SelectType value={current.type} onValueChange={(v) => setField("type", v)} />
                    </div>
                    <div className="flex flex-col gap-2">
                        <Label htmlFor="startDate">Start Date *</Label>
                        <TextInput id="startDate" type="date" value={current.startDate} onChange={(e) => setField("startDate", e.target.value)} />
                    </div>
                    <div className="flex flex-col gap-2">
                        <Label htmlFor="endDate">End Date *</Label>
                        <TextInput id="endDate" type="date" value={current.endDate} onChange={(e) => setField("endDate", e.target.value)} />
                        <p className="text-xs">End date auto-keeps +1 day after start date.</p>
                    </div>
                    <div className="md:col-span-2 flex flex-col gap-2">
                        <Label htmlFor="serviceDescription">Service Description *</Label>
                        <TextArea id="serviceDescription" value={current.serviceDescription} onChange={(e) => setField("serviceDescription", e.target.value)} />
                    </div>
                </div>

                <div className="flex flex-wrap gap-3">
                    <Button onClick={() => dispatch(draftsActions.createDraft(undefined))}>Create Draft</Button>
                    <Button variant="danger" onClick={() => current && dispatch(draftsActions.deleteDraft(current.id))}>Delete Draft</Button>
                    <Button variant="outline" onClick={() => dispatch(draftsActions.clearDrafts())}>Clear All Drafts</Button>
                    <Button
                        onClick={() => {
                            const required: Array<[string, string]> = [
                                ["Provider ID", current.providerId],
                                ["Service Order", current.serviceOrder],
                                ["Car ID", current.carId],
                                ["Start Date", current.startDate],
                                ["End Date", current.endDate],
                                ["Type", current.type],
                                ["Description", current.serviceDescription],
                            ];
                            const missing = required.filter(([, v]) => !v || String(v).trim() === "");
                            if (missing.length) {
                                alert("Please fill required fields: " + missing.map(([n]) => n).join(", "));
                                return;
                            }
                            store.dispatch(
                                logsActions.createLog({
                                    providerId: current.providerId.trim(),
                                    serviceOrder: current.serviceOrder.trim(),
                                    carId: current.carId.trim(),
                                    odometer: current.odometer ?? null,
                                    engineHours: current.engineHours ?? null,
                                    startDate: current.startDate,
                                    endDate: current.endDate,
                                    type: current.type,
                                    serviceDescription: current.serviceDescription.trim(),
                                })
                            );
                            dispatch(draftsActions.deleteDraft(current.id));
                        }}
                    >Create Service Log</Button>
                </div>
            </div>
            <div className="space-y-3">
                <div className="flex items-center justify-between">
                    <h3 className="font-semibold">Drafts</h3>
                    <span className="text-xs">Auto-saved locally</span>
                </div>
                <ul className="space-y-2">
                    {all.map((d) => (
                        <li
                            key={d.id}
                            className={`rounded-xl border p-3 flex items-center shadow-sm justify-between gap-3 cursor-pointer transition hover:shadow-sm ${
                                d.id === (current?.id ?? "")
                                    ? "border-indigo-400 bg-indigo-50/50 dark:bg-grey-light"
                                    : "border-gray-200 dark:border-grey bg-white/60 dark:bg-grey-light"
                            }`}
                            onClick={() => dispatch(draftsActions.setCurrentDraft(d.id))}
                        >
                            <div className="min-w-0">
                                <div className="text-sm font-medium truncate">{d.serviceOrder || "(no service order yet)"}</div>
                                <div className="text-xs truncate">{d.providerId || "(providerId)"} · {d.startDate} → {d.endDate}</div>
                            </div>
                            <div className="flex items-center gap-2">
                                {d.__status === "saved" && <span title="Saved" className="h-2.5 w-2.5 rounded-full bg-emerald-500" />}
                                {d.__status === "saving" && <span title="Saving…" className="h-2.5 w-2.5 rounded-full bg-amber-500 animate-pulse" />}
                            </div>
                        </li>
                    ))}
                    {all.length === 0 && (
                        <li className="text-sm">No drafts yet. Click “Create Draft”.</li>
                    )}
                </ul>
            </div>
        </div>
    );
}