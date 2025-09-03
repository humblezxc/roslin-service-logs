import Button from "./Button.tsx";
import {useEffect, useState} from "react";

export default function Header() {
    const [dark, setDark] = useState(false);

    useEffect(() => {
        const root = document.documentElement;
        if (dark) root.classList.add("dark");
        else root.classList.remove("dark");
    }, [dark]);

    return (
        <header className="flex items-center justify-between py-6">
            <div className="flex flex-col gap-4">
                <h1 className="text-2xl md:text-4xl font-bold tracking-tight">Service Logs Manager</h1>
                <p className="text-lg">React · Redux Toolkit · Tailwind · TypeScript</p>
            </div>
            <div className="flex items-center gap-2">
                <Button variant="outline" onClick={() => setDark((x) => !x)}>{dark ? "Light" : "Dark"} mode</Button>
            </div>
        </header>
    )
}