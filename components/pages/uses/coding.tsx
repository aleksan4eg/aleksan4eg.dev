/*
 * © 2025 Aleksandr Gumroian (https://aleksan4eg.dev)
 *
 * This is free software, licensed under the GNU General Public License v3.
 * See /LICENSE for more information.
 */

import { useTranslations } from "next-intl";

import ExternalLink from "@/components/atoms/link-external";

const Coding = () => {
    const t = useTranslations("UsesPage.Coding");

    return (
        <p>
            {t.rich("description", {
                editor: (chunks) => (
                    <ExternalLink href="https://code.visualstudio.com/">
                        {chunks}
                    </ExternalLink>
                ),
                theme: (chunks) => (
                    <ExternalLink href="https://github.com/ayu-theme/vscode-ayu">
                        {chunks}
                    </ExternalLink>
                ),
                font: (chunks) => (
                    <ExternalLink href="https://github.com/tonsky/FiraCode">
                        {chunks}
                    </ExternalLink>
                ),
            })}
        </p>
    );
};

export default Coding;
