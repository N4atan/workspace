"use client";



import { authClient } from "@/src/lib/better-auth/auth-client";
import { Session } from "better-auth";
import { ArrowRight, Barcode, Boxes, Car, CarFront, Clock, Hammer, ScanBarcode, UserGroup } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";



export default function HomePage() {

    const { data: session } = authClient.useSession()

    return (
        <>

            <section className="pt-16 pb-12 text-center">
                <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-slate-900 leading-tight">
                    Bem-vindo, {session?.user.name || session?.user.email}.<br />
                    <span className="bg-gradient-to-r from-indigo-600 to-amber-500 bg-clip-text text-transparent">O que você precisa hoje?</span>
                </h1>
                <p className="mt-4 text-slate-500 max-w-xl mx-auto text-[15px]">
                    Acesse rapidamente os sistemas da empresa. Tudo conectado, seguro e a um clique de distância.
                </p>
            </section>


            <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-8xl">
                <div className="card card-border border-base-content/10 bg-base-100 hover:border-secondary transition-all duration-400">
                    <div className="card-body">
                        <div className="badge badge-soft badge-secondary size-14">
                            <ScanBarcode />
                        </div>

                        {/* Título do Módulo e Status */}
                        <h2 className="text-3xl font-bold">Patrimônio</h2>

                        {/* Descrição do Módulo */}
                        <p className="mt-1 text-sm text-slate-500 leading-relaxed flex-1">
                            Agendamento e reserva de veículos da frota.
                        </p>



                        <Link href={'/patrimonio'} className="link link-secondary link-hover inline-flex items-center gap-2 self-end ">
                            Acessar
                            <ArrowRight size={14} />
                        </Link>
                    </div>
                </div>

                <div className="card card-border border-base-content/10 bg-base-100 hover:border-accent transition-all duration-400">
                    <div className="card-body">
                        <div className="badge badge-soft badge-accent size-14">
                            <Boxes />
                        </div>

                        {/* Título do Módulo e Status */}
                        <h2 className="text-3xl font-bold">Suprimentos</h2>

                        {/* Descrição do Módulo */}
                        <p className="mt-1.5 text-sm text-slate-500 leading-relaxed flex-1">
                            Controle de materiais, entradas e saídas de itens.
                        </p>



                        <Link href={'/home/suprimentos'} className="link link-accent link-hover inline-flex items-center gap-2 self-end ">
                            Acessar
                            <ArrowRight size={14} />
                        </Link>
                    </div>
                </div>

                <div className="card card-border border-base-content/10 bg-base-100 hover:border-warning transition-all duration-400">
                    <div className="card-body">
                        <div className="badge badge-soft badge-warning size-14">
                            <Clock />
                        </div>

                        {/* Título do Módulo e Status */}
                        <h2 className="text-3xl font-bold">Controle do Ponto</h2>

                        {/* Descrição do Módulo */}
                        <p className="mt-1.5 text-sm text-slate-500 leading-relaxed flex-1">
                            Registro de entrada, saída e espelho de ponto
                        </p>



                        <Link href={'/ponto'} className="link link-warning link-hover inline-flex items-center gap-2 self-end ">
                            Acessar
                            <ArrowRight size={14} />
                        </Link>
                    </div>
                </div>

                <div className="card card-border border-base-content/10 bg-base-100 hover:border-error transition-all duration-400">
                    <div className="card-body">
                        <div className="badge badge-soft badge-error size-14">
                            <Hammer />
                        </div>

                        {/* Título do Módulo e Status */}
                        <h2 className="text-3xl font-bold">Manutenção</h2>

                        {/* Descrição do Módulo */}
                        <p className="mt-1.5 text-sm text-slate-500 leading-relaxed flex-1">
                            Controle de solicitações internas de reparo.
                        </p>



                        <Link href={'/manutencao'} className="link link-error link-hover inline-flex items-center gap-2 self-end ">
                            Acessar
                            <ArrowRight size={14} />
                        </Link>
                    </div>
                </div>

                <div className="card card-border border-base-content/10 bg-base-100 hover:border-neutral transition-all duration-400">
                    <div className="card-body">
                        <div className="badge badge-soft badge-neutral size-14">
                            <CarFront />
                        </div>

                        {/* Título do Módulo e Status */}
                        <h2 className="text-3xl font-bold">Reservas do Carro</h2>

                        {/* Descrição do Módulo */}
                        <p className="mt-1.5 text-sm text-slate-500 leading-relaxed flex-1">
                            Agendamento e reserva de veículos da escola.
                        </p>



                        <Link href={'/carro'} className="link link-neutral link-hover inline-flex items-center gap-2 self-end ">
                            Acessar
                            <ArrowRight size={14} />
                        </Link>
                    </div>
                </div>

                <div className="card card-border border-base-content/10 bg-base-100 hover:border-primary transition-all duration-400">
                    <div className="card-body">
                        <div className="badge badge-soft badge-primary size-14">
                            <UserGroup />
                        </div>

                        {/* Título do Módulo e Status */}
                        <h2 className="text-3xl font-bold">Sala de Reuniões - Uni</h2>

                        {/* Descrição do Módulo */}
                        <p className="mt-1.5 text-sm text-slate-500 leading-relaxed flex-1">
                            Consulte a disponibilidade da sala de reuniões e/ou reserve para uso.
                        </p>



                        <Link href={'/home/agendamento'} className="link link-primary link-hover inline-flex items-center gap-2 self-end ">
                            Acessar
                            <ArrowRight size={14} />
                        </Link>
                    </div>
                </div>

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