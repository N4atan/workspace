"use client";

import { authClient } from "@/src/lib/better-auth/auth-client";
import { addMinutes, differenceInMinutes, format, parse, startOfDay } from "date-fns";
import { CheckCheck } from "lucide-react";
import { difference } from "next/dist/build/utils";
import { useState } from "react";
import { DayPicker } from "react-day-picker";

const reasons = [
    "Esquecimento de Ponto", "Falta / Ausência", 'Atestado / Declaração Médica', 'Outro motivo'
] as const;

type ReasonsType = typeof reasons[number];


export default function PagePonto() {
    const { data: session } = authClient.useSession();

    const [date, setDate] = useState<Date | undefined>();

    const [entryTime, setEntryTime] = useState<string>('');
    const [breakStart, setBreakStart] = useState<string>('');
    const [breakEnd, setBreakEnd] = useState<string>('');
    const [exitTime, setExitTime] = useState<string>('');

    const [reasonSelected, setReasonSelected] = useState<ReasonsType | null>(null);

    const resetHorarios = () => {
        setEntryTime('');
        setBreakStart('');
        setBreakEnd('');
        setExitTime('');
    }

    const calcularTempo = () => {
        const dataBase = new Date();
        let totalMinutes = 0;

        // Se tem entrada e saída, calcula o tempo total na empresa
        if (entryTime && exitTime) {
            const inicio = parse(entryTime, 'HH:mm', dataBase);
            const fim = parse(exitTime, 'HH:mm', dataBase);

            let tempoTotalNaEmpresa = differenceInMinutes(fim, inicio);

            // Se a saída for no dia seguinte (ex: entrou 22h, saiu 02h)
            if (tempoTotalNaEmpresa < 0) {
                tempoTotalNaEmpresa += 24 * 60;
            }

            // Subtrai o intervalo, se ele foi preenchido
            let tempoIntervalo = 0;
            if (breakStart && breakEnd) {
                const inicioInt = parse(breakStart, 'HH:mm', dataBase);
                const fimInt = parse(breakEnd, 'HH:mm', dataBase);
                tempoIntervalo = differenceInMinutes(fimInt, inicioInt);

                // Se o intervalo cruzar a meia-noite (improvável, mas seguro)
                if (tempoIntervalo < 0) tempoIntervalo += 24 * 60;
            }

            // Horas trabalhadas = Tempo total - Intervalo
            totalMinutes = tempoTotalNaEmpresa - tempoIntervalo;
        }

        // Formata para HH:mm
        const dataZerada = startOfDay(dataBase);
        const dataMinutos = addMinutes(dataZerada, totalMinutes);
        return format(dataMinutos, 'HH:mm');
    };

    return (
        <>

            {/* CABEÇALHO (Oculto na impressão) */}
            <header className="bg-primary text-primary-content border-b border-primary-focus shadow-sm no-print">
                <div className="max-w-3xl mx-auto px-4 py-3.5 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                        <div className="w-9 h-9 rounded-lg bg-white/20 border border-white/30 flex items-center justify-center font-extrabold text-lg text-white shadow-sm">
                            S
                        </div>
                        <div>
                            <h1 className="text-base font-bold leading-tight">Ajuste de Ponto — Senac São Leopoldo</h1>
                            <p className="text-xs text-primary-content/80">Folha de Ocorrências 2027 • Envio para o RH</p>
                        </div>
                    </div>

                    <div className="flex items-center gap-2">
                        <button className="btn btn-sm btn-ghost text-white border-white/25 hover:bg-white/10">
                            Exportar Excel (CSV)
                        </button>
                        <button className="btn btn-sm bg-white text-primary hover:bg-base-100 border-none shadow-sm">
                            Imprimir / PDF RH
                        </button>
                    </div>
                </div>
            </header>

            {/* CONTEÚDO PRINCIPAL */}
            <main className="max-w-3xl w-full mx-auto px-4 py-5 flex-1 space-y-4 print-container">

                {/* CABEÇALHO EXCLUSIVO PARA IMPRESSÃO */}
                <div className="hidden print-only border-b-2 border-primary pb-3 mb-4">
                    <div className="flex justify-between items-start">
                        <div>
                            <span className="text-xs font-bold uppercase tracking-wider text-primary">Senac RS — Unidade São Leopoldo</span>
                            <h2 className="text-lg font-extrabold text-primary">Formulário de Justificativa e Ajuste de Ponto</h2>
                        </div>
                        <div className="text-right text-xs">
                            <div className="font-bold text-base-content">Período: 16/01/2027 a 15/02/2027</div>
                            <div className="text-base-content/60">Emitido em: --/--/----</div>
                        </div>
                    </div>
                    <div className="mt-3 pt-2 border-t border-base-300 flex items-center justify-between gap-4">
                        <div className="text-sm">
                            <span className="text-base-content/60 font-medium">Colaborador(a):</span>
                            <strong className="text-base-content ml-1">________________________________________</strong>
                        </div>
                        <div className="bg-primary/10 border-2 border-primary rounded-lg px-3.5 py-1.5 text-right shrink-0">
                            <div className="text-[9px] font-bold uppercase tracking-wider text-primary">Total de Horas no Período</div>
                            <div className="text-base font-extrabold text-primary leading-tight">00h 00m</div>
                        </div>
                    </div>
                </div>

                {/* 1. NOME DO COLABORADOR */}
                <section className="card bg-base-100  border border-base-content/10 no-print">
                    <div className="card-body p-4">
                        <h2 className='card-title text-primary'>
                            Identificação do Colaborador
                        </h2>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <fieldset className="fieldset">
                                <legend className="fieldset-legend">Nome do Colaborador</legend>
                                <input type="text" className="input" disabled value={session?.user?.name} />
                            </fieldset>

                            <fieldset className="fieldset">
                                <legend className="fieldset-legend">Email do Colaborador</legend>
                                <input type="text" className="input" disabled value={session?.user?.email} />
                            </fieldset>
                        </div>
                        <p className="label text-wrap">Seu nome e email serão inseridos automaticamente na folha gerada.</p>

                    </div>
                </section>

                {/* 2. PERÍODOS DE 2027 */}
                <section className="card bg-base-100  border border-base-content/10 no-print">
                    <div className="card-body p-3">

                        <div className="flex items-center justify-between">
                            <h2 className='card-title text-primary'>
                                Formulário de Justificativa e Ajuste de Ponto
                            </h2>
                            <span className="text-xs font-semibold text-base-content/60">16/01/2027 a 15/02/2027</span>
                        </div>

                        {/* Linha 1: Periodo de Apuração */}
                        <fieldset className="fieldset">
                            <legend className="fieldset-legend">Período de Apuração (2027)</legend>

                            <div className="filter ">
                                <input className="btn btn-sm checked:btn-primary" type="radio" name="periodo-apuracao" aria-label="16 Jan - 15 Fev" />
                                <input className="btn btn-sm checked:btn-primary" type="radio" name="periodo-apuracao" aria-label="16 Fev - 15 Mar" />
                                <input className="btn btn-sm checked:btn-primary" type="radio" name="periodo-apuracao" aria-label="15 Mar - 16 Abr" />
                                <input className="btn btn-sm btn-soft btn-error filter-reset" type="radio" name="periodo-apuracao" aria-label="x" />
                            </div>
                        </fieldset>


                        {/* Linha 2: Dia + Motivo */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">

                            <fieldset className="fieldset">
                                <legend className="fieldset-legend">
                                    Selecione o Dia da Ocorrência
                                    <span className="text-error">*</span>
                                </legend>

                                <button popoverTarget="rdp-popover" className="input" style={{ anchorName: "--rdp" } as React.CSSProperties}>
                                    {date ? date.toLocaleDateString() : "Selecione o Dia"}
                                </button>

                                <div popover="auto" id="rdp-popover" className="dropdown border border-base-content/20 shadow-md rounded-md" style={{ positionAnchor: "--rdp" } as React.CSSProperties}>
                                    <DayPicker className="react-day-picker" mode="single" selected={date} onSelect={setDate} />
                                </div>
                            </fieldset>

                            <fieldset className="fieldset">
                                <legend className="fieldset-legend">
                                    Motivo da Ocorrência
                                    <span className="text-error">*</span>
                                </legend>

                                <select
                                    className="select select-bordered w-full focus:border-primary"
                                    onChange={(e) => setReasonSelected(e.currentTarget.value as ReasonsType)}
                                >
                                    {reasons.map((r) => (
                                        <option value={r} key={r}>
                                            {r}
                                        </option>
                                    ))}
                                </select>
                            </fieldset>
                        </div>

                        {/* Linha 3: Horários (Estilo Cartão com 4 inputs) */}
                        <div className="mb-4">
                            <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                                <span className="text-xs font-bold text-base-content/70">Horários (preencha os dados do dia)</span>

                                <div className="flex items-center gap-3">
                                    <div className="flex items-center gap-2 bg-primary/10 border border-primary/30 px-3 py-1 rounded-lg">
                                        <span className="text-[11px] font-bold uppercase tracking-wide text-primary">Total Trabalhado:</span>
                                        <span className="text-sm font-extrabold text-primary">
                                            {calcularTempo()}
                                        </span>
                                    </div>
                                    <button
                                        type="button"
                                        onClick={resetHorarios}
                                        className="text-[11px] font-medium text-base-content/40 hover:text-error cursor-pointer transition-colors"
                                    >
                                        Limpar horários
                                    </button>
                                </div>
                            </div>

                            {/* Bloco de Cartões Estilizados */}
                            <div className="flex flex-col md:flex-row gap-3">

                                {/* Cartão 1: Expediente */}
                                <div className="flex-1 p-3 rounded-lg border border-base-300 bg-base-200/50">
                                    <div className="flex items-center justify-between mb-2">
                                        <span className="text-xs font-bold text-primary flex items-center gap-1.5">
                                            <span className="w-2 h-2 rounded-full bg-primary block"></span>
                                            Expediente
                                        </span>
                                        <button
                                            type="button"
                                            className="text-[10px] font-semibold text-base-content/60 hover:text-primary bg-base-100 border border-base-300 px-2 py-0.5 rounded cursor-pointer transition-colors"
                                            onClick={() => {
                                                setEntryTime('08:00');
                                                setExitTime('17:00');
                                            }}
                                        >
                                            08:00 – 17:00
                                        </button>
                                    </div>
                                    <div className="grid grid-cols-2 gap-2">
                                        <div>
                                            <label className="block text-[10px] font-bold text-base-content/50 mb-1 uppercase tracking-wider">Entrada</label>
                                            <input
                                                type="time"
                                                className="input input-bordered input-sm w-full font-semibold focus:border-primary"
                                                value={entryTime}
                                                onChange={(e) => setEntryTime(e.currentTarget.value)}
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-[10px] font-bold text-base-content/50 mb-1 uppercase tracking-wider">Saída</label>
                                            <input
                                                type="time"
                                                className="input input-bordered input-sm w-full font-semibold focus:border-primary"
                                                value={exitTime}
                                                onChange={(e) => setExitTime(e.currentTarget.value)}
                                            />
                                        </div>
                                    </div>
                                </div>

                                {/* Cartão 2: Intervalo */}
                                <div className="flex-1 p-3 rounded-lg border border-base-300 bg-base-200/50">
                                    <div className="flex items-center justify-between mb-2">
                                        <span className="text-xs font-bold text-base-content/60 flex items-center gap-1.5">
                                            <span className="w-2 h-2 rounded-full bg-base-content/30 block"></span>
                                            Intervalo (Opcional)
                                        </span>
                                        <button
                                            type="button"
                                            className="text-[10px] font-semibold text-base-content/60 hover:text-primary bg-base-100 border border-base-300 px-2 py-0.5 rounded cursor-pointer transition-colors"
                                            onClick={() => {
                                                setBreakStart('12:00');
                                                setBreakEnd('13:00');
                                            }}
                                        >
                                            12:00 – 13:00
                                        </button>
                                    </div>
                                    <div className="grid grid-cols-2 gap-2">
                                        <div>
                                            <label className="block text-[10px] font-bold text-base-content/50 mb-1 uppercase tracking-wider">Início Int.</label>
                                            <input
                                                type="time"
                                                className="input input-bordered input-sm w-full font-semibold focus:border-primary"
                                                value={breakStart}
                                                onChange={(e) => setBreakStart(e.currentTarget.value)}
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-[10px] font-bold text-base-content/50 mb-1 uppercase tracking-wider">Fim Int.</label>
                                            <input
                                                type="time"
                                                className="input input-bordered input-sm w-full font-semibold focus:border-primary"
                                                value={breakEnd}
                                                onChange={(e) => setBreakEnd(e.currentTarget.value)}
                                            />
                                        </div>
                                    </div>
                                </div>

                            </div>
                        </div>

                        {/* Linha 4: Justificativa */}
                        <div className="flex flex-col gap-2">
                            <div className="flex items-center justify-between mb-1">
                                <label className="label-text text-xs font-bold text-base-content/70">
                                    Justificativa / Observação para o RH 
                                    {reasonSelected == 'Outro motivo' && <span className="text-error"> *</span>}
                                </label>
                                <span className="text-[11px] text-base-content/40">Pressione <strong>Enter</strong> para quebrar linha</span>
                            </div>

                            <textarea
                                rows={3}
                                placeholder="Escreva a justificativa do dia..."
                                className={`
                                    textarea textarea-bordered w-full flex-1 text-sm leading-relaxed focus:border-primary focus:ring-2 focus:ring-primary/20
                                    
                                `}
                                required={reasonSelected == 'Outro motivo'}
                            ></textarea>

                            <button type="button" className="btn bg-primary text-primary-content hover:bg-primary-focus px-5 py-2.5 text-sm font-bold shadow-sm shrink-0">
                                <CheckCheck />
                                Salvar Dia
                            </button>
                        </div>

                    </div>
                </section>




                {/* 4. LISTA DE REGISTROS DO PERÍODO (TABELA) */}
                <section className="card bg-base-100  border border-base-content/10 overflow-hidden">
                    <div className="px-4 py-3 bg-base-200 border-b border-base-content/10 flex flex-wrap items-center justify-between gap-2 no-print">
                        <div className="flex items-center gap-2">
                            <h2 className="text-xs font-bold uppercase tracking-wider text-primary">Dias Registrados no Período</h2>
                            <span className="badge bg-primary text-primary-content border-none text-[11px] font-bold px-2 py-0.5 rounded-full">1</span>
                        </div>
                        <div className="flex items-center gap-3">
                            <div className="text-xs font-bold text-primary bg-primary/10 px-2.5 py-1 rounded-md">
                                Total Acumulado: <span className="font-extrabold">08h 00m</span>
                            </div>
                            <span className="text-[11px] text-base-content/50 hidden sm:inline">Clique em um item para editar</span>
                        </div>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="table table-sm w-full text-left border-collapse">
                            <thead>
                                <tr className="bg-base-200/50 text-[11px] font-bold uppercase text-base-content/60 border-b border-base-300">
                                    <th className="py-2.5 px-3">Data</th>
                                    <th className="py-2.5 px-3">Motivo</th>
                                    <th className="py-2.5 px-3 text-center">Manhã</th>
                                    <th className="py-2.5 px-3 text-center">Tarde</th>
                                    <th className="py-2.5 px-3 text-center">Noite</th>
                                    <th className="py-2.5 px-3 text-center bg-primary/5 text-primary">Horas</th>
                                    <th className="py-2.5 px-3">Justificativa</th>
                                    <th className="py-2.5 px-2 text-center no-print w-10"></th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-base-200 text-xs">
                                {/* Exemplo de linha */}
                                <tr className="hover:bg-primary/5 transition cursor-pointer">
                                    <td className="py-2.5 px-3 whitespace-nowrap">
                                        <div className="font-bold text-base-content">16/01/2027</div>
                                        <div className="text-[10px] text-base-content/50">Sábado</div>
                                    </td>
                                    <td className="py-2.5 px-3 font-semibold text-primary">Esquecimento de Ponto</td>
                                    <td className="py-2.5 px-3 text-center whitespace-nowrap font-semibold text-base-content">08:00 às 12:00</td>
                                    <td className="py-2.5 px-3 text-center whitespace-nowrap font-semibold text-base-content">13:00 às 17:00</td>
                                    <td className="py-2.5 px-3 text-center whitespace-nowrap text-base-content/30">—</td>
                                    <td className="py-2.5 px-3 text-center whitespace-nowrap bg-primary/5 font-extrabold text-primary">08h 00m</td>
                                    <td className="py-2.5 px-3 text-base-content/80">Esqueci de bater o ponto na saída.</td>
                                    <td className="py-2.5 px-2 text-center no-print">
                                        <button className="text-base-content/40 hover:text-error p-1 rounded cursor-pointer font-bold">✕</button>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>

                    {/* QUADRO DE RESUMO PARA IMPRESSÃO */}
                    <div className="hidden print-flex mt-4 p-3 rounded-lg bg-primary/10 border-2 border-primary items-center justify-between">
                        <div>
                            <div className="text-xs font-extrabold uppercase tracking-wide text-primary">Resumo Geral de Horas Trabalhadas (Período)</div>
                            <div className="text-[11px] text-base-content/60 mt-0.5">1 dia(s) registrado(s) nesta folha</div>
                        </div>
                        <div className="text-right">
                            <span className="text-[10px] font-bold uppercase text-base-content/60 block">Carga Horária Total</span>
                            <span className="text-xl font-extrabold text-primary">08h 00m</span>
                        </div>
                    </div>

                    {/* ASSINATURAS PARA IMPRESSÃO */}
                    <div className="hidden print-only mt-12 pt-4 px-2">
                        <div className="grid grid-cols-2 gap-12 text-center text-xs text-base-content/80">
                            <div>
                                <div className="border-t border-base-content/50 pt-1.5 font-semibold">Assinatura do(a) Colaborador(a)</div>
                            </div>
                            <div>
                                <div className="border-t border-base-content/50 pt-1.5 font-semibold">Visto Coordenação / RH — Senac São Leopoldo</div>
                            </div>
                        </div>
                    </div>
                </section>

            </main>
        </>
    );
}