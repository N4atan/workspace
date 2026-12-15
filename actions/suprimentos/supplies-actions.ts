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

async function getAuthorizedSession(requiredRoute = "/home/suprimentos/painel") {
    const session = await auth.api.getSession({
        headers: await headers(),
    });

    if (!session) {
        return { session: null, error: "Usuário não autenticado!" };
    }

    if (!hasPermission(session.user.role, requiredRoute)) {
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

        revalidatePath('/home/suprimentos/painel');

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

export async function getSupplyById(id: string): Promise<ApiResponse<SuppliesType | null>> {
    try {
        const { session, error } = await getAuthorizedSession("/home/suprimentos/movimentar");
        if (!session) {
            return {
                success: false,
                message: error,
                data: null,
            };
        }

        const [item] = await db
            .select()
            .from(supplies)
            .where(eq(supplies.id, id));

        if (!item) {
            return {
                success: false,
                message: "Item não encontrado!",
                data: null,
            };
        }

        return {
            success: true,
            message: "Item carregado com sucesso!",
            data: item,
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

export async function createMovementLog(formData: FormData): Promise<ApiResponse<SuppliesLogType | null>> {
    try {
        const { session, error } = await getAuthorizedSession("/home/suprimentos/movimentar");
        if (!session) {
            return {
                success: false,
                message: error,
                data: null,
            };
        }

        const rawData = Object.fromEntries(formData);
        const qty = Number(rawData.quantity);
        const movType = rawData.mov_type === "ENTRADA" ? "ENTRADA" : "SAIDA";

        if (!Number.isFinite(qty) || qty <= 0) {
            return {
                success: false,
                message: "Informe uma quantidade válida maior que zero!",
                data: null,
            };
        }

        const [supply] = await db
            .select()
            .from(supplies)
            .where(eq(supplies.id, rawData.supplyId as string));

        if (!supply) {
            return {
                success: false,
                message: "Item não encontrado!",
                data: null,
            };
        }

        if (movType === "SAIDA" && supply.quantity < qty) {
            return {
                success: false,
                message: "Quantidade insuficiente em estoque!",
                data: null,
            };
        }

        const newQuantity = movType === 'ENTRADA'
            ? supply.quantity + qty
            : supply.quantity - qty;

        await db
            .update(supplies)
            .set({ quantity: newQuantity })
            .where(eq(supplies.id, supply.id));

        const payload: SuppliesLogType = {
            id: crypto.randomUUID(),
            userId: session.user.id,
            supplyId: supply.id,
            school: (rawData.school as string) || supply.school,
            mov_type: movType,
            quantity: qty,
            observation: (rawData.observation as string) || null,
        } as SuppliesLogType;

        await db.insert(suppliesLog).values(payload);

        revalidatePath('/home/suprimentos/painel');
        revalidatePath(`/home/suprimentos/movimentar/${supply.id}`);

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

        revalidatePath('/home/suprimentos/painel');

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
