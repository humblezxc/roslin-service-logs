import type {ServiceLog} from "../types";
import {useEffect, useState} from "react";
import {useAppDispatch} from "../hooks/redux.ts";
import Button from "./ui/Button.tsx";
import {logsActions} from "../store/slices/logsSlice.ts";
import Form from "./ui/Form.tsx";

export default function EditLogForm({ log, onClose }: { log: ServiceLog; onClose: () => void }) {
    const dispatch = useAppDispatch();
    const [local, setLocal] = useState<ServiceLog>(log);
    useEffect(() => setLocal(log), [log]);

    const setField = <K extends keyof ServiceLog>(k: K, v: ServiceLog[K]) =>
        setLocal((s) => ({ ...s, [k]: v }));

    return (
        <div className="space-y-5">
            <Form values={local} setField={setField} />
            <div className="flex justify-end gap-3">
                <Button variant="ghost" onClick={onClose}>Cancel</Button>
                <Button
                    onClick={() => {
                        dispatch(logsActions.updateLog({ id: log.id, patch: local }));
                        onClose();
                    }}
                >
                    Save changes
                </Button>
            </div>
        </div>
    );
}