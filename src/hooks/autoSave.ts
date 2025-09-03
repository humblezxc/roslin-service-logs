import {useAppDispatch} from "./redux.ts";
import {useRef} from "react";
import {draftsActions} from "../store/slices/draftsSlice.ts";

export function useAutosaveDraft() {
    const dispatch = useAppDispatch();
    const timeoutRef = useRef<number | null>(null);

    function triggerSave(id: string) {
        window.clearTimeout(timeoutRef.current ?? undefined);
        dispatch(draftsActions.setDraftStatus({ id, status: "saving" }));

        timeoutRef.current = window.setTimeout(() => {
            dispatch(
                draftsActions.setDraftStatus({ id, status: "saved", savedAt: new Date().toISOString() })
            );
        }, 300);
    }

    return { triggerSave };
}