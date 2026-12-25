/*
 * © 2025 Aleksandr Gumroian (https://aleksan4eg.dev)
 *
 * This is free software, licensed under the GNU General Public License v3.
 * See /LICENSE for more information.
 */

import ExternalLink from "@/components/atoms/link-external";
import { type BrowserExtension } from "@/components/pages/uses/data";

const Extensions = ({ items }: { items: BrowserExtension[] }) => (
    <ul className="marker:text-muted-foreground list-disc gap-8 space-y-2 pl-5 sm:columns-2">
        {items.map(({ name, url }) => (
            <li key={name} className="break-inside-avoid">
                <ExternalLink href={url}>{name}</ExternalLink>
            </li>
        ))}
    </ul>
);

export default Extensions;
