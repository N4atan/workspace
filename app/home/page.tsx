"use client";



import { authClient } from "@/src/lib/better-auth/auth-client";
import { normalizeRoles } from "@/src/lib/better-auth/roles";
import { getAccessibleLinks } from "@/src/lib/navigation";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";



const CARD_BORDER_CLASS: Record<string, string> = {
    primary: "hover:border-primary",
    secondary: "hover:border-secondary",
    accent: "hover:border-accent",
    warning: "hover:border-warning",
    error: "hover:border-error",
    neutral: "hover:border-neutral",
};

const BADGE_COLOR_CLASS: Record<string, string> = {
    primary: "badge-primary",
    secondary: "badge-secondary",
    accent: "badge-accent",
    warning: "badge-warning",
    error: "badge-error",
    neutral: "badge-neutral",
};

const LINK_COLOR_CLASS: Record<string, string> = {
    primary: "link-primary",
    secondary: "link-secondary",
    accent: "link-accent",
    warning: "link-warning",
    error: "link-error",
    neutral: "link-neutral",
};

export default function HomePage() {

    const { data: session } = authClient.useSession()
    const userRoles = normalizeRoles(session?.user.role);
    const moduleLinks = getAccessibleLinks(userRoles).filter((link) => link.to !== "/home");


    return (
        <>

            <section className="pt-16 pb-12 text-center">
                <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-slate-900 group-data-[bg-dark=true]:text-white leading-tight transition-colors duration-200">
                    Bem-vindo, {session?.user.name || session?.user.email}.<br />
                    <span className="bg-gradient-to-r from-indigo-600 to-amber-500 group-data-[bg-dark=true]:from-sky-300 group-data-[bg-dark=true]:to-amber-300 bg-clip-text text-transparent">
                        O que você precisa hoje?
                    </span>
                </h1>
                <p className="mt-4 text-slate-500 group-data-[bg-dark=true]:text-white/80 max-w-xl mx-auto text-[15px] transition-colors duration-200">
                    Acesse rapidamente os sistemas da empresa. Tudo conectado, seguro e a um clique de distância.
                </p>
            </section>


            <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-8xl">
                {moduleLinks.map((link) => {
                    const Icon = link.icon;
                    const cardBorder = CARD_BORDER_CLASS[link.primaryColor] ?? "";
                    const badgeColor = BADGE_COLOR_CLASS[link.primaryColor] ?? "";
                    const linkColor = LINK_COLOR_CLASS[link.primaryColor] ?? "";

                    return (
                        <div
                            key={link.to}
                            className={`card card-border border-base-content/10 bg-base-100 ${cardBorder} transition-all duration-400`}
                        >
                            <div className="card-body">
                                <div className={`badge badge-soft ${badgeColor} size-14`}>
                                    <Icon />
                                </div>

                                <h2 className="text-3xl font-bold">{link.label}</h2>

                                <p className="mt-1.5 text-sm text-slate-500 leading-relaxed flex-1">
                                    {link.description}
                                </p>

                                <Link
                                    href={link.to}
                                    className={`link ${linkColor} link-hover inline-flex items-center gap-2 self-end`}
                                >
                                    Acessar
                                    <ArrowRight size={14} />
                                </Link>
                            </div>
                        </div>
                    );
                })}
            </section>

            {/*
            <section className="w-full max-w-8xl">
                <h2 className="text-base font-semibold text-slate-900 text-">Avisos recentes</h2>

                <div className="mt-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    <div className="bg-white border border-slate-200 rounded-xl p-4 flex items-start gap-3">
                        <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                        </div>
                        <div>
                            <p className="text-sm text-slate-700 leading-snug">Novo veículo adicionado à frota. Reserve pelo sistema.</p>
                            <span className="text-xs text-slate-400 mt-1 inline-block">ontem</span>
                        </div>
                    </div>

                    <div className="bg-white border border-slate-200 rounded-xl p-4 flex items-start gap-3">
                        <div className="w-8 h-8 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                    d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                            </svg>
                        </div>
                        <div>
                            <p className="text-sm text-slate-700 leading-snug">Inventário patrimonial inicia na próxima semana.</p>
                            <span className="text-xs text-slate-400 mt-1 inline-block">há 2 dias</span>
                        </div>
                    </div>
                </div>

            </section >
            */}

        </>
    )
}