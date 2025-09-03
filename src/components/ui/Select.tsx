import React from "react";

export type Option<T = string> = {
    value: T;
    label: React.ReactNode;
    className?: string;
};

type Props<T = string> = {
    options: Option<T>[];
    value: T;
    onChange: (v: T) => void;
    id?: string;
    className?: string;
    placeholder?: string | null;
    disabled?: boolean;
};

export default function Select<T extends string | number = string>({ options, value, onChange, id, className = "", placeholder = null, disabled = false }: Props<T>) {
    return (
        <select
            id={id}
            value={value as any}
            onChange={(e) => onChange((e.target.value as unknown) as T)}
            disabled={disabled}
            className={
                "w-full rounded-lg shadow-sm border border-gray-300 dark:border-grey bg-white/90 dark:bg-grey-light px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400 " +
                className
            }
        >
            {placeholder !== null && (
                <option value="">{String(placeholder)}</option>
            )}
            {options.map((o) => (
                <option key={String(o.value)} value={String(o.value)} className={o.className}>
                    {o.label}
                </option>
            ))}
        </select>
    );
}
