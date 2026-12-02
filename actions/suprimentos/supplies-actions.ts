"use server";
import { desc, eq, getTableColumns } from "drizzle-orm";
import { db } from "@/src/db/sqlite";
import { supplies, suppliesLog, user } from "@/src/db/sqlite/schemas/schema";
import { auth } from "@/src/lib/better-auth/auth";
import { hasPermission } from "@/src/lib/permissions";
import { revalidatePath } from "next/cache";
import { headers } from "next/headers";
import { ApiResponse } from "../agendamento/reservations-actions";

export type SuppliesType = typeof supplies.$inferInsert | typeof supplies.$inferSelect;
export type SuppliesLogType = typeof suppliesLog.$inferInsert | typeof suppliesLog.$inferSelect;

export type LogWithUserType = SuppliesLogType & {
    user: {
        id: string;
        name: string;
        email: string;
    };
    supply: SuppliesType;
};

async function getAuthorizedSession() {
    const session = await auth.api.getSession({
        headers: await headers(),
    });

    if (!session) {
        return { session: null, error: "Usuário não autenticado!" };
    }

    if (!hasPermission(session.user.role, "/home/suprimentos")) {
        return { session: null, error: "Você não tem permissão!" };
    }

    return { session, error: null };
}

export async function createSupplier(formData: FormData): Promise<ApiResponse<SuppliesType | null>> {
    try {
        const { session, error } = await getAuthorizedSession();
        if (!session) {
            return {
                success: false,
                message: error,
                data: null,
            };
        }

        const rawData = Object.fromEntries(formData);

        const payload: SuppliesType = {
            id: crypto.randomUUID(),
            userId: session.user.id,
            ...rawData,
        } as SuppliesType;

        await db.insert(supplies).values(payload);

        revalidatePath('/home/suprimentos');

        return {
            success: true,
            message: 'Item Cadastrado!',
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

export async function getAllSupplies(): Promise<ApiResponse<SuppliesType[]>> {
    try {
        const { session, error } = await getAuthorizedSession();
        if (!session) {
            return {
                success: false,
                message: error,
                data: [],
            };
        }

        const data = await db.select().from(supplies).all();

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
            data: [],
        };
    }
}

export async function createMovementLog(formData: FormData): Promise<ApiResponse<SuppliesLogType | null>> {
    try {
        const { session, error } = await getAuthorizedSession();
        if (!session) {
            return {
                success: false,
                message: error,
                data: null,
            };
        }

        const rawData = Object.fromEntries(formData);

        const [supply] = await db
            .select()
            .from(supplies)
            .where(eq(supplies.id, rawData.supplyId as string));

        const newQuantity = rawData.mov_type === 'ENTRADA'
            ? supply.quantity + Number(rawData.quantity)
            : supply.quantity - Number(rawData.quantity);

        await db
            .update(supplies)
            .set({ quantity: newQuantity })
            .where(eq(supplies.id, supply.id));

        const payload: SuppliesLogType = {
            id: crypto.randomUUID(),
            userId: session.user.id,
            supplyId: supply.id,
            ...rawData,
        } as SuppliesLogType;

        await db.insert(suppliesLog).values(payload);

        revalidatePath('/home/suprimentos');

        return {
            success: true,
            message: 'Movimentação Registrada!',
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

export async function getAllLogs(): Promise<ApiResponse<LogWithUserType[]>> {
    try {
        const { session, error } = await getAuthorizedSession();
        if (!session) {
            return {
                success: false,
                message: error,
                data: [],
            };
        }

        const data = await db
            .select({
                ...getTableColumns(suppliesLog),
                user: {
                    id: user.id,
                    name: user.name,
                    email: user.email,
                },
                supply: getTableColumns(supplies),
            })
            .from(suppliesLog)
            .innerJoin(user, eq(suppliesLog.userId, user.id))
            .innerJoin(supplies, eq(suppliesLog.supplyId, supplies.id))
            .orderBy(desc(suppliesLog.createdAt))
            .all();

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
            data: [],
        };
    }
}

export async function deleteSupplier(idItem: string): Promise<ApiResponse<SuppliesType | null>> {
    try {
        const { session, error } = await getAuthorizedSession();
        if (!session) {
            return {
                success: false,
                message: error,
                data: null,
            };
        }

        await db.delete(supplies).where(eq(supplies.id, idItem));

        revalidatePath('/home/suprimentos');

        return {
            success: true,
            message: 'Item removido!',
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
