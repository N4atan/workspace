"use server";

import { ApiResponse } from "@/actions/agendamento/reservations-actions";
import { db } from "@/src/db/sqlite"
import { user } from "@/src/db/sqlite/schemas/schema"

export type BaseUser = typeof user.$inferSelect;

export async function getAllUsers(): Promise<ApiResponse<BaseUser[]>> {
    try {

        const data = await db.select().from(user).all();

        return {
            data,
            message: 'Busca feita com Sucesso!',
            success: true,
        }

    } catch (error) {
        return {
            success: false,
            error: String(error),
            message: "Erro Interno!",
            data: []
        }
    }
}