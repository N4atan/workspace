"use client";

import { authClient } from "@/src/lib/better-auth/auth-client";
import { UserWithRole } from "better-auth/plugins";
import { createContext, useContext, useEffect, useState } from "react";
import toast from "react-hot-toast";
import type { AppRole } from "@/src/lib/better-auth/roles";

type NewUserData = {
    name: string;
    email: string;
};

type UpdateUserData = {
    name: string;
    email: string;
};

export type UserConfigModal = "roles" | "profile";

type UsersContextType = {
    users: UserWithRole[];
    isLoadingUsers: boolean;
    modalIsOpen: boolean;
    setModalIsOpen: (isOpen: boolean) => void;
    modalRolesIsOpen: boolean;
    setModalRolesIsOpen: (isOpen: boolean) => void;
    modalUserIsOpen: boolean;
    setModalUserIsOpen: (isOpen: boolean) => void;
    userForConfig: UserWithRole | null;
    setUserForConfig: (user: UserWithRole | null) => void;
    openUserConfigModal: (user: UserWithRole, modal: UserConfigModal) => void;
    closeUserConfigModal: () => void;
    loadUsers: () => Promise<void>;
    newUser: (data: NewUserData) => Promise<boolean>;
    updateUser: (data: UpdateUserData) => Promise<boolean>;
    updateRoles: (roles: AppRole[]) => Promise<boolean>;
};

const UsersContext = createContext<UsersContextType | null>(null);

export function UsersProvider({ children }: { children: React.ReactNode }) {
    const [users, setUsers] = useState<UserWithRole[]>([]);
    const [isLoadingUsers, setIsLoadingUsers] = useState(true);
    const [modalIsOpen, setModalIsOpen] = useState(false);
    const [modalRolesIsOpen, setModalRolesIsOpen] = useState(false);
    const [modalUserIsOpen, setModalUserIsOpen] = useState(false);
    const [userForConfig, setUserForConfig] = useState<UserWithRole | null>(
        null
    );

    const loadUsers = async () => {
        setIsLoadingUsers(true);

        const { data, error } = await authClient.admin.listUsers({
            query: { limit: 100 },
        });

        if (error) {
            console.error("Error fetching users:", error);
            toast.error(`${error.status} - ${error.message}`);
            setUsers([]);
        } else {
            setUsers(data.users);
        }

        setIsLoadingUsers(false);
    };

    const newUser = async ({ name, email }: NewUserData) => {
        const normalizedEmail = email.trim().toLowerCase();
        const password = normalizedEmail.split("@")[0];

        const { data, error } = await authClient.admin.createUser({
            email: normalizedEmail,
            password,
            name: name.trim(),
            role: "user",
        });

        if (error) {
            console.error("Error creating user:", error);
            toast.error(`${error.status} - ${error.message}`);
            return false;
        }

        toast.success(`Usuário ${data.user.name} criado com sucesso!`);
        await loadUsers();
        return true;
    };

    const updateUser = async ({ name, email }: UpdateUserData) => {
        if (!userForConfig) {
            toast.error("Nenhum usuário selecionado.");
            return false;
        }

        const { error } = await authClient.admin.updateUser({
            userId: userForConfig.id,
            data: {
                name: name.trim(),
                email: email.trim().toLowerCase(),
            },
        });

        if (error) {
            console.error("Error updating user:", error);
            toast.error(`${error.status} - ${error.message}`);
            return false;
        }

        toast.success("Dados do usuário atualizados com sucesso!");
        await loadUsers();
        closeUserConfigModal();
        return true;
    };

    const updateRoles = async (selectedRoles: AppRole[]) => {
        if (!userForConfig) {
            toast.error("Nenhum usuário selecionado.");
            return false;
        }

        let rolesToSave: AppRole[];

        if (selectedRoles.includes("admin")) {
            rolesToSave = ["admin"];
        } else {
            const specializedRoles = selectedRoles.filter((role) =>
                role !== "admin"
            );

            rolesToSave =
                specializedRoles.length > 0
                    ? (specializedRoles as AppRole[])
                    : ["user"];

            if (!rolesToSave.includes("user")) {
                rolesToSave.unshift("user");
            }
        }

        const { error } = await authClient.admin.setRole({
            userId: userForConfig.id,
            role: rolesToSave,
        });

        if (error) {
            console.error("Error updating roles:", error);
            toast.error(`${error.status} - ${error.message}`);
            return false;
        }

        toast.success("Permissões atualizadas com sucesso!");
        await loadUsers();
        closeUserConfigModal();
        return true;
    };

    const openUserConfigModal = (user: UserWithRole, modal: UserConfigModal) => {
        setUserForConfig(user);

        if (modal === "roles") {
            setModalUserIsOpen(false);
            setModalRolesIsOpen(true);
            return;
        }

        setModalRolesIsOpen(false);
        setModalUserIsOpen(true);
    };

    const closeUserConfigModal = () => {
        setModalRolesIsOpen(false);
        setModalUserIsOpen(false);
        setUserForConfig(null);
    };

    useEffect(() => {
        loadUsers();
    }, []);

    return (
        <UsersContext.Provider
            value={{
                users,
                isLoadingUsers,
                modalIsOpen,
                setModalIsOpen,
                modalRolesIsOpen,
                setModalRolesIsOpen,
                modalUserIsOpen,
                setModalUserIsOpen,
                userForConfig,
                setUserForConfig,
                openUserConfigModal,
                closeUserConfigModal,
                loadUsers,
                newUser,
                updateUser,
                updateRoles,
            }}
        >
            {children}
        </UsersContext.Provider>
    );
}

export function useUsersContext() {
    const context = useContext(UsersContext);

    if (!context) {
        throw new Error("useUsersContext deve ser usado dentro de UsersProvider.");
    }

    return context;
}
