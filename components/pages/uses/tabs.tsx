/*
 * © 2025 Aleksandr Gumroian (https://aleksan4eg.dev)
 *
 * This is free software, licensed under the GNU General Public License v3.
 * See /LICENSE for more information.
 */

"use client";

import { ReactNode, useSyncExternalStore } from "react";

import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

const ALL = "all";

export interface UsesSection {
    id: string;
    title: string;
    content: ReactNode;
}

interface UsesTabsProps {
    label: string;
    allLabel: string;
    sections: UsesSection[];
}

// The selected tab lives in the URL hash, so it can be linked to and works with
// the browser's back and forward buttons.
const subscribe = (callback: () => void) => {
    // Next.js links change the URL without firing "hashchange", the Navigation
    // API covers those. It is missing in older browsers and TypeScript's types.
    const { navigation } = window as Window & { navigation?: EventTarget };
    // "currententrychange" fires synchronously inside history.pushState(), which
    // Next.js calls from useInsertionEffect, where React forbids state updates.
    const deferredCallback = () => queueMicrotask(callback);

    window.addEventListener("hashchange", callback);
    navigation?.addEventListener("currententrychange", deferredCallback);
    return () => {
        window.removeEventListener("hashchange", callback);
        navigation?.removeEventListener("currententrychange", deferredCallback);
    };
};
const getHash = () => window.location.hash.slice(1);
const getServerHash = () => "";

const UsesTabs = ({ label, allLabel, sections }: UsesTabsProps) => {
    const hash = useSyncExternalStore(subscribe, getHash, getServerHash);
    const current = sections.some(({ id }) => id === hash) ? hash : ALL;

    return (
        <>
            <nav
                aria-label={label}
                className="mb-8 flex gap-1 overflow-x-auto border-b"
            >
                {[{ id: ALL, title: allLabel }, ...sections].map(
                    ({ id, title }) => (
                        // A plain <a> would add a history entry that Next.js
                        // ignores when the user navigates back to it.
                        <Link
                            key={id}
                            href={{ pathname: "/uses", hash: id }}
                            scroll={false}
                            aria-current={current === id ? "true" : undefined}
                            className={cn(
                                "hover:text-foreground focus-visible:ring-ring rounded-t-md border-b-2 border-transparent px-3 py-2 text-sm font-semibold whitespace-nowrap transition-colors duration-200 outline-none focus-visible:ring-2 focus-visible:ring-inset",
                                current === id
                                    ? "border-primary text-foreground"
                                    : "text-muted-foreground",
                            )}
                        >
                            {title}
                        </Link>
                    ),
                )}
            </nav>
            {sections.map(({ id, title, content }) => (
                <section
                    key={id}
                    aria-labelledby={`uses-${id}`}
                    hidden={current !== ALL && current !== id}
                    className="mb-10"
                >
                    <h2 id={`uses-${id}`} className="mb-5 text-xl font-bold">
                        {title}
                    </h2>
                    {content}
                </section>
            ))}
        </>
    );
};

export default UsesTabs;
