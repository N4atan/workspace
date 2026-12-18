"use server"

import { assets, rooms } from "@/src/db/sqlite/schemas/schema";
import { auth } from "@/src/lib/better-auth/auth";
import { hasPermission } from "@/src/lib/permissions";
import { headers } from "next/headers";
import { ApiResponse } from "../agendamento/reservations-actions";
import { eq, getTableColumns } from "drizzle-orm";
import { db } from "@/src/db/sqlite";


export type BaseAsset = typeof assets.$inferSelect;
export type BaseRoom = typeof rooms.$inferSelect;

export type AssetWithRoom = BaseAsset & {
    room: BaseRoom
}

async function getAuthorizedSession(requiredRoute = "/home/patrimonio") {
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


export async function getAllAssets(): Promise<ApiResponse<AssetWithRoom[]>> {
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
                ...getTableColumns(assets),
                room: getTableColumns(rooms),
            })
            .from(assets)
            .innerJoin(rooms, eq(assets.roomId, rooms.id))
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

export async function getAllRooms(): Promise<ApiResponse<BaseRoom[]>> {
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
            .select()
            .from(rooms)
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

export async function getRoomByName(name: string): Promise<ApiResponse<BaseRoom | null>> {
    try {
        const { session, error } = await getAuthorizedSession();
        if (!session) {
            return {
                success: false,
                message: error,
                data: null,
            };
        }

        const [room] = await db
            .select()
            .from(rooms)
            .where(
                eq(rooms.name, name)
            );

        if (!room) {
            return {
                success: false,
                message: "Sala não encontrada!",
                data: null,
            };
        }

        return {
            data: room,
            message: 'Sala Encontrada!',
            success: true,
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

export async function createAsset(formData: FormData): Promise<ApiResponse<BaseAsset | null>> {
    try {
        const { session, error } = await getAuthorizedSession();
        if (!session) {
            return {
                success: false,
                message: '',
                data: null,
            };
        }


        const rawData = Object.fromEntries(formData);
        const roomName = String(rawData.roomName);

        const [room] = await db
            .select()
            .from(rooms)
            .where(
                eq(rooms.name, roomName)
            );

        if (!room) {
            return {
                success: false,
                message: 'Sala não Encontrada!',
                data: null,
            };
        }

        const payload: BaseAsset = {
            roomId: room.id,
            ...rawData,
        } as BaseAsset;

        await db.insert(assets).values(payload);

        return {
            success: true,
            message: 'Bem Cadastrado!',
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