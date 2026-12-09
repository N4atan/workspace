import { SuppliesType } from "@/actions/suprimentos/supplies-actions";
import { DeleteConfirmationModal } from "@/components/DeleteConfirmationModal";
import { useSuppliesContext } from "@/providers/suprimentos/SuppliesProvider";

interface DeleteModalProps {
    item: SuppliesType;
}

export function DeleteModal({ item }: DeleteModalProps) {
    const { onHandleDeleteSupplier } = useSuppliesContext();

    return (
        <DeleteConfirmationModal
            itemName={item.name}
            title="Excluir Item"
            description="Ao excluir, todo o histórico de movimentações desse item também será removido permanentemente. Deseja continuar?"
            onConfirm={() => onHandleDeleteSupplier(item.id)}
            details={
                <div className="w-full bg-base-200/50 border border-base-300 rounded-lg p-3">
                    <p className="text-xs font-semibold text-base-content/60 uppercase mb-1">
                        Item que será deletado:
                    </p>
                    <div className="flex justify-between items-center gap-2">
                        <p className="text-sm font-bold text-base-content">{item.name}</p>
                        <span className="badge badge-ghost badge-sm font-bold whitespace-nowrap">
                            Atual: {item.quantity} {item.measure}
                        </span>
                    </div>
                </div>
            }
        />
    );
}
