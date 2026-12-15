"use client";

import { createMovementLog, SuppliesType } from "@/actions/suprimentos/supplies-actions";
import { ArrowDownUp, CheckCircle2, Minus, Plus } from "lucide-react";
import { useRef, useState, type FormEvent } from "react";
import toast from "react-hot-toast";

interface MovimentarItemFormProps {
    initialItem: SuppliesType;
}

export function MovimentarItemForm({ initialItem }: MovimentarItemFormProps) {
    const [item, setItem] = useState<SuppliesType>(initialItem);
    const [movType, setMovType] = useState<"ENTRADA" | "SAIDA">("SAIDA");
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [lastRegistered, setLastRegistered] = useState<{
        type: "ENTRADA" | "SAIDA";
        quantity: number;
    } | null>(null);
    const formRef = useRef<HTMLFormElement>(null);

    const isOutOfStockForExit = movType === "SAIDA" && item.quantity <= 0;

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (isSubmitting) return;

        const form = e.currentTarget;
        const formData = new FormData(form);
        const qty = Number(formData.get("quantity"));

        setIsSubmitting(true);
        toast.loading("Registrando movimentação...", { id: "movimentar-qr" });

        const response = await createMovementLog(formData);

        toast.dismiss("movimentar-qr");
        setIsSubmitting(false);

        if (!response.success) {
            toast.error(response.message || "Erro ao registrar movimentação.");
            return;
        }

        const nextQuantity =
            movType === "ENTRADA" ? item.quantity + qty : item.quantity - qty;

        setItem((prev) => ({ ...prev, quantity: nextQuantity }));
        setLastRegistered({ type: movType, quantity: qty });
        toast.success(response.message || "Movimentação registrada!");
        form.reset();
    };

    return (
        <div className="bg-base-100 border border-base-300 rounded-xl shadow-sm overflow-hidden">
            <div className="px-5 py-4 border-b border-base-300 flex items-center gap-2.5 bg-base-200/40">
                <ArrowDownUp size={18} className="text-[#F26522]" />
                <div>
                    <h1 className="text-base font-bold text-base-content leading-tight">
                        Movimentar Estoque
                    </h1>
                    <p className="text-xs text-base-content/60">
                        Senac {item.school} • {item.category}
                    </p>
                </div>
            </div>

            <div className="p-5 space-y-5">
                <div className="bg-base-200/50 border border-base-300 rounded-lg p-3.5">
                    <p className="text-xs font-semibold text-base-content/60 uppercase mb-1">
                        Item Selecionado
                    </p>
                    <div className="flex justify-between items-center gap-2">
                        <p className="text-sm font-bold text-base-content">{item.name}</p>
                        <span className="badge badge-ghost badge-sm font-bold whitespace-nowrap">
                            Atual: {item.quantity} {item.measure}
                        </span>
                    </div>
                </div>

                {lastRegistered && (
                    <div className="alert alert-success py-2.5 text-sm">
                        <CheckCircle2 size={18} />
                        <span>
                            {lastRegistered.type === "ENTRADA" ? "Entrada" : "Saída"} de{" "}
                            <strong>
                                {lastRegistered.quantity} {item.measure}
                            </strong>{" "}
                            registrada com sucesso!
                        </span>
                    </div>
                )}

                <form ref={formRef} onSubmit={handleSubmit} className="space-y-4">
                    <input type="hidden" name="supplyId" value={item.id} />
                    <input type="hidden" name="school" value={item.school} />

                    <div>
                        <label className="block text-xs font-semibold uppercase text-base-content/60 mb-2">
                            Tipo de Movimentação
                        </label>

                        <div className="grid grid-cols-2 gap-3 w-full">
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
                        </div>
                    </div>

                    <div>
                        <label className="block text-xs font-semibold uppercase text-base-content/60 mb-1">
                            Qtd. Movimentada ({item.measure})
                        </label>
                        <input
                            type="number"
                            name="quantity"
                            placeholder="0"
                            min="1"
                            max={movType === "SAIDA" ? item.quantity : undefined}
                            required
                            className="input input-bordered w-full text-sm focus:outline-none focus:ring-2 focus:ring-[#003366] bg-base-100"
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
                            placeholder="Ex: Retirada para sala / evento..."
                            className="input input-bordered w-full text-sm focus:outline-none focus:ring-2 focus:ring-[#003366] bg-base-100"
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={isSubmitting || isOutOfStockForExit}
                        className="btn w-full bg-[#003366] hover:bg-[#004080] text-white border-none shadow"
                    >
                        {isSubmitting ? "Registrando..." : "Confirmar Movimentação"}
                    </button>
                </form>
            </div>
        </div>
    );
}
