/*
 * © 2025 Aleksandr Gumroian (https://aleksan4eg.dev)
 *
 * This is free software, licensed under the GNU General Public License v3.
 * See /LICENSE for more information.
 */

import Image from "next/image";

import Icon from "@/components/atoms/icon";
import { type SoftwareItem } from "@/components/pages/uses/data";

const Software = ({ items }: { items: SoftwareItem[] }) => (
    <ul className="grid grid-cols-3 gap-x-2 gap-y-6 rounded-2xl border bg-linear-to-br from-blue-100 via-blue-50 to-blue-200 px-3 py-8 sm:grid-cols-5 sm:px-6 dark:from-blue-950 dark:via-blue-950/30 dark:to-blue-900/60">
        {items.map(({ name, url, image, icon, color }) => (
            <li key={name}>
                <a
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group focus-visible:ring-ring flex flex-col items-center gap-2 rounded-lg text-center text-sm underline-offset-3 outline-none hover:underline focus-visible:ring-2"
                >
                    {image ? (
                        <Image
                            src={image}
                            alt=""
                            width={128}
                            height={128}
                            className="size-16 object-contain drop-shadow-md transition-transform duration-200 group-hover:scale-105"
                        />
                    ) : (
                        <span
                            aria-hidden="true"
                            className="bg-card flex size-16 items-center justify-center rounded-2xl border text-2xl font-bold shadow-md transition-transform duration-200 group-hover:scale-105"
                            style={{ color }}
                        >
                            {icon ? (
                                <Icon path={icon} className="size-9" />
                            ) : (
                                name.charAt(0)
                            )}
                        </span>
                    )}
                    <span className="max-w-full truncate">{name}</span>
                </a>
            </li>
        ))}
    </ul>
);

export default Software;
