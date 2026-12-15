import { SuppliesType } from "@/actions/suprimentos/supplies-actions";
import { format } from "date-fns";
import { ArrowDownUp, ClipboardList } from "lucide-react";
import { DeleteModal } from "./DeleteModal";
import { QrCodeModal } from "./QrCodeModal";
import { BatchQrCodeModal } from "./BatchQrCodeModal";

interface SuppliesTableProps {
    supplies: SuppliesType[];
    schoolSelected: string;
    isLoading?: boolean;
    onMovimentarItem: (itemId: string) => void;
}

const LOADING_SKELETON_ROWS = 5;

export function SuppliesTable({
    supplies,
    schoolSelected,
    isLoading = false,
    onMovimentarItem,
}: SuppliesTableProps) {
    return (
        <div className="bg-base-100 rounded-xl shadow-sm overflow-hidden border border-base-300 w-full">
            <div className="px-6 py-4 border-b border-base-300 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 sm:gap-0">
                <h2 className="font-bold text-base-content text-base flex items-center gap-2">
                    <ClipboardList size={18} className="text-[#003366]" /> Suprimentos -{" "}
                    <span>Senac {schoolSelected}</span>
                </h2>
                <div className="flex items-center gap-2">
                    <span className="badge badge-ghost badge-sm text-base-content/60">
                        {isLoading ? "Carregando..." : `Mostrando ${supplies.length} registros`}
                    </span>
                    <BatchQrCodeModal
                        supplies={supplies}
                        disabled={isLoading || supplies.length === 0}
                    />
                </div>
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
                        {isLoading ? (
                            Array.from({ length: LOADING_SKELETON_ROWS }).map((_, index) => (
                                <tr key={`skeleton-${index}`}>
                                    <td className="py-3 px-3 text-center">
                                        <div className="skeleton h-6 w-6 rounded mx-auto" />
                                    </td>
                                    <td className="py-3 px-4">
                                        <div className="skeleton h-4 w-40" />
                                    </td>
                                    <td className="py-3 px-4">
                                        <div className="skeleton h-5 w-24 rounded-full" />
                                    </td>
                                    <td className="py-3 px-4">
                                        <div className="skeleton h-4 w-10 mx-auto" />
                                    </td>
                                    <td className="py-3 px-4">
                                        <div className="skeleton h-4 w-12 mx-auto" />
                                    </td>
                                    <td className="py-3 px-4">
                                        <div className="skeleton h-4 w-20" />
                                    </td>
                                    <td className="py-3 px-4">
                                        <div className="flex items-center justify-center gap-2">
                                            <div className="skeleton h-6 w-6 rounded" />
                                            <div className="skeleton h-6 w-6 rounded" />
                                        </div>
                                    </td>
                                </tr>
                            ))
                        ) : supplies.length === 0 ? (
                            <tr>
                                <td colSpan={7} className="py-8 text-center text-base-content/60">
                                    Nenhum item encontrado.
                                </td>
                            </tr>
                        ) : (
                            supplies.map((item) => (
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
                                    <td className="py-3 px-4 inline-flex gap-2">
                                        <QrCodeModal item={item} />
                                        <DeleteModal item={item} />
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
