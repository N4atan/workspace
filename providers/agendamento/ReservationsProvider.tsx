"use client"

import { ApiResponse, createReservation, getAllReservations, ReservationType } from "@/actions/agendamento/reservations-actions";

import { createContext, useContext, useEffect, useState } from "react";
import toast from "react-hot-toast";


interface ReservationsContextType {
    cache: ReservationType[],
    setCache: (r: ReservationType[]) => void;
    loadReservations: () => void;
    onHandleNewReservation: (e: React.FormEvent<HTMLFormElement>) => void;
    labelError: string;
    setLabelError: (s: string) => void;
}

const ReservationContext = createContext<ReservationsContextType | null>(null);

export function ReservationProvider({ children }: { children: React.ReactNode }) {
    const [cache, setCache] = useState<ReservationType[]>([]);
    const [labelError, setLabelError] = useState<string>('');

    const loadReservations = async () => {
        toast.loading('Carregando Reservas', { id: 'loading-reservation' });

        const data: ApiResponse<ReservationType[]> = await getAllReservations();

        toast.dismiss('loading-reservation');

        if (!data.success) {
            toast.error(data.message);
            console.error(data.error || data.message);
            return;
        }

        toast.success(data.message);
        setCache(data.data || []);
    }

    const onHandleNewReservation = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const form = e.currentTarget;
        
        toast.loading('Criando Reserva', { id: 'new-reservation' });

        const formData = new FormData(form);

        const data: ApiResponse<ReservationType | null> = await createReservation(formData);

        toast.dismiss('new-reservation');

        // Código de erro customizavel para conflito de horários
        if (!data.success && data.code == 0) {
            setLabelError(data.message);
            console.error(data.error || data.message);
            return;
        }

        if (!data.success) {
            toast.error(data.message);
            console.error(data.error || data.message);
            return;
        }

        toast.success(data.message);
        form.reset();
        loadReservations();
    }

    useEffect(() => {
        loadReservations();
    }, [])

    return (
        <ReservationContext value={{ cache, setCache, loadReservations, onHandleNewReservation, labelError, setLabelError }}>
            {children}
        </ReservationContext>
    )
}

export function useReservationsContext() {
    const context = useContext(ReservationContext);

    if (!context) {
        throw new Error("useReservationsContext must be used within Reservation");
    }
    return context;
}