/*
 * © 2025 Aleksandr Gumroian (https://aleksan4eg.dev)
 *
 * This is free software, licensed under the GNU General Public License v3.
 * See /LICENSE for more information.
 */

import { useTranslations } from "next-intl";

import ExternalLink from "@/components/atoms/link-external";
import Coding from "@/components/pages/uses/coding";
import { extensions, hardware, software } from "@/components/pages/uses/data";
import Extensions from "@/components/pages/uses/extensions";
import Hardware from "@/components/pages/uses/hardware";
import Software from "@/components/pages/uses/software";
import UsesTabs, { type UsesSection } from "@/components/pages/uses/tabs";
import { generatePageMetadata, MetadataProps } from "@/lib/metadata";

export async function generateMetadata({ params }: MetadataProps) {
    const { locale } = await params;
    return generatePageMetadata(locale, "UsesPage");
}

const UsesPage = () => {
    const t = useTranslations("UsesPage");

    const sections: UsesSection[] = [];
    if (hardware.length > 0) {
        sections.push({
            id: "hardware",
            title: t("Tabs.hardware"),
            content: <Hardware items={hardware} />,
        });
    }
    if (software.length > 0) {
        sections.push({
            id: "software",
            title: t("Tabs.software"),
            content: <Software items={software} />,
        });
    }
    if (extensions.length > 0) {
        sections.push({
            id: "browser",
            title: t("Tabs.browser"),
            content: <Extensions items={extensions} />,
        });
    }
    sections.push({
        id: "coding",
        title: t("Tabs.coding"),
        content: <Coding />,
    });

    return (
        <>
            <h1 className="mb-5 text-2xl font-bold">{t("title")}</h1>
            <p className="mb-6">{t("intro")}</p>
            <UsesTabs
                label={t("Tabs.label")}
                allLabel={t("Tabs.all")}
                sections={sections}
            />
            <p className="border-input bg-muted/50 mb-10 rounded-lg border border-dashed p-4">
                {t.rich("notice", {
                    link: (chunks) => (
                        <ExternalLink href="https://uses.tech">
                            {chunks}
                        </ExternalLink>
                    ),
                })}
            </p>
        </>
    );
};

export default UsesPage;
