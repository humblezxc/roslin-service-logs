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

export default function DraftForm() {
    const dispatch = useAppDispatch();
    const current = useAppSelector((state) =>
        state.drafts.items.find((d) => d.id === state.drafts.currentId)
    );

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
    };

    return (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-6">
                <h2 className="text-xl font-semibold">Draft form</h2>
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
                    <Button>Create Draft</Button>
                    <Button variant="danger">Delete Draft</Button>
                    <Button variant="outline">Clear All Drafts</Button>
                    <Button>Create Service Log</Button>
                </div>
            </div>
        </div>
    );
}