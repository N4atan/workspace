import { ModalShell } from "@/components/ModalShell";
import { useUsersContext } from "@/providers/admin/usuarios/UsersProvider";
import { UserPen } from "lucide-react";
import { useEffect, useRef, useState } from "react";

export function ModalConfigUser() {
    const {
        modalUserIsOpen,
        userForConfig,
        updateUser,
        closeUserConfigModal,
    } = useUsersContext();
    const [isSubmitting, setIsSubmitting] = useState(false);
    const refModal = useRef<HTMLFormElement>(null);

    useEffect(() => {
        if (modalUserIsOpen) {
            refModal.current?.reset();
        }
    }, [modalUserIsOpen, userForConfig]);

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setIsSubmitting(true);

        const formData = new FormData(refModal.current!);
        const success = await updateUser({
            name: (formData.get("name") as string).trim(),
            email: (formData.get("email") as string).trim().toLowerCase(),
        });

        setIsSubmitting(false);

        if (success) refModal.current?.reset();
    };

    const handleClose = () => {
        if (!isSubmitting) closeUserConfigModal();
    };

    return (
        <ModalShell
            icon={<UserPen size={18} className="text-secondary" />}
            title="Editando usuário"
            isOpen={modalUserIsOpen}
            isSubmitting={isSubmitting}
            onClose={handleClose}
            footer={(
                <>
                    <button type="button" onClick={handleClose} disabled={isSubmitting} className="btn btn-sm">
                        Cancelar
                    </button>
                    <button type="submit" form="form-config-user" disabled={isSubmitting} className="btn btn-sm btn-secondary">
                        {isSubmitting ? <span className="loading loading-spinner" /> : "Salvar"}
                    </button>
                </>
            )}
        >
            <form ref={refModal} onSubmit={handleSubmit} className="flex flex-col gap-4" id="form-config-user">
                <fieldset className="fieldset">
                    <legend className="fieldset-legend">Nome</legend>
                    <input
                        name="name"
                        type="text"
                        required
                        defaultValue={userForConfig?.name ?? ""}
                        className="input w-full"
                    />
                </fieldset>

                <fieldset className="fieldset">
                    <legend className="fieldset-legend">Email</legend>
                    <input
                        name="email"
                        type="email"
                        required
                        defaultValue={userForConfig?.email ?? ""}
                        className="input w-full"
                    />
                </fieldset>
            </form>
        </ModalShell>
    );
}
