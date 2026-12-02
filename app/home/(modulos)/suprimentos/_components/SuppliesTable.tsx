import { SuppliesType } from "@/actions/suprimentos/supplies-actions";
import { format } from "date-fns";
import { ArrowDownUp, ClipboardList, Trash2 } from "lucide-react";
import { DeleteModal } from "./DeleteModal";

interface SuppliesTableProps {
    supplies: SuppliesType[];
    schoolSelected: string;
    onMovimentarItem: (itemId: string) => void;
}

export function SuppliesTable({
    supplies,
    schoolSelected,
    onMovimentarItem,
}: SuppliesTableProps) {
    return (
        <div className="bg-base-100 rounded-xl shadow-sm overflow-hidden border border-base-300 w-full">
            <div className="px-6 py-4 border-b border-base-300 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 sm:gap-0">
                <h2 className="font-bold text-base-content text-base flex items-center gap-2">
                    <ClipboardList size={18} className="text-[#003366]" /> Suprimentos -{" "}
                    <span>Senac {schoolSelected}</span>
                </h2>
                <span className="badge badge-ghost badge-sm text-base-content/60">
                    Mostrando {supplies.length} registros
                </span>
            </div>

            <div className="overflow-x-auto w-full">
                {/* min-w-[900px] força a rolagem horizontal no mobile em vez de espremer */}
                <table className="table table-zebra w-full min-w-[900px]">
                    <thead>
                        <tr className="text-base-content/60 uppercase text-xs tracking-wider">
                            <th className="py-3 px-4 font-semibold text-center whitespace-nowrap"></th>
                            <th className="py-3 px-4 font-semibold whitespace-nowrap">Nome do Item</th>
                            <th className="py-3 px-4 font-semibold whitespace-nowrap">Tipo de Suprimento</th>
                            <th className="py-3 px-4 font-semibold text-center whitespace-nowrap">Quantidade</th>
                            <th className="py-3 px-4 font-semibold text-center whitespace-nowrap">Un. Medida</th>
                            <th className="py-3 px-4 font-semibold whitespace-nowrap">Última Atualização</th>
                            <th className="py-3 px-4 font-semibold text-center whitespace-nowrap">Ações</th>
                        </tr>
                    </thead>
                    <tbody className="text-sm">
                        {supplies.map((item) => (
                            <tr key={item.id} className="hover">
                                <td className="py-2 px-3 text-center">
                                    <button
                                        type="button"
                                        onClick={() => onMovimentarItem(item.id)}
                                        className="btn btn-xs bg-[#003366] hover:bg-[#004080] text-white border-none whitespace-nowrap"
                                    >
                                        <ArrowDownUp size={12} /> 
                                    </button>
                                </td>
                                <td className="py-3 px-4 font-medium text-base-content">
                                    {item.name}
                                </td>
                                <td className="py-3 px-4">
                                    <span className="badge bg-blue-50 text-[#003366] border border-blue-100 whitespace-nowrap">
                                        {item.category}
                                    </span>
                                </td>
                                <td className="py-3 px-4 text-center font-bold text-base-content">
                                    {item.quantity}
                                </td>
                                <td className="py-3 px-4 text-center text-xs font-semibold text-base-content/70">
                                    {item.measure}
                                </td>
                                <td className="py-3 px-4 text-base-content/60 text-xs whitespace-nowrap">
                                    {item.createdAt
                                        ? format(new Date(item.createdAt), "dd/MM/yyyy")
                                        : "dd/mm/aaaa"}
                                </td>
                                <td className="py-3 px-4 text-center">
                                    <DeleteModal item={item} />
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
