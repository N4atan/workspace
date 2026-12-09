"use client";

import { BasePonto, deleteSupplier } from "@/actions/ponto/ponto-actions";
import { DeleteConfirmationModal } from "@/components/DeleteConfirmationModal";
import { addMinutes, format, startOfDay } from "date-fns";
import { ptBR } from "date-fns/locale";
import toast from "react-hot-toast";

type CustomProps = {
    cache: BasePonto[];
};

export function TablePonto({ cache }: CustomProps) {
    const timeToMinutes = (time: string) => {
        if (!time || time === "--:--") return 0;
        const [h, m] = time.split(":").map(Number);
        return h * 60 + m;
    };

    const getTurnos = (ponto: BasePonto) => {
        const manha = { entrada: "--:--", saida: "--:--" };
        const tarde = { entrada: "--:--", saida: "--:--" };
        const noite = { entrada: "--:--", saida: "--:--" };

        if (!ponto.timeIn || !ponto.timeOut) return { manha, tarde, noite };

        const inMins = timeToMinutes(ponto.timeIn);
        let outMins = timeToMinutes(ponto.timeOut);
        if (outMins < inMins) outMins += 24 * 60;

        const LIMITE_MANHA = timeToMinutes("12:59");
        const LIMITE_TARDE = timeToMinutes("18:29");

        if (ponto.breakStart && ponto.breakEnd) {
            manha.entrada = ponto.timeIn;
            manha.saida = ponto.breakStart;
            tarde.entrada = ponto.breakEnd;
            tarde.saida = ponto.timeOut;
            return { manha, tarde, noite };
        }

        if (inMins <= LIMITE_MANHA) {
            manha.entrada = ponto.timeIn;
            manha.saida = outMins > LIMITE_MANHA ? "12:59" : ponto.timeOut;
        }

        if (outMins > LIMITE_MANHA) {
            tarde.entrada = inMins < LIMITE_MANHA ? "13:00" : ponto.timeIn;
            tarde.saida = outMins > LIMITE_TARDE
                ? "18:29"
                : format(addMinutes(startOfDay(new Date()), outMins), "HH:mm");
        }

        if (outMins > LIMITE_TARDE) {
            noite.entrada = inMins < LIMITE_TARDE ? "18:30" : ponto.timeIn;
            noite.saida = format(addMinutes(startOfDay(new Date()), outMins), "HH:mm");
        }

        return { manha, tarde, noite };
    };

    const handleDelete = async (ponto: BasePonto): Promise<boolean> => {
        const result = await deleteSupplier(ponto.id);

        if (!result.success) {
            toast.error(result.message);
            return false;
        }

        toast.success(result.message);
        window.location.reload();
        return true;
    };

    return (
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
                    {cache?.map((ponto) => {
                        const turnos = getTurnos(ponto);
                        const date = new Date(`${ponto.date}T12:00:00`);
                        const dateFormatted = format(date, "dd/MM/yyyy");
                        const weekdayFormatted = format(date, "EEEE", { locale: ptBR });

                        return (
                            <tr className="hover:bg-primary/5 transition" key={ponto.id}>
                                <td className="py-2.5 px-3 whitespace-nowrap">
                                    <div className="font-bold text-base-content">{dateFormatted}</div>
                                    <div className="text-[10px] text-base-content/50 capitalize">{weekdayFormatted}</div>
                                </td>
                                <td className="py-2.5 px-3 font-semibold text-primary">{ponto.reason}</td>
                                <td className="py-2.5 px-3 text-center whitespace-nowrap font-semibold text-base-content">
                                    {turnos.manha.entrada !== "--:--" ? `${turnos.manha.entrada} às ${turnos.manha.saida}` : <span className="text-base-content/30">—</span>}
                                </td>
                                <td className="py-2.5 px-3 text-center whitespace-nowrap font-semibold text-base-content">
                                    {turnos.tarde.entrada !== "--:--" ? `${turnos.tarde.entrada} às ${turnos.tarde.saida}` : <span className="text-base-content/30">—</span>}
                                </td>
                                <td className="py-2.5 px-3 text-center whitespace-nowrap font-semibold text-base-content">
                                    {turnos.noite.entrada !== "--:--" ? `${turnos.noite.entrada} às ${turnos.noite.saida}` : <span className="text-base-content/30">—</span>}
                                </td>
                                <td className="py-2.5 px-3 text-center whitespace-nowrap bg-primary/5 font-extrabold text-primary">
                                    {ponto.totalHours}
                                </td>
                                <td className="py-2.5 px-3 text-base-content/80">{ponto.justification}</td>
                                <td className="py-2.5 px-2 text-center no-print">
                                    <DeleteConfirmationModal
                                        itemName={dateFormatted}
                                        title="Excluir ajuste de ponto"
                                        description="Este registro será removido permanentemente. Deseja continuar?"
                                        onConfirm={() => handleDelete(ponto)}
                                        trigger="✕"
                                        triggerClassName="text-base-content/40 hover:text-error p-1 rounded cursor-pointer font-bold"
                                        details={
                                            <div className="w-full bg-base-200/50 border border-base-300 rounded-lg p-3 text-center">
                                                <p className="text-xs font-semibold text-base-content/60 uppercase mb-1">Registro</p>
                                                <p className="text-sm font-bold">{dateFormatted} — {ponto.reason}</p>
                                            </div>
                                        }
                                    />
                                </td>
                            </tr>
                        );
                    })}
                </tbody>
            </table>
        </div>
    );
}
