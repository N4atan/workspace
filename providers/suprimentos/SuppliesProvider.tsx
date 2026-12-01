"use client"

import { ApiResponse, createReservation, getAllReservations, ReservationType } from "@/actions/agendamento/reservations-actions";
import { createMovementLog, createSupplier, getAllLogs, getAllSupplies, LogWithUserType, SuppliesLogType, SuppliesType } from "@/actions/suprimentos/supplies-actions";

import { createContext, useContext, useEffect, useState } from "react";
import toast from "react-hot-toast";


interface SuppliesContextType {
    cache: SuppliesType[],
    setCache: (r: SuppliesType[]) => void;
    cacheLog: LogWithUserType[],
    setCacheLog: (r: LogWithUserType[]) => void;
    loadSupplies: () => void;
    onHandleNewSupplier: (e: React.FormEvent<HTMLFormElement>) => void;
    onHandleMovimentar: (e: React.FormEvent<HTMLFormElement>) => void;
    labelError: string;
    setLabelError: (s: string) => void;
}

const SuppliesContext = createContext<SuppliesContextType | null>(null);

export function SuppliesProvider({ children }: { children: React.ReactNode }) {
    const [cache, setCache] = useState<SuppliesType[]>([]);
    const [cacheLog, setCacheLog] = useState<LogWithUserType[]>([]);
    const [labelError, setLabelError] = useState<string>('');


    const loadSupplies = async () => {
        toast.loading('Carregando Reservas', { id: 'loading-supplies' });

        const data: ApiResponse<SuppliesType[]> = await getAllSupplies();

        toast.dismiss('loading-supplies');

        if (!data.success) {
            toast.error(data.message);
            console.error(data.error || data.message);
            return;
        }

        toast.success(data.message);
        setCache(data.data || []);
    }

    const loadLogs = async () => {
        toast.loading('Carregando Logs', { id: 'loading-logs' });

        const data: ApiResponse<LogWithUserType[]> = await getAllLogs();

        toast.dismiss('loading-logs');

        if (!data.success) {
            toast.error(data.message);
            console.error(data.error || data.message);
            return;
        }

        toast.success(data.message);
        setCacheLog(data.data || []);
    }

    const onHandleNewSupplier = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const form = e.currentTarget;

        toast.loading('Registrando Item', { id: 'new-supplier' });

        const formData = new FormData(form);

        const data: ApiResponse<SuppliesType | null> = await createSupplier(formData);

        toast.dismiss('new-supplier');

        if (!data.success) {
            toast.error(data.message);
            console.error(data.error || data.message);
            return;
        }

        toast.success(data.message);
        form.reset();
        loadSupplies();
    }

    const onHandleMovimentar = async (e: React.FormEvent<HTMLFormElement>) => {
        
        e.preventDefault();
        const form = e.currentTarget;
        
        toast.loading('Movimentando Item', { id: 'movimentar-item' });
        
        const formData = new FormData(form);
        

        const data: ApiResponse<SuppliesLogType | null> = await createMovementLog(formData);

        toast.dismiss('movimentar-item');

        if (!data.success) {
            toast.error(data.message);
            console.error(data.error || data.message);
            return;
        }

        toast.success(data.message);
        form.reset();
        loadSupplies();
    }

    useEffect(() => {
        loadSupplies();
        loadLogs();
    }, [])

    return (
        <SuppliesContext value={{ cache, setCache, loadSupplies, onHandleNewSupplier, onHandleMovimentar, labelError, setLabelError, cacheLog, setCacheLog }}>
            {children}
        </SuppliesContext>
    )
}

export function useSuppliesContext() {
    const context = useContext(SuppliesContext);

    if (!context) {
        throw new Error("useSuppliesContext must be used within SuppliesProvider");
    }
    return context;
}