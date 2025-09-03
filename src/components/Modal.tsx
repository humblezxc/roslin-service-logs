import Button from "./ui/Button.tsx";

export default function Modal({ open, onClose, title, children }: { open: boolean; onClose: () => void; title: string; children: React.ReactNode }) {
    if (!open) return null;
    return (
        <div className="fixed inset-0 z-50">
            <div className="absolute inset-0 bg-black/30 dark:bg-black/70" onClick={onClose} />
            <div className="absolute left-1/2 top-1/2 w-[680px] max-w-[95vw] -translate-x-1/2 -translate-y-1/2 rounded-2xl bg-white dark:bg-black p-6 shadow-2xl">
                <div className="mb-4 flex items-center justify-between">
                    <h3 className="text-lg font-semibold">{title}</h3>
                    <Button variant="ghost" onClick={onClose}>Close</Button>
                </div>
                {children}
            </div>
        </div>
    );
}