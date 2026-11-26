"use client";



import { authClient } from "@/src/lib/better-auth/auth-client";
import { Session } from "better-auth";
import { ArrowRight, Barcode, Boxes, Car, CarFront, Clock, Hammer, ScanBarcode } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";



export default function AuthHome() {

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


            <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                <Link href={'/patrimonio'} className="card card-border border-base-content/10 bg-base-100 hover:border-secondary transition-all duration-400">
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



                        <a className="link link-secondary link-hover inline-flex items-center gap-2 self-end ">
                            Acessar
                            <ArrowRight size={14} />
                        </a>
                    </div>
                </Link>

                <Link href={'/suprimentos'} className="card card-border border-base-content/10 bg-base-100 hover:border-accent transition-all duration-400">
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



                        <a className="link link-accent link-hover inline-flex items-center gap-2 self-end ">
                            Acessar
                            <ArrowRight size={14} />
                        </a>
                    </div>
                </Link>

                <Link href={'/ponto'} className="card card-border border-base-content/10 bg-base-100 hover:border-warning transition-all duration-400">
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



                        <a className="link link-warning link-hover inline-flex items-center gap-2 self-end ">
                            Acessar
                            <ArrowRight size={14} />
                        </a>
                    </div>
                </Link>

                <Link href={'/manutencao'} className="card card-border border-base-content/10 bg-base-100 hover:border-error transition-all duration-400">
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



                        <a className="link link-error link-hover inline-flex items-center gap-2 self-end ">
                            Acessar
                            <ArrowRight size={14} />
                        </a>
                    </div>
                </Link>

                <Link href={'/carro'} className="card card-border border-base-content/10 bg-base-100 hover:border-neutral transition-all duration-400">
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



                        <a className="link link-neutral link-hover inline-flex items-center gap-2 self-end ">
                            Acessar
                            <ArrowRight size={14} />
                        </a>
                    </div>
                </Link>

            </section>

        </>
    )
}