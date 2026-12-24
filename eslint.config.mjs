/*
 * © 2025 Aleksandr Gumroian (https://aleksan4eg.dev)
 *
 * This is free software, licensed under the GNU General Public License v3.
 * See /LICENSE for more information.
 */

import nextCoreWebVitals from "eslint-config-next/core-web-vitals";
import nextTypescript from "eslint-config-next/typescript";
import prettierRecommended from "eslint-plugin-prettier/recommended";

const eslintConfig = [
    {
        ignores: [
            ".next/**",
            "build/**",
            "dist/**",
            "out/**",
            "next-env.d.ts",
            "i18n/messages/*.d.json.ts",
        ],
    },
    ...nextCoreWebVitals,
    ...nextTypescript,
    prettierRecommended,
    {
        rules: {
            "import/order": [
                "warn",
                {
                    groups: [
                        "object",
                        "builtin",
                        "external",
                        "internal",
                        "parent",
                        "sibling",
                        "index",
                    ],
                    alphabetize: {
                        order: "asc",
                        caseInsensitive: true,
                    },
                    "newlines-between": "always",
                },
            ],
            // jsx-a11y rules for accessibility
            "jsx-a11y/alt-text": "warn",
            "jsx-a11y/aria-props": "warn",
            "jsx-a11y/aria-proptypes": "warn",
            "jsx-a11y/aria-unsupported-elements": "warn",
            "jsx-a11y/role-has-required-aria-props": "warn",
            "jsx-a11y/role-supports-aria-props": "warn",
            // Avoid hardcoded labels
            "react/jsx-no-literals": "error",
            // Avoid using next/link, use next/navigation instead
            "no-restricted-imports": [
                "error",
                {
                    name: "next/link",
                    message: "Please import from `@/i18n/navigation` instead.",
                },
                {
                    name: "next/navigation",
                    importNames: [
                        "redirect",
                        "permanentRedirect",
                        "useRouter",
                        "usePathname",
                    ],
                    message: "Please import from `@/i18n/navigation` instead.",
                },
            ],
        },
    },
];

export default eslintConfig;
