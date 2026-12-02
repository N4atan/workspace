import { SuppliesType } from "@/actions/suprimentos/supplies-actions";
import { TwoConfirmModalShell } from "@/components/TwoConfirmsModalShell";
import { useSuppliesContext } from "@/providers/suprimentos/SuppliesProvider";
import { Shredder, Trash2 } from "lucide-react";
import { useState } from "react";


interface DeleteModalProps {
    item: SuppliesType;
}

export function DeleteModal({ item }: DeleteModalProps) {
    const [modalIsOpen, setIsModalOpen] = useState<boolean>(false);
    const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

    const { onHandleDeleteSupplier } = useSuppliesContext();

    const onCloseSafe = () => {
        if (!isSubmitting) {
            setIsModalOpen(false);
        }
    }

    const handleSubmit = async () => {
        if (isSubmitting) {
            return;
        }

        setIsSubmitting(true);

        const success = await onHandleDeleteSupplier(item.id);

        setIsSubmitting(false);

        if (success) {
            setIsModalOpen(false);
        }
    }

    return (
        <>

            <button
                type="button"
                className="btn btn-xs btn-ghost text-red-500 hover:bg-red-50"
                onClick={() => setIsModalOpen(true)}
            >
                <Trash2 size={12} />
            </button>

            <TwoConfirmModalShell
                isOpen={modalIsOpen}
                footer={
                    <div className="w-full inline-flex justify-center gap-4">
                        <button
                            className="btn btn-wide "
                            onClick={onCloseSafe}
                        >
                            Cancelar
                        </button>

                        <button
                            className="btn btn-error "
                            onClick={handleSubmit}
                        >
                            Sim, Deletar!
                        </button>
                    </div>
                }
            >
                <div className="flex flex-col items-center gap-2">
                    <div className="badge badge-soft badge-error size-16 rounded-full">
                        <Shredder />
                    </div>

                    <h3 className="font-bold text-lg">
                        Excluir Item
                    </h3>

                    <p className="text-center">
                        Ao excluir, todo o histórico de movimentações desse item também será removido permanentemente. Deseja continuar?
                    </p>

                    <div className="bg-base-200/50 border border-base-300 rounded-lg p-3 ">
                        <p className="text-xs font-semibold text-base-content/60 uppercase mb-1">
                            Item que será deletado :
                        </p>
                        <div className="flex justify-between items-center gap-2">
                            <p className="text-sm font-bold text-base-content">{item.name}</p>
                            {item && (
                                <span className="badge badge-ghost badge-sm font-bold whitespace-nowrap">
                                    Atual: {item.quantity} {item.measure}
                                </span>
                            )}
                        </div>
                    </div>

                </div>

            </TwoConfirmModalShell>
        </>
    )
}