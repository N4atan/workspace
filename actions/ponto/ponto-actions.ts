"use server";

import { db } from "@/src/db/sqlite";
import { timesheet } from "@/src/db/sqlite/schemas/schema";
import { auth } from "@/src/lib/better-auth/auth";
import { revalidatePath } from "next/cache";
import { headers } from "next/headers";
import { ApiResponse } from "../agendamento/reservations-actions";
import { and, eq } from "drizzle-orm";



async function getAuthorizedSession() {
    const session = await auth.api.getSession({
        headers: await headers(),
    });

    return { session };
}

export type BasePonto = typeof timesheet.$inferSelect;

export async function salvarPontoAction(formData: FormData): Promise<ApiResponse<BasePonto | null>> {
    try {
        const { session } = await getAuthorizedSession();
        if (!session) {
            return {
                success: false,
                message: 'Usuário não autenticado.',
                data: null,
            };
        }

        const rawData = Object.fromEntries(formData);
        const date = String(rawData.date ?? '').trim();

        if (!date) {
            return {
                success: false,
                message: 'Data inválida.',
                data: null,
            };
        }

        const existingPonto = await db
            .select({ id: timesheet.id })
            .from(timesheet)
            .where(
                and(
                    eq(timesheet.userId, session.user.id),
                    eq(timesheet.date, date)
                )
            )
            .limit(1);

        if (existingPonto.length > 0) {
            return {
                success: false,
                message: 'Já possui uma marcação no dia selecionado.',
                data: null,
            };
        }

        const payload: BasePonto = {
            id: crypto.randomUUID(),
            userId: session.user.id,
            ...rawData,
            date,
        } as BasePonto;

        await db.insert(timesheet).values(payload);

        revalidatePath('/home/ponto');

        return {
            success: true,
            message: 'Ponto Registrado!',
            data: payload,
        };
    } catch (error) {
        return {
            success: false,
            error: String(error),
            message: "Erro Interno!",
            data: null,
        };
    }
}


export async function getAllPontos(): Promise<ApiResponse<BasePonto[]>> {
    try {
        const { session } = await getAuthorizedSession();
        if (!session) {
            return {
                success: false,
                message: 'Usuário não autenticado.',
                data: [] as BasePonto[],
            };
        }


        const data = await db.select().from(timesheet).where(eq(timesheet.userId, session.user.id));

        return {
            data,
            message: 'Busca feita com Sucesso!',
            success: true,
        };
    } catch (error) {
        return {
            success: false,
            error: String(error),
            message: "Erro Interno!",
            data: [] as BasePonto[],
        };
    }
}


export async function deleteSupplier(idPonto: string): Promise<ApiResponse<BasePonto | null>> {
    try {
        const { session } = await getAuthorizedSession();
        if (!session) {
            return {
                success: false,
                message: 'Usuário não autenticado.',
                data: null,
            };
        }


        await db.delete(timesheet).where(
            and(
                eq(timesheet.userId, session.user.id),
                eq(timesheet.id, idPonto)
            )
        )

        revalidatePath('/ponto');

        return {
            success: true,
            message: 'Ponto removido!',
        };
    } catch (error) {
        return {
            success: false,
            error: String(error),
            message: "Erro Interno!",
            data: null,
        };
    }
}