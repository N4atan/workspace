import { authClient } from "@/src/lib/better-auth/auth-client";
import { useUsersContext } from "@/providers/admin/usuarios/UsersProvider";
import { UserPen, RotateCcwKey, Search, UserPlus, UserCogIcon } from "lucide-react";
import { useMemo, useState } from "react";
import { toast } from "react-hot-toast";


export function TableUsers() {
    const { users, setModalIsOpen, openUserConfigModal } = useUsersContext();
    const [searchTerm, setSearchTerm] = useState<string>('');




    const cacheFiltered = useMemo(() => {
        const normalizedSearch = searchTerm.toLowerCase().trim();

        return users.filter((user) =>
            user.email.toLowerCase().includes(normalizedSearch) ||
            user.name.toLowerCase().includes(normalizedSearch)
        );
    }, [users, searchTerm])

    const handleResetPassword = async (userId: string, userEmail: string) => {
        const { error } = await authClient.admin.setUserPassword({
            newPassword: userEmail.trim().toLowerCase().split('@')[0], // required, The new password.
            userId, // required, The user id which you want to set the password for.
        });

        if (error) {
            console.error("Error resetting password:", error);
            toast.error(`${error.status} - ${error.message}`);
            return;
        }

        toast.success(`Senha do usuário ${userEmail} redefinida com sucesso!`);
    }

    return (
        <section className="card w-full card-border border-base-content/10 p-4 gap-4">
            <div className="inline-flex items-center gap-4">
                <h2 className="card-title">
                    Tabela de Usuários
                </h2>

                <label className="input ml-auto">
                    <Search size={14} />
                    <input type="search" className="grow" placeholder="Pesquisar" onChange={(e) => setSearchTerm(e.currentTarget.value)} />
                </label>

                <button className="btn btn-soft btn-secondary" onClick={() => setModalIsOpen(true)}>
                    <UserPlus size={14} />
                    Adicionar
                </button>
            </div>

            <div className="overflow-x-auto rounded-box border border-base-content/5 bg-base-100">
                <table className="table">
                    {/* head */}
                    <thead>
                        <tr>
                            <th>Nome</th>
                            <th>Email</th>
                            <th>Permissões</th>
                            <th>Ações</th>
                        </tr>
                    </thead>
                    <tbody>
                        {cacheFiltered?.map((u) => (
                            <tr key={u.id}>
                                <td>{u.name}</td>
                                <td>{u.email}</td>
                                <td>{u.role}</td>
                                <td className="inline-flex">
                                    <button
                                        className="btn btn-sm btn-ghost"
                                        onClick={() => openUserConfigModal(u, "profile")}
                                    >
                                        <UserPen size={18} />
                                    </button>

                                    <button className="btn btn-sm btn-ghost"
                                        onClick={() => handleResetPassword(u.id, u.email)}
                                    >
                                        <RotateCcwKey size={18} />
                                    </button>

                                    <button className="btn btn-sm btn-ghost"
                                        onClick={() => openUserConfigModal(u, "roles")}
                                    >
                                        <UserCogIcon size={18} />
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </section>
    )
}