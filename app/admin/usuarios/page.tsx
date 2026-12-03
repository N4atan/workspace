"use client";

import { UsersProvider } from "@/providers/admin/usuarios/UsersProvider";
import { TableUsers } from "./_components/TableUsers";
import { ModalNewUser } from "./_components/ModalNewUser";
import { ModalConfigRoles } from "./_components/ModalConfigRoles";
import { ModalConfigUser } from "./_components/ModalConfigUser";

export default function UsuariosPage() {
    return (
        <UsersProvider>
            <div>
                <h1 className="text-3xl font-bold">
                    Gestão de Usuários
                </h1>

                <p className="text-md capitalize opacity-70">
                    Um painel rápido com as principais informações dos usuários cadastrados no sistema.
                </p>
            </div>

            {/*
            * await authClient.admin.setRole({
                userId: "ID_DO_USUARIO",
                role: "user",
            }); 
            */}

            <TableUsers />
            <ModalNewUser />
            <ModalConfigUser />
            <ModalConfigRoles />
        </UsersProvider>
    );
}