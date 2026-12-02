"use client";

import { SuppliesType } from "@/actions/suprimentos/supplies-actions";
import { ArrowDownUp, Minus, Plus } from "lucide-react";
import { useRef, useState, type FormEvent } from "react";
import { SupplyModalShell } from "./SupplyModalShell";

interface MoveSupplyModalProps {
    isOpen: boolean;
    item: SuppliesType | null;
    isLoadingItem: boolean;
    schoolSelected: string;
    onClose: () => void;
    onSubmit: (e: FormEvent<HTMLFormElement>) => Promise<boolean>;
}

export function MoveSupplyModal({
    isOpen,
    item,
    isLoadingItem,
    schoolSelected,
    onClose,
    onSubmit,
}: MoveSupplyModalProps) {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [movType, setMovType] = useState<"ENTRADA" | "SAIDA">("ENTRADA");
    const formRef = useRef<HTMLFormElement>(null);

    const handleClose = () => {
        if (isSubmitting) return;
        formRef.current?.reset();
        setMovType("ENTRADA");
        onClose();
    };

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        if (isSubmitting || !item) {
            e.preventDefault();
            return;
        }

        setIsSubmitting(true);
        const success = await onSubmit(e);
        setIsSubmitting(false);

        if (success) {
            setMovType("ENTRADA");
            onClose();
        }
    };

    const isOutOfStockForExit = movType === "SAIDA" && (item?.quantity ?? 0) <= 0;
    const itemTitle = item
        ? item.name
        : isLoadingItem
          ? "Carregando..."
          : "Item não encontrado";

    return (
        <SupplyModalShell
            isOpen={isOpen}
            onClose={handleClose}
            title="Movimentar Estoque"
            icon={<ArrowDownUp size={18} className="text-[#F26522]" />}
            isSubmitting={isSubmitting}
            footer={
                <>
                    <button
                        type="button"
                        onClick={handleClose}
                        disabled={isSubmitting}
                        className="btn btn-sm bg-gray-100 hover:bg-gray-200 text-gray-700 border-none"
                    >
                        Cancelar
                    </button>
                    <button
                        type="submit"
                        form="form-movement"
                        disabled={isSubmitting || !item || isOutOfStockForExit}
                        className="btn btn-sm bg-[#003366] hover:bg-[#004080] text-white border-none shadow"
                    >
                        {isSubmitting ? "Registrando..." : "Confirmar Movimentação"}
                    </button>
                </>
            }
        >
            <div className="bg-base-200/50 border border-base-300 rounded-lg p-3 mb-6">
                <p className="text-xs font-semibold text-base-content/60 uppercase mb-1">
                    Item Selecionado:
                </p>
                <div className="flex justify-between items-center gap-2">
                    <p className="text-sm font-bold text-base-content">{itemTitle}</p>
                    {item && (
                        <span className="badge badge-ghost badge-sm font-bold whitespace-nowrap">
                            Atual: {item.quantity} {item.measure}
                        </span>
                    )}
                </div>
            </div>

            <form
                key={item?.id ?? "empty"}
                ref={formRef}
                id="form-movement"
                className="space-y-4"
                onSubmit={handleSubmit}
            >
                <input type="hidden" name="supplyId" value={item?.id || ""} />
                <input
                    type="hidden"
                    name="school"
                    value={item?.school || schoolSelected || ""}
                />

                <div>
                    <label className="block text-xs font-semibold uppercase text-base-content/60 mb-2">
                        Tipo de Movimentação
                    </label>

                    <div className="grid grid-cols-2 gap-3 w-full">
                        <label className="cursor-pointer">
                            <input
                                type="radio"
                                name="mov_type"
                                value="ENTRADA"
                                className="peer sr-only"
                                checked={movType === "ENTRADA"}
                                onChange={() => setMovType("ENTRADA")}
                            />
                            <div className="w-full flex items-center justify-center gap-2 py-3 rounded-lg border border-base-300 bg-base-100 text-base-content/60 font-semibold text-sm transition-all peer-checked:bg-emerald-500 peer-checked:text-white peer-checked:border-emerald-600 peer-checked:shadow-md">
                                <Plus size={16} /> Entrada
                            </div>
                        </label>

                        <label className="cursor-pointer">
                            <input
                                type="radio"
                                name="mov_type"
                                value="SAIDA"
                                className="peer sr-only"
                                checked={movType === "SAIDA"}
                                onChange={() => setMovType("SAIDA")}
                            />
                            <div className="w-full flex items-center justify-center gap-2 py-3 rounded-lg border border-base-300 bg-base-100 text-base-content/60 font-semibold text-sm transition-all peer-checked:bg-rose-500 peer-checked:text-white peer-checked:border-rose-600 peer-checked:shadow-md">
                                <Minus size={16} /> Saída
                            </div>
                        </label>
                    </div>
                </div>

                <div>
                    <label className="block text-xs font-semibold uppercase text-base-content/60 mb-1">
                        Qtd. Movimentada
                    </label>
                    <input
                        type="number"
                        name="quantity"
                        placeholder="0"
                        min="1"
                        max={movType === "SAIDA" && item ? item.quantity : undefined}
                        required
                        className="input input-sm input-bordered w-full text-sm focus:outline-none focus:ring-2 focus:ring-[#003366] bg-base-100"
                    />
                    {isOutOfStockForExit && (
                        <p className="text-xs text-error mt-1">
                            Não há saldo disponível em estoque para realizar saída.
                        </p>
                    )}
                </div>

                <div>
                    <label className="block text-xs font-semibold uppercase text-base-content/60 mb-1">
                        Observação (Opcional)
                    </label>
                    <input
                        type="text"
                        name="observation"
                        placeholder="Ex: Retirada para evento..."
                        className="input input-sm input-bordered w-full text-sm focus:outline-none focus:ring-2 focus:ring-[#003366] bg-base-100"
                    />
                </div>
            </form>
        </SupplyModalShell>
    );
}
