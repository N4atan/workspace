import { ModalShell } from "@/components/ModalShell";
import { useUsersContext } from "@/providers/admin/usuarios/UsersProvider";
import { AppRole, roleNames } from "@/src/lib/better-auth/roles";
import { RotateCcw, UserCog } from "lucide-react";
import { useEffect, useRef, useState } from "react";

export function ModalConfigRoles() {
    const {
        modalRolesIsOpen,
        setModalRolesIsOpen,
        userForConfig,
        setUserForConfig,
        closeUserConfigModal,
        updateRoles,
    } = useUsersContext();
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [rolesSelected, setRolesSelected] = useState<AppRole[]>([]);

    const handleCloseSafeModal = () => {
        if (!isSubmitting) {
            closeUserConfigModal()
        }
    };

    const refModal = useRef<HTMLFormElement>(null);

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setIsSubmitting(true);

        await updateRoles(rolesSelected);

        setIsSubmitting(false);
    };


    useEffect(() => {
        setRolesSelected(resetRoles());
    }, [modalRolesIsOpen, userForConfig]);

    const resetRoles = (): AppRole[] => {
        if (!userForConfig?.role) return ["user"];

        const normalizedRoles = userForConfig.role
            .split(",")
            .map((role) => role.trim().toLowerCase())
            .filter((role): role is AppRole =>
                roleNames.includes(role as AppRole)
            );

        if (normalizedRoles.includes("admin")) return ["admin"];

        const specializedRoles = normalizedRoles.filter((role) =>
            role !== "admin" && role !== "user"
        );

        if (specializedRoles.length > 0) {
            return ["user", ...specializedRoles];
        }

        return normalizedRoles.length > 0 ? normalizedRoles : ["user"];
    }

    const handleRoleChange = (role: AppRole | "reset") => {
        setRolesSelected((currentRoles) => {
            if (role === "reset") return resetRoles();

            if (role === "admin") {
                return currentRoles.includes("admin")
                    ? currentRoles.filter((item) => item !== "admin")
                    : ["admin"];
            }

            if (role === "user") {
                if (currentRoles.includes("admin")) return currentRoles;

                return currentRoles.includes("user")
                    ? currentRoles.filter((item) => item !== "user")
                    : ["user", ...currentRoles.filter((item) => item !== "admin")];
            }

            if (currentRoles.includes("admin")) return currentRoles;

            let nextRoles: AppRole[] = currentRoles.includes(role)
                ? currentRoles.filter((item) => item !== role)
                : ["user", ...currentRoles.filter((item) => item !== "user"), role];

            if (!nextRoles.includes("admin")) {
                const hasSpecializedRole = nextRoles.some((item) =>
                    item !== "user" && item !== "admin"
                );

                if (hasSpecializedRole && !nextRoles.includes("user")) {
                    nextRoles = ["user", ...nextRoles];
                }
            }

            return nextRoles;
        });
    };

    return (
        <ModalShell
            icon={<UserCog size={18} className="text-secondary" />}
            title="Configurando Permissões"
            isOpen={modalRolesIsOpen}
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
                        form="form-config-roles"
                        disabled={isSubmitting || !userForConfig}
                        className="btn btn-sm  btn-secondary"
                    >
                        {isSubmitting ? (<span className="loading loading-spinner" />) : "Salvar Alterações"}
                    </button>
                </>
            )}
        >
            <form ref={refModal} onSubmit={handleSubmit} className="flex flex-col gap-4" id="form-config-roles">
                <div className="bg-base-200/50 border border-base-300 rounded-lg p-3 mb-6">
                    <p className="text-xs font-semibold text-base-content/60 uppercase mb-1">
                        Usuário Selecionado:
                    </p>
                    <div className="flex justify-between items-center gap-2">
                        <p className="text-sm font-bold text-base-content">{userForConfig?.name || "Nenhum usuário selecionado"}</p>
                        <span className="badge badge-ghost badge-sm font-bold whitespace-nowrap">
                            {userForConfig?.email || "Nenhum usuário selecionado"}
                        </span>
                    </div>
                </div>

                <p className="text-xs font-semibold text-base-content/60 uppercase mb-1">
                    Permissões:
                </p>

                <div className="flex flex-wrap gap-2">
                    {roleNames.map((role) => {
                        const normalizedRole = role.toLowerCase() as AppRole;
                        const isSelected = rolesSelected.includes(normalizedRole);
                        const hasAdmin = rolesSelected.includes("admin");
                        const isDisabled =
                            (normalizedRole === "admin" && rolesSelected.includes("user"))
                            || (normalizedRole === "user" && hasAdmin)
                            || (normalizedRole !== "admin" && hasAdmin);

                        return (
                            <button
                                key={role}
                                type="button"
                                onClick={() => handleRoleChange(normalizedRole)}
                                disabled={isDisabled}
                                className={`btn btn-sm 
                                    ${isSelected
                                        ? "btn-secondary"
                                        : ""
                                    }`}
                                aria-pressed={isSelected}
                            >
                                {role}
                            </button>
                        );
                    })}

                    <button
                        type="button"
                        onClick={() => handleRoleChange("reset")}
                        className="btn btn-square btn-sm btn-ghost"
                        aria-label="Restaurar roles"
                        title="Restaurar roles"
                    >
                        <RotateCcw size={14} />
                    </button>
                </div>


            </form>
        </ModalShell>
    );
}