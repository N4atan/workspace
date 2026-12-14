"use client";

import { ApiResponse } from "@/actions/agendamento/reservations-actions";
import { BasePonto, getAllPontos, salvarPontoAction } from "@/actions/ponto/ponto-actions";
import { authClient } from "@/src/lib/better-auth/auth-client";
import { addMinutes, differenceInMinutes, eachDayOfInterval, format, isSameDay, parse, startOfDay } from "date-fns";
import { ptBR } from "date-fns/locale";
import { Table } from "drizzle-orm";
import { CheckCheck, Printer } from "lucide-react";

import { difference } from "next/dist/build/utils";
import { useEffect, useMemo, useState } from "react";
import { DayPicker } from "react-day-picker";
import toast from "react-hot-toast";
import { TablePonto } from "./TablePonto";

const reasons = [
    "Esquecimento de Ponto", "Falta / Ausência", 'Atestado / Declaração Médica', 'Outro motivo'
] as const;

type ReasonsType = typeof reasons[number];


export default function PagePonto() {
    const { data: session } = authClient.useSession();

    const [cache, setCache] = useState<BasePonto[]>([]);

    const [periodView, setPeriodView] = useState<string>('');
    const [emissionDate, setEmissionDate] = useState<string>('');

    const [selectedDay, setSelectedDay] = useState<string>('');
    const [timeIn, setTimeIn] = useState<string>('');
    const [breakStart, setBreakStart] = useState<string>('');
    const [breakEnd, setBreakEnd] = useState<string>('');
    const [timeOut, setTimeOut] = useState<string>('');
    const [justification, setJustification] = useState<string>('');


    const [period, setPeriod] = useState<Date[] | null>(null);

    const changePeriod = (start: string, end: string) => {
        const interval = eachDayOfInterval({
            start: new Date(`${start}T12:00:00`),
            end: new Date(`${end}T12:00:00`),
        })
        console.table(interval)
        setPeriod(interval);

        setPeriodView(
            `${start} à ${end}`
        )
    }


    const [reasonSelected, setReasonSelected] = useState<ReasonsType | null>(null);


    const loadCache = async () => {
        const result = await getAllPontos();

        setCache(result.data!);
    }

    const handleSave = async (e: React.FormEvent) => {
        e.preventDefault(); // Evita que a página recarregue

        // 1. Validações básicas
        if (!selectedDay || !reasonSelected) {
            alert("Por favor, preencha o dia e o motivo.");
            return;
        }

        // 2. Cria o FormData
        const formData = new FormData();

        // Anexa as variáveis do useState
        formData.append('date', selectedDay);
        formData.append('reason', reasonSelected);
        formData.append('timeIn', timeIn);
        formData.append('breakStart', breakStart);
        formData.append('breakEnd', breakEnd);
        formData.append('timeOut', timeOut);
        formData.append('totalHours', calcularTempo()); // O valor já formatado "08:00"
        formData.append('justification', justification);


        

        const result = await salvarPontoAction(formData);

        if (!result.success) {
            toast.error(result.message);
            return;
        }

        toast.success(result.message);

        setSelectedDay('');
        setReasonSelected(null);
        setTimeIn('');
        setBreakStart('');
        setBreakEnd('');
        setTimeOut('');
        setJustification('');

        loadCache();
    };


    useEffect(() => {
        setEmissionDate(new Date().toLocaleDateString('pt-BR'));


        loadCache()
    }, [])


    const cacheFiltered = useMemo(() => {
        // Se o cache estiver vazio ou não houver período selecionado, retorna o que tem
        if (cache.length === 0 || !period) {
            return [];
        }

        return cache.filter((ponto) => {

            const datePonto = new Date(`${ponto.date}T12:00:00`);

            return period.some(diaDoPeriodo =>
                isSameDay(diaDoPeriodo, datePonto)
            );
        });

    }, [cache, period]);

    const resetHorarios = () => {
        setTimeIn('');
        setBreakStart('');
        setBreakEnd('');
        setTimeOut('');
    }

    const calcularTempo = () => {
        const dataBase = new Date(2000, 0, 1);
        let totalMinutes = 0;

        // Se tem entrada e saída, calcula o tempo total na empresa
        if (timeIn && timeOut) {
            const inicio = parse(timeIn, 'HH:mm', dataBase);
            const fim = parse(timeOut, 'HH:mm', dataBase);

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

    const timeStringToMinutes = (timeStr: string) => {
        if (!timeStr) return 0;
        const [h, m] = timeStr.split(':').map(Number);
        return (h * 60) + (m || 0);
    };

    // 2. Calcula o total usando o useMemo para performance
    const totalHorasFormatado = useMemo(() => {
        if (!cacheFiltered || cacheFiltered.length === 0) return "00:00";

        // 1. Soma todos os minutos
        const totalMinutos = cacheFiltered.reduce((acc, ponto) => {
            if (!ponto.totalHours) return acc;
            const [h, m] = ponto.totalHours.split(':').map(Number);
            return acc + (h * 60) + (m || 0);
        }, 0);

        // 2. Converte os minutos totais de volta para horas e minutos
        const horas = Math.floor(totalMinutos / 60);
        const minutos = totalMinutos % 60;

        // 3. Formata com zero à esquerda
        return `${String(horas).padStart(2, '0')}h ${String(minutos).padStart(2, '0')}m`;
    }, [cacheFiltered]);


    return (
        <>

            {/* CONTEÚDO PRINCIPAL */}
            <section className="max-w-3xl w-full mx-auto px-4 py-5 flex-1 space-y-4 print-container">
                {/* CABEÇALHO VISÍVEL (Harmonizado) */}
                <div className="card bg-base-100 border border-base-content/10 shadow-sm no-print mb-6">
                    <div className="card-body p-4 flex-row flex-wrap items-center justify-between gap-3">

                        {/* Lado Esquerdo: Logo e Título */}
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-xl bg-primary text-primary-content flex items-center justify-center font-black text-xl shadow-sm">
                                S
                            </div>
                            <div>
                                <h1 className="text-lg font-bold text-base-content leading-tight">Ajuste de Ponto</h1>
                                <p className="text-xs font-medium text-base-content/60">Senac São Leopoldo • Folha de Ocorrências</p>
                            </div>
                        </div>

                        {/* Lado Direito: Botões de Ação */}
                        <div className="flex items-center gap-2">
                            <button className="btn btn-sm btn-outline border-base-300 text-base-content/50" disabled>
                                Exportar Excel (CSV)
                            </button>

                            <button
                                onClick={() => window.print()}
                                className="btn btn-sm btn-primary"
                                disabled={!period}
                            >
                                <Printer size={16} /> Imprimir / PDF RH
                            </button>
                        </div>

                    </div>
                </div>

                {/* CABEÇALHO EXCLUSIVO PARA IMPRESSÃO */}
                <div className="hidden print-only border-b-2 border-primary pb-3 mb-4">
                    <div className="flex justify-between items-start">
                        <div>
                            <span className="text-xs font-bold uppercase tracking-wider text-primary">Senac RS — Unidade São Leopoldo</span>
                            <h2 className="text-lg font-extrabold text-primary">Formulário de Justificativa e Ajuste de Ponto</h2>
                        </div>
                        <div className="text-right text-xs">
                            <div className="font-bold text-base-content">Período: {periodView}</div>
                            <div className="text-base-content/60">Emitido em: {emissionDate}</div>
                        </div>
                    </div>
                    <div className="mt-3 pt-2 border-t border-base-300 flex items-center justify-between gap-4">
                        <div className="text-sm">
                            <span className="text-base-content/60 font-medium">Colaborador(a):</span>
                            <strong className="text-base-content ml-1">{session?.user.name}</strong>
                        </div>
                        <div className="bg-primary/10 border-2 border-primary rounded-lg px-3.5 py-1.5 text-right shrink-0">
                            <div className="text-[9px] font-bold uppercase tracking-wider text-primary">Total de Horas no Período</div>
                            <div className="text-base font-extrabold text-primary leading-tight">
                                {totalHorasFormatado}
                            </div>
                        </div>
                    </div>
                </div>

                {/* 1. NOME DO COLABORADOR */}
                <section className="card bg-base-100  border border-base-content/10 no-print">
                    <div className="card-body p-4">
                        <h2 className='card-title text-primary'>
                            1. Identificação do Colaborador
                        </h2>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <fieldset className="fieldset">
                                <legend className="fieldset-legend">1.1 - Nome do Colaborador</legend>
                                <input type="text" className="input" disabled value={session?.user?.name ?? ''} />
                            </fieldset>

                            <fieldset className="fieldset">
                                <legend className="fieldset-legend">1.2 - Email do Colaborador</legend>
                                <input type="text" className="input" disabled value={session?.user?.email ?? ''} />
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
                                2. Formulário de Justificativa e Ajuste de Ponto
                            </h2>
                            <span className="text-xs font-semibold text-base-content/60">{periodView}</span>
                        </div>

                        {/* Linha 1: Periodo de Apuração */}
                        <fieldset className="fieldset">
                            <legend className="fieldset-legend">2.1 - Período de Apuração (2027)</legend>

                            <div className="filter ">
                                <input onClick={() => changePeriod('2027-01-16', '2027-02-15')} className="btn btn-sm checked:btn-primary" type="radio" name="periodo-apuracao" aria-label="16 Jan - 15 Fev" />
                                <input onClick={() => changePeriod('2027-02-16', '2027-03-15')} className="btn btn-sm checked:btn-primary" type="radio" name="periodo-apuracao" aria-label="16 Fev - 15 Mar" />
                                <input onClick={() => changePeriod('2027-03-16', '2027-04-15')} className="btn btn-sm checked:btn-primary" type="radio" name="periodo-apuracao" aria-label="16 Mar - 15 Abr" />
                                <input onClick={() => { setPeriod(null); setPeriodView('') }} className="btn btn-sm btn-soft btn-error filter-reset" type="radio" name="periodo-apuracao" aria-label="x" />
                            </div>
                        </fieldset>


                        {/* Linha 2: Dia + Motivo */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">

                            <fieldset className="fieldset">
                                <legend className="fieldset-legend">
                                    2.2 - Selecione o Dia da Ocorrência
                                    <span className="text-error">*</span>
                                </legend>

                                <select
                                    className="select "
                                    defaultValue={''}
                                    onChange={(e) => setSelectedDay(e.currentTarget.value)}
                                    required
                                    disabled={!period}
                                >
                                    <option disabled value={''}>Selecione o dia</option>

                                    {period && period.map((day) => (
                                        <option key={day.toLocaleDateString('pt-BR')} value={format(day, 'yyyy-MM-dd')} className="capitalize">
                                            {format(day, 'EEEEEE - dd/MM/yyy', { locale: ptBR })}
                                        </option>
                                    ))}
                                </select>
                            </fieldset>

                            <fieldset className="fieldset">
                                <legend className="fieldset-legend">
                                    2.3 - Motivo da Ocorrência
                                    <span className="text-error">*</span>
                                </legend>

                                <select
                                    className="select select-bordered w-full focus:border-primary"
                                    onChange={(e) => setReasonSelected(e.currentTarget.value as ReasonsType)}
                                    defaultValue={''}
                                    required
                                >
                                    <option disabled value={''}>Selecione o Motivo</option>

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
                                <span className="text-xs font-bold text-base-content/70">2.4 - Horários (preencha os dados do dia)</span>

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
                                                setTimeIn('08:00');
                                                setTimeOut('17:00');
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
                                                value={timeIn}
                                                required
                                                onChange={(e) => setTimeIn(e.currentTarget.value)}
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-[10px] font-bold text-base-content/50 mb-1 uppercase tracking-wider">Saída</label>
                                            <input
                                                type="time"
                                                className="input input-bordered input-sm w-full font-semibold focus:border-primary"
                                                value={timeOut}
                                                required
                                                onChange={(e) => setTimeOut(e.currentTarget.value)}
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
                                    2.5 - Justificativa / Observação para o RH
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
                                value={justification}
                                onChange={(e) => setJustification(e.currentTarget.value)}
                                required={reasonSelected == 'Outro motivo'}
                            ></textarea>

                            <button type="button" onClick={handleSave} className="btn bg-primary text-primary-content hover:bg-primary-focus px-5 py-2.5 text-sm font-bold shadow-sm shrink-0">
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
                            <span className="badge bg-primary text-primary-content border-none text-[11px] font-bold px-2 py-0.5 rounded-full">{cacheFiltered.length}</span>
                        </div>
                        <div className="flex items-center gap-3">
                            <div className="text-xs font-bold text-primary bg-primary/10 px-2.5 py-1 rounded-md">
                                Total Acumulado: <span className="font-extrabold">{totalHorasFormatado}</span>
                            </div>
                            <span className="text-[11px] text-base-content/50 hidden sm:inline">Clique em um item para editar</span>
                        </div>
                    </div>

                    <TablePonto cache={cacheFiltered} />

                    {/* QUADRO DE RESUMO PARA IMPRESSÃO */}
                    <div className="hidden print-flex mt-4 p-3 rounded-lg bg-primary/10 border-2 border-primary items-center justify-between">
                        <div>
                            <div className="text-xs font-extrabold uppercase tracking-wide text-primary">Resumo Geral de Horas Trabalhadas (Período)</div>
                            <div className="text-[11px] text-base-content/60 mt-0.5">{cacheFiltered.length} dia(s) registrado(s) nesta folha</div>
                        </div>
                        <div className="text-right">
                            <span className="text-[10px] font-bold uppercase text-base-content/60 block">Carga Horária Total</span>
                            <span className="text-xl font-extrabold text-primary">{totalHorasFormatado}</span>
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

            </section>
        </>
    );
}