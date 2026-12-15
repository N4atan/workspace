"use client";

import { Check, HatGlasses, IdCard, Palette, SquareArrowDownExit, SquareArrowRightExit, User } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

export interface BgColorPreset {
    id: string;
    label: string;
    value: string;
    swatch: string;
    isDark: boolean;
}

export const BG_COLOR_PRESETS: BgColorPreset[] = [
    { id: "default", label: "Padrão", value: "", swatch: "#ffffff", isDark: false },
    { id: "blue", label: "Azul", value: "#2563eb", swatch: "#2563eb", isDark: true },
    { id: "teal", label: "Verde-azulado", value: "#0f766e", swatch: "#0f766e", isDark: true },
    { id: "green", label: "Verde", value: "#15803d", swatch: "#15803d", isDark: true },
    { id: "purple", label: "Roxo", value: "#6d28d9", swatch: "#6d28d9", isDark: true },
    { id: "slate", label: "Grafite", value: "#1e293b", swatch: "#1e293b", isDark: true },
    { id: "soft-gray", label: "Cinza claro", value: "#f1f5f9", swatch: "#f1f5f9", isDark: false },
];

const STORAGE_KEY = "workspace:page-bg-color";

export function usePageBackgroundColor() {
    const [bgColor, setBgColor] = useState<string>("");

    useEffect(() => {
        const saved = window.localStorage.getItem(STORAGE_KEY) ?? "";
        const isValid = BG_COLOR_PRESETS.some((preset) => preset.value === saved);
        if (isValid) {
            setBgColor(saved);
        }
    }, []);

    const updateBgColor = (color: string) => {
        setBgColor(color);
        if (color) {
            window.localStorage.setItem(STORAGE_KEY, color);
        } else {
            window.localStorage.removeItem(STORAGE_KEY);
        }
    };

    const isDark = BG_COLOR_PRESETS.find((preset) => preset.value === bgColor)?.isDark ?? false;

    return { bgColor, isDark, updateBgColor };
}

interface ProfileDropdownProps {
    name?: string | null;
    email?: string | null;
    isAdmin: boolean;
    bgColor: string;
    onSelectBgColor: (color: string) => void;
    onLogout: () => void;
}

export function ProfileDropdown({
    name,
    email,
    isAdmin,
    bgColor,
    onSelectBgColor,
    onLogout,
}: ProfileDropdownProps) {
    const initial = name ? name.slice(0, 1).toUpperCase() : "";

    return (
        <div className="dropdown dropdown-end">
            <div tabIndex={0} role="button" className="btn btn-ghost btn-circle avatar">
                <div className="w-10 rounded-full">
                    <div className="bg-base-300 w-full h-full flex items-center justify-center text-lg">
                        {initial}
                    </div>
                </div>
            </div>
            <ul tabIndex={-1} className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-60 p-2 shadow">
                <li>
                    <div className="font-bold">
                        <User size={12} />
                        {name}
                    </div>
                </li>

                <li>
                    <div className="">
                        <IdCard size={12} />
                        {email}
                    </div>
                </li>

                {isAdmin && (
                    <li>
                        <Link href="/admin">
                            <div className="flex items-center gap-2">
                                <HatGlasses size={12} />
                                Painel de Administrador
                            </div>
                        </Link>
                    </li>
                )}


                <li><div className="divider my-0"></div></li>
                <li className="menu-title px-2 pt-1 pb-1">
                    <span className="flex items-center gap-1.5 text-xs font-semibold text-base-content/70">
                        <Palette size={14} /> Cor de fundo
                    </span>
                </li>
                <li>
                    <div className="flex flex-wrap gap-2 px-2 py-1.5 hover:bg-transparent active:bg-transparent cursor-default">
                        {BG_COLOR_PRESETS.map((preset) => {
                            const isSelected = bgColor === preset.value;
                            const isLight = preset.value === "" || preset.value === "#f1f5f9";
                            return (
                                <button
                                    key={preset.id}
                                    type="button"
                                    title={preset.label}
                                    aria-label={`Cor de fundo: ${preset.label}`}
                                    aria-pressed={isSelected}
                                    onClick={() => onSelectBgColor(preset.value)}
                                    style={{ backgroundColor: preset.swatch }}
                                    className={`w-6 h-6 rounded-full border flex items-center justify-center transition-transform hover:scale-110 cursor-pointer ${isSelected
                                        ? "ring-2 ring-primary ring-offset-2 border-primary"
                                        : "border-base-content/30"
                                        }`}
                                >
                                    {isSelected && (
                                        <Check
                                            size={12}
                                            className={isLight ? "text-base-content" : "text-white"}
                                        />
                                    )}
                                </button>
                            );
                        })}
                    </div>
                </li>
                <li><div className="divider my-0"></div></li>
                <li onClick={onLogout}><a>
                    <SquareArrowRightExit size={12} />
                    Sair
                </a></li>
            </ul>
        </div>
    );
}
