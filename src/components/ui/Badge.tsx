import type { Draft } from "../../types";

interface BadgeProps {
    current: Draft;
}
export default function Badge({current}: BadgeProps) {
    return (
        <span className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-medium ${
            current.__status === "saving"
                ? "bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-200"
                : "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-200"
        }`}>
            <span className={`h-2 w-2 rounded-full ${current.__status === "saving" ? "bg-amber-500" : "bg-emerald-500"}`} />
            {current.__status === "saving" ? "Saving…" : "Draft saved"}
            {current.__savedAt && <span className="opacity-70">· {new Date(current.__savedAt).toLocaleTimeString()}</span>}
        </span>
    )
}
