import { ModalShell } from "@/components/ModalShell";
import { useUsersContext } from "@/providers/admin/usuarios/UsersProvider";
import { UserPlus } from "lucide-react";
import { useRef, useState } from "react";

export function ModalNewUser() {
    const { modalIsOpen, setModalIsOpen, newUser } = useUsersContext();
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleCloseSafeModal = () => {
        if (!isSubmitting) {
            setModalIsOpen(false);
            setIsSubmitting(false);
        }
    };

    const refModal = useRef<HTMLFormElement>(null);

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setIsSubmitting(true);

        const formData = new FormData(refModal.current!);
        const success = await newUser({
            email: (formData.get("email") as string).trim().toLowerCase(),
            name: (formData.get("name") as string).trim(),
        });

        setIsSubmitting(false);

        if (!success) return;

        refModal.current?.reset();
        setModalIsOpen(false);
    };

    return (
        <ModalShell
            icon={<UserPlus size={18} className="text-secondary" />}
            title="Cadastrando Usuário"
            isOpen={modalIsOpen}
            isSubmitting={isSubmitting}
            onClose={handleCloseSafeModal}
            footer={(
                <>
                    <button
                        type="button"
                        onClick={handleCloseSafeModal}
                        disabled={isSubmitting}
                        className="btn btn-sm"
                    >
                        Cancelar
                    </button>
                    <button
                        type="submit"
                        form="form-new-user"
                        disabled={isSubmitting}
                        className="btn btn-sm  btn-secondary"
                    >
                        {isSubmitting ? (<span className="loading loading-spinner" />) : "Criar Usuário"}
                    </button>
                </>
            )}
        >
            <form ref={refModal} onSubmit={handleSubmit} className="flex flex-col gap-4" id="form-new-user">
                <fieldset className="fieldset">
                    <legend className="fieldset-legend">Email</legend>
                    <input name="email" type="email" required className="input w-full" placeholder="Email" />
                </fieldset>

                <fieldset className="fieldset">
                    <legend className="fieldset-legend">Name</legend>
                    <input name="name" type="text" required className="input w-full" placeholder="Name" />
                </fieldset>

                <p className="label text-wrap text-sm">
                    * A senha será gerada automaticamente utilizando o usuário como base.
                </p>
            </form>
        </ModalShell>
    );
}