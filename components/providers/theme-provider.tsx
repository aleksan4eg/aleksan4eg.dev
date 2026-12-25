"use client";

import { ThemeProvider as NextThemesProvider } from "next-themes";

// next-themes renders an inline script that sets the theme before first paint.
// It only has to run from the server's HTML. When the provider mounts on the
// client (e.g. after switching the locale), React warns about executable
// scripts, so it is marked as inert data there.
const scriptProps = {
    type: typeof window === "undefined" ? "text/javascript" : "text/plain",
};

export default function ThemeProvider({
    children,
    ...props
}: React.ComponentProps<typeof NextThemesProvider>) {
    return (
        <NextThemesProvider scriptProps={scriptProps} {...props}>
            {children}
        </NextThemesProvider>
    );
}
