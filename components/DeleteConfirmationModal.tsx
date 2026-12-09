"use client";

import { ReactNode, useState } from "react";
import { Shredder, Trash2 } from "lucide-react";
import { TwoConfirmModalShell } from "@/components/TwoConfirmsModalShell";

interface DeleteConfirmationModalProps {
    itemName: string;
    title?: string;
    description?: string;
    details?: ReactNode;
    onConfirm: () => Promise<boolean>;
    trigger?: ReactNode;
    triggerClassName?: string;
}

export function DeleteConfirmationModal({
    itemName,
    title = "Confirmar exclusão",
    description = "Essa ação não poderá ser desfeita. Deseja continuar?",
    details,
    onConfirm,
    trigger,
    triggerClassName = "btn btn-xs btn-ghost text-red-500 hover:bg-red-50",
}: DeleteConfirmationModalProps) {
    const [isOpen, setIsOpen] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const closeModal = () => {
        if (!isSubmitting) setIsOpen(false);
    };

    const handleConfirm = async () => {
        if (isSubmitting) return;
        setIsSubmitting(true);
        const success = await onConfirm();
        setIsSubmitting(false);
        if (success) setIsOpen(false);
    };

    return (
        <>
            <button
                type="button"
                className={triggerClassName}
                onClick={() => setIsOpen(true)}
                aria-label={`Excluir ${itemName}`}
            >
                {trigger ?? <Trash2 size={12} />}
            </button>

            <TwoConfirmModalShell
                isOpen={isOpen}
                footer={
                    <div className="w-full inline-flex justify-center gap-3">
                        <button type="button" className="btn btn-wide" onClick={closeModal} disabled={isSubmitting}>
                            Cancelar
                        </button>
                        <button type="button" className="btn btn-error" onClick={handleConfirm} disabled={isSubmitting}>
                            {isSubmitting ? <span className="loading loading-spinner loading-sm" /> : "Sim, excluir"}
                        </button>
                    </div>
                }
            >
                <div className="flex flex-col items-center gap-3">
                    <div className="badge badge-soft badge-error size-16 rounded-full">
                        <Shredder />
                    </div>
                    <h3 className="font-bold text-lg">{title}</h3>
                    <p className="text-center text-sm text-base-content/70">{description}</p>

                    {details ?? (
                        <div className="w-full bg-base-200/50 border border-base-300 rounded-lg p-3">
                            <p className="text-xs font-semibold text-base-content/60 uppercase mb-1">
                                Item que será excluído
                            </p>
                            <p className="text-sm font-bold text-base-content">{itemName}</p>
                        </div>
                    )}
                </div>
            </TwoConfirmModalShell>
        </>
    );
}
