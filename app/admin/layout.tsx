"use client"; // Necessário para usar useState

import { House, Menu, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { Barcode, Boxes, Car, CarFront, Clock, Hammer, ScanBarcode, UserGroup } from "lucide-react";
import { authClient } from "@/src/lib/better-auth/auth-client";
import { usePathname } from "next/navigation";


export default function RootLayout({ children }: { children: React.ReactNode }) {
    // Estado para controlar a sidebar

    const { data: session } = authClient.useSession();



    const onLogout = async () => {
        await authClient.signOut({
            fetchOptions: {
                onSuccess: () => {
                    location.href = '/auth'; // redirect to login page
                },
            },
        });
    }

    return (
        <div className="drawer" data-theme="light">
            {/* Input invisível que controla o daisyUI */}
            <input
                id="my-drawer-2"
                type="checkbox"
                className="drawer-toggle"
            />

            <div className="drawer-content flex flex-col h-screen overflow-hidden">
                {/* Navbar */}
                <div className="navbar sticky left-0 top-0 z-50 bg-base-100 border-b border-base-content/20 w-full">
                    <div className="flex-none lg:hidden">
                        <label htmlFor="my-drawer-2" aria-label="open sidebar" className="btn btn-square btn-ghost drawer-button">
                            <Menu />
                        </label>
                    </div>
                    <div className="mx-2 flex-1 px-2 capitalize">Workspace | Admin</div>

                    <div className="dropdown dropdown-end">
                        <div tabIndex={0} role="button" className="btn btn-ghost btn-circle avatar">
                            <div className="w-10  rounded-full">
                                <div className="bg-base-300 w-full h-full flex items-center justify-center text-lg">
                                    {session?.user.name.slice(0, 1).toUpperCase()}
                                </div>
                            </div>
                        </div>
                        <ul
                            tabIndex={-1}
                            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
                            <li>
                                <div className="font-bold">{session?.user.name}</div>
                            </li>
                            <li>
                                <div className="font-bold">{session?.user.email}</div>
                            </li>
                            <li>
                                <div className="font-bold">{session?.user.role}</div>
                            </li>
                            <li><div className="divider my-0"></div></li>
                            <li onClick={onLogout}><a>Logout</a></li>
                        </ul>
                    </div>
                </div>

                {/* Container que divide Sidebar e Main */}
                <div className="flex flex-1 overflow-hidden">

                    {/* ASIDE FIXA */}
                    <aside className="w-60 shrink-0 border-r border-base-content/20 bg-base-100 h-full overflow-y-auto hidden lg:block">
                        <ul className="menu p-4 w-full">

                            <li>
                                <h2 className="menu-title">Principal</h2>
                                <ul>
                                    <li>
                                        <Link href={'/admin/usuarios'}>
                                            <UserGroup size={16} />
                                            Usuários
                                        </Link>
                                    </li>

                                    <li>
                                        <Link href={'/home'}>
                                            <House size={16} />
                                            Página Inicial
                                        </Link>
                                    </li>
                                </ul>
                            </li>

                            <li>
                                <h2 className="menu-title mt-4">Sistemas</h2>
                                <ul>
                                    <li>
                                        <a>
                                            <ScanBarcode size={16} />
                                            Patrimônio
                                        </a>
                                    </li>
                                    <li>
                                        <a>
                                            <Boxes size={16} />
                                            Suprimentos
                                        </a>
                                    </li>
                                    <li>
                                        <a>
                                            <Clock size={16} />
                                            Controle do Ponto
                                        </a>
                                    </li>
                                    <li>
                                        <a>
                                            <Hammer size={16} />
                                            Manutenção
                                        </a>
                                    </li>
                                    <li>
                                        <a>
                                            <Car size={16} />
                                            Reservas do Carro
                                        </a>
                                    </li>
                                    <li>
                                        <a>
                                            <UserGroup size={16} />
                                            Sala de Reuniões
                                        </a>
                                    </li>
                                </ul>
                            </li>

                        </ul>
                    </aside>

                    {/* Page content */}
                    <main className="flex-1 overflow-y-auto p-1 md:p-8 lg:p-24 flex flex-col items-start justify-start gap-8 bg-base-100">
                        {children}
                    </main>
                </div>
            </div>

        </div>
    );
}