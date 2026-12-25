/*
 * © 2025 Aleksandr Gumroian (https://aleksan4eg.dev)
 *
 * This is free software, licensed under the GNU General Public License v3.
 * See /LICENSE for more information.
 */

import Image from "next/image";

import { type HardwareItem } from "@/components/pages/uses/data";

const cardStyles =
    "border-input flex h-full min-h-24 items-center gap-3 rounded-lg border p-3 shadow-xs";

const Hardware = ({ items }: { items: HardwareItem[] }) => (
    <ul className="grid gap-3 sm:grid-cols-2">
        {items.map(({ name, description, url, image }) => {
            const content = (
                <>
                    {image && (
                        <Image
                            src={image}
                            alt=""
                            width={144}
                            height={144}
                            className="size-18 shrink-0 object-contain drop-shadow-md transition-transform duration-200 group-hover:scale-105"
                        />
                    )}
                    <span className="flex min-w-0 flex-col gap-0.5">
                        <span className="font-semibold">{name}</span>
                        {description && (
                            <span className="text-muted-foreground text-sm">
                                {description}
                            </span>
                        )}
                    </span>
                </>
            );

            return (
                <li key={name}>
                    {url ? (
                        <a
                            href={url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`${cardStyles} group hover:border-primary/50 focus-visible:border-primary transition-colors duration-200`}
                        >
                            {content}
                        </a>
                    ) : (
                        <div className={cardStyles}>{content}</div>
                    )}
                </li>
            );
        })}
    </ul>
);

export default Hardware;
