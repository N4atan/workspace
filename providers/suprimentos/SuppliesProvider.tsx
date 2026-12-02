"use client"

import { ApiResponse } from "@/actions/agendamento/reservations-actions";
import { createMovementLog, createSupplier, deleteSupplier, getAllLogs, getAllSupplies, LogWithUserType, SuppliesLogType, SuppliesType } from "@/actions/suprimentos/supplies-actions";

import { createContext, useContext, useEffect, useState } from "react";
import toast from "react-hot-toast";


interface SuppliesContextType {
    cache: SuppliesType[],
    setCache: (r: SuppliesType[]) => void;
    cacheLog: LogWithUserType[],
    setCacheLog: (r: LogWithUserType[]) => void;
    isLoadingSupplies: boolean;
    loadSupplies: () => Promise<void>;
    onHandleNewSupplier: (e: React.FormEvent<HTMLFormElement>) => Promise<boolean>;
    onHandleMovimentar: (e: React.FormEvent<HTMLFormElement>) => Promise<boolean>;
    labelError: string;
    setLabelError: (s: string) => void;
    onHandleDeleteSupplier: (idItem: string) => Promise<boolean>;
}

const SuppliesContext = createContext<SuppliesContextType | null>(null);

export function SuppliesProvider({ children }: { children: React.ReactNode }) {
    const [cache, setCache] = useState<SuppliesType[]>([]);
    const [cacheLog, setCacheLog] = useState<LogWithUserType[]>([]);
    const [isLoadingSupplies, setIsLoadingSupplies] = useState<boolean>(true);
    const [labelError, setLabelError] = useState<string>('');


    const loadSupplies = async () => {
        toast.loading('Carregando Suprimentos', { id: 'loading-supplies' });

        try {
            const data: ApiResponse<SuppliesType[]> = await getAllSupplies();

            toast.dismiss('loading-supplies');

            if (!data.success) {
                toast.error(data.message);
                console.error(data.error || data.message);
                return;
            }

            toast.success(data.message);
            setCache(data.data || []);
        } finally {
            setIsLoadingSupplies(false);
        }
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

    const onHandleNewSupplier = async (e: React.FormEvent<HTMLFormElement>): Promise<boolean> => {
        e.preventDefault();
        const form = e.currentTarget;

        toast.loading('Registrando Item', { id: 'new-supplier' });

        const formData = new FormData(form);

        const data: ApiResponse<SuppliesType | null> = await createSupplier(formData);

        toast.dismiss('new-supplier');

        if (!data.success) {
            toast.error(data.message);
            console.error(data.error || data.message);
            return false;
        }

        toast.success(data.message);
        form.reset();
        await loadSupplies();
        return true;
    }

    const onHandleMovimentar = async (e: React.FormEvent<HTMLFormElement>): Promise<boolean> => {
        e.preventDefault();
        const form = e.currentTarget;

        toast.loading('Movimentando Item', { id: 'movimentar-item' });

        const formData = new FormData(form);

        const data: ApiResponse<SuppliesLogType | null> = await createMovementLog(formData);

        toast.dismiss('movimentar-item');

        if (!data.success) {
            toast.error(data.message);
            console.error(data.error || data.message);
            return false;
        }

        toast.success(data.message);
        form.reset();
        await Promise.all([loadSupplies(), loadLogs()]);
        return true;
    }

    const onHandleDeleteSupplier = async (idItem: string): Promise<boolean> => {
        
        toast.loading('Deletando Item', { id: 'delete-supplier' });

        
        const data: ApiResponse<SuppliesType | null> = await deleteSupplier(idItem);

        toast.dismiss('delete-supplier');

        if (!data.success) {
            toast.error(data.message);
            console.error(data.error || data.message);
            return false;
        }

        toast.success(data.message);
    
        await loadSupplies();
        await loadLogs();
        return true;
    }


    useEffect(() => {
        let active = true;

        const initializeSupplies = async () => {
            toast.loading('Carregando Suprimentos', { id: 'loading-supplies' });
            toast.loading('Carregando Logs', { id: 'loading-logs' });

            const [suppliesRes, logsRes] = await Promise.all([
                getAllSupplies(),
                getAllLogs(),
            ]);

            toast.dismiss('loading-supplies');
            toast.dismiss('loading-logs');

            if (!active) return;

            if (suppliesRes.success) {
                toast.success(suppliesRes.message);
                setCache(suppliesRes.data || []);
            } else {
                toast.error(suppliesRes.message);
                console.error(suppliesRes.error || suppliesRes.message);
            }

            if (logsRes.success) {
                toast.success(logsRes.message);
                setCacheLog(logsRes.data || []);
            } else {
                toast.error(logsRes.message);
                console.error(logsRes.error || logsRes.message);
            }

            setIsLoadingSupplies(false);
        };

        void initializeSupplies();

        return () => {
            active = false;
        };
    }, [])

    return (
        <SuppliesContext value={{ cache, setCache, isLoadingSupplies, loadSupplies, onHandleNewSupplier, onHandleMovimentar, labelError, setLabelError, cacheLog, setCacheLog, onHandleDeleteSupplier }}>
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
