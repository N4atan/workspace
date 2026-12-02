import { LogWithUserType } from "@/actions/suprimentos/supplies-actions";
import { format } from "date-fns";
import { Calendar, CheckCircle2, History, Trash2, User } from "lucide-react";
import { MovementBadge } from "./MovementBadge";

interface SuppliesHistoryProps {
    logs: LogWithUserType[];
    schoolSelected: string;
    selectedMonth: string;
    onMonthChange: (month: string) => void;
}

export function SuppliesHistory({
    logs,
    schoolSelected,
    selectedMonth,
    onMonthChange,
}: SuppliesHistoryProps) {
    return (
        <section className="max-w-6xl w-full mx-auto px-4 py-6">
            <details
                className="bg-base-100 rounded-xl shadow-sm overflow-hidden border border-base-300 group"
                open
            >
                <summary className="px-6 py-4 bg-base-200/50 flex justify-between items-center cursor-pointer list-none no-print hover:bg-base-200 transition">
                    <h2 className="font-bold text-base-content/80 text-sm flex items-center gap-2">
                        <History size={16} className="text-[#003366]" />
                        Histórico de Movimentações - <span>Senac {schoolSelected}</span>
                    </h2>
                    <div className="flex items-center gap-2">
                        <span className="badge badge-ghost badge-sm text-base-content/70 font-semibold">
                            {logs.length} registros
                        </span>
                        <span className="text-base-content/50 group-open:rotate-180 transition-transform">
                            ▾
                        </span>
                    </div>
                </summary>

                <div className="p-6 space-y-4 border-t border-base-300">
                    <div className="flex flex-wrap justify-between items-center gap-4 no-print">
                        <div className="flex flex-wrap items-center gap-3">
                            <div className="flex items-center gap-1.5">
                                <label
                                    htmlFor="history-month-filter"
                                    className="text-xs font-semibold uppercase text-base-content/60 flex items-center gap-1"
                                >
                                    <Calendar size={12} className="text-[#F26522]" /> Consulta Mensal:
                                </label>
                                <input
                                    id="history-month-filter"
                                    type="month"
                                    value={selectedMonth}
                                    onChange={(e) => onMonthChange(e.target.value)}
                                    className="input input-sm input-bordered text-xs font-medium bg-base-100"
                                />
                            </div>
                            <button
                                type="button"
                                onClick={() => onMonthChange("")}
                                disabled={!selectedMonth}
                                className="btn btn-sm btn-ghost border border-base-300 bg-base-200/50 text-base-content/60"
                            >
                                Mostrar Tudo
                            </button>
                        </div>

                        <div className="flex items-center gap-2">
                            <button
                                type="button"
                                className="btn btn-sm bg-emerald-600 hover:bg-emerald-700 text-white border-none shadow"
                                onClick={() => alert("Em desenvolvimento")}
                            >
                                <CheckCircle2 size={14} /> Exportar Excel
                            </button>
                            <button
                                type="button"
                                className="btn btn-sm bg-rose-600 hover:bg-rose-700 text-white border-none shadow"
                                onClick={() => alert("Em desenvolvimento")}
                            >
                                <CheckCircle2 size={14} /> Exportar PDF
                            </button>
                            <button
                                type="button"
                                className="btn btn-sm bg-rose-50 hover:bg-rose-100 text-rose-600 border border-rose-200 ml-2"
                            >
                                <Trash2 size={14} /> Limpar Histórico
                            </button>
                        </div>
                    </div>

                    <div
                        className="rounded-lg overflow-hidden border border-base-300"
                        id="history-print-area"
                    >
                        <div className="overflow-x-auto">
                            <table className="table table-sm w-full">
                                <thead>
                                    <tr className="text-base-content/60 uppercase text-xs tracking-wider">
                                        <th className="py-2.5 px-4 font-semibold">Data / Hora</th>
                                        <th className="py-2.5 px-4 font-semibold">Unidade</th>
                                        <th className="py-2.5 px-4 font-semibold">Operação</th>
                                        <th className="py-2.5 px-4 font-semibold">Item</th>
                                        <th className="py-2.5 px-4 font-semibold text-center">
                                            Quantidade
                                        </th>
                                        <th className="py-2.5 px-4 font-semibold">Responsável</th>
                                        <th className="py-2.5 px-4 font-semibold text-center no-print">
                                            Ações
                                        </th>
                                    </tr>
                                </thead>
                                <tbody className="text-sm">
                                    {logs.length === 0 ? (
                                        <tr>
                                            <td
                                                colSpan={7}
                                                className="py-6 text-center text-xs text-base-content/60"
                                            >
                                                {selectedMonth
                                                    ? "Nenhuma movimentação encontrada para o mês selecionado nesta unidade."
                                                    : "Nenhuma movimentação registrada nesta unidade."}
                                            </td>
                                        </tr>
                                    ) : (
                                        logs.map((log) => (
                                            <tr key={log.id} className="hover">
                                                <td className="py-2.5 px-4 font-mono text-xs text-base-content/70">
                                                    {log.createdAt
                                                        ? format(new Date(log.createdAt), "dd-MM-yyyy HH:mm")
                                                        : "-"}
                                                </td>
                                                <td className="py-2.5 px-4 text-xs font-semibold text-[#003366]">
                                                    Senac {log.school}
                                                </td>
                                                <td className="py-2.5 px-4">
                                                    <MovementBadge type={log.mov_type} />
                                                </td>
                                                <td className="py-2.5 px-4 font-medium text-base-content">
                                                    {log.supply.name || "Item não encontrado"}
                                                </td>
                                                <td className="py-2.5 px-4 text-center font-bold text-base-content">
                                                    {log.quantity}
                                                </td>
                                                <td className="py-2.5 px-4 text-base-content/70 flex items-center gap-1">
                                                    <div className="badge">
                                                        <User size={12} className="text-[#F26522]" />
                                                        {log.user.name || "Usuário não encontrado"}
                                                    </div>
                                                </td>
                                                <td className="py-2.5 px-4 text-center no-print">
                                                    <button
                                                        type="button"
                                                        className="btn btn-xs btn-ghost text-red-500 hover:bg-red-50"
                                                    >
                                                        <Trash2 size={12} />
                                                    </button>
                                                </td>
                                            </tr>
                                        ))
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </details>
        </section>
    );
}
