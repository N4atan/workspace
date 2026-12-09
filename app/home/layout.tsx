"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { authClient } from "@/src/lib/better-auth/auth-client";
import { usePathname } from "next/navigation";
import { normalizeRoles } from "@/src/lib/better-auth/roles";
import { getAccessibleLinks } from "@/src/lib/navigation";

export default function RootLayout({ children }: { children: React.ReactNode }) {
    const [isDrawerOpen, setIsDrawerOpen] = useState(false);
    const { data: session } = authClient.useSession();

    const path = usePathname();
    const userRoles = normalizeRoles(session?.user.role);
    const links = getAccessibleLinks(userRoles);

    const onLogout = async () => {
        await authClient.signOut({
            fetchOptions: {
                onSuccess: () => {
                    location.href = '/auth';
                },
            },
        });
    }

    return (
        <div className="drawer" data-theme="light">
            <input
                id="my-drawer-2"
                type="checkbox"
                className="drawer-toggle"
                checked={isDrawerOpen}
                onChange={(e) => setIsDrawerOpen(e.target.checked)}
            />

            <div className="drawer-content flex flex-col">
                <div className="navbar sticky left-0 top-0 z-50 bg-base-100 border-b border-base-content/20 w-full no-print">
                    <div className="flex-none lg:hidden">
                        <label htmlFor="my-drawer-2" aria-label="open sidebar" className="btn btn-square btn-ghost drawer-button">
                            <Menu />
                        </label>
                    </div>
                    <div className="mx-2 flex-1 px-2 capitalize">Workspace | {path.split('/')[2]}</div>
                    <div className="hidden flex-none lg:block">
                        <ul className="menu menu-horizontal">
                            {links.map((link) => {
                                const Icon = link.icon;
                                return (
                                    <li key={link.to}>
                                        <Link href={link.to}>
                                            <Icon size={16} /> {link.label}
                                        </Link>
                                    </li>
                                );
                            })}
                        </ul>
                    </div>

                    <div className="dropdown dropdown-end">
                        <div tabIndex={0} role="button" className="btn btn-ghost btn-circle avatar">
                            <div className="w-10 rounded-full">
                                <div className="bg-base-300 w-full h-full flex items-center justify-center text-lg">
                                    {session?.user.name.slice(0, 1).toUpperCase()}
                                </div>
                            </div>
                        </div>
                        <ul tabIndex={-1} className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
                            <li><div className="font-bold">{session?.user.name}</div></li>
                            <li><div className="font-bold">{session?.user.email}</div></li>
                            <li><div className="font-bold">{session?.user.role}</div></li>
                            <li><div className="divider my-0"></div></li>
                            <li onClick={onLogout}><a>Logout</a></li>
                        </ul>
                    </div>
                </div>

                <main className="p-1 md:p-8 lg:p-24 flex flex-col items-center justify-start gap-8 min-h-screen bg-base-100">
                    {children}
                </main>
            </div>

            <div className="drawer-side z-50">
                <label
                    htmlFor="my-drawer-2"
                    aria-label="close sidebar"
                    className="drawer-overlay"
                    onClick={() => setIsDrawerOpen(false)}
                ></label>

                <ul className="menu bg-base-200 min-h-full w-80 p-4 gap-4">
                    <li className="mb-4">
                        <div className="flex justify-between items-center w-full px-2">
                            <span className="font-bold text-lg">Menu</span>
                            <button
                                onClick={() => setIsDrawerOpen(false)}
                                className="btn btn-sm btn-ghost btn-circle"
                            >
                                <X size={18} />
                            </button>
                        </div>
                    </li>

                    {links.map((link) => {
                        const Icon = link.icon;
                        return (
                            <li key={link.to}>
                                <Link href={link.to} onClick={() => setIsDrawerOpen(false)}>
                                    <Icon size={16} /> {link.label}
                                </Link>
                            </li>
                        );
                    })}
                </ul>
            </div>
        </div>
    );
}