"use server";

import { db } from "@/src/db/sqlite/index";
import { reservations } from "@/src/db/sqlite/schemas/schema";

import { isWithinInterval, parse } from "date-fns";
import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";


export type ApiResponse<T> = {
    success: boolean;
    message: string;
    data?: T;
    code?: number;
    error?: string;
}

export type ReservationType = typeof reservations.$inferInsert | typeof reservations.$inferSelect;


export async function createReservation(formData: FormData): Promise<ApiResponse<ReservationType | null>> {
    try {

        const rawData = Object.fromEntries(formData);

        const reservationByDay: ReservationType[] = await db.select().from(reservations).where(eq(reservations.date, rawData.date.toString()))

        if (hasScheduleConflict(reservationByDay, rawData.startAt.toString(), rawData.endAt.toString())) {
            return {
                success: false,
                message: 'A sala já está reservada neste período. Tente outro horário.',
                data: null,
                code: 0
            }
        }

        const payload: ReservationType = {
            id: crypto.randomUUID(),
            ...rawData
        } as ReservationType;

        const data = await db.insert(reservations).values(payload);

        revalidatePath('/')

        return {
            success: true,
            message: 'Sala Reservada!',
            data: payload
        }

    } catch (error) {
        return {
            success: false,
            error: String(error),
            message: "Erro Interno!",
            data: null
        }
    }
}

export async function getAllReservations(): Promise<ApiResponse<ReservationType[]>> {
    try {

        const data = await db.select().from(reservations).all();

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


function hasScheduleConflict(
    reservationsByDay: ReservationType[],
    newStartAt: string,
    newEndAt: string
): boolean {
    const referenceDate = new Date();
    const newStart = parse(newStartAt, 'HH:mm', referenceDate);
    const newEnd = parse(newEndAt, 'HH:mm', referenceDate);

    return reservationsByDay.some((r) => {
        const existingStart = parse(r.startAt, 'HH:mm', referenceDate);
        const existingEnd = parse(r.endAt, 'HH:mm', referenceDate);

        // Verifica sobreposição real permitindo reservas seguidas (ex.: termina 10:00 e outra começa 10:00)
        return newStart < existingEnd && newEnd > existingStart;
    });
}