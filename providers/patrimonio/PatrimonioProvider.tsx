"use client";


import { AssetWithRoom, BaseRoom, getAllAssets, getAllRooms } from "@/actions/patrimonio/assets-actions";
import { createContext, useContext, useState, useEffect, useRef } from "react";
import { Toaster, toast } from "react-hot-toast";



type PatrimonioProviderProps = {
    children: React.ReactNode;
}

interface PatrimonioProviderContext {
    salas: BaseRoom[];
    setSalas: (salas: BaseRoom[]) => void;

    bens: AssetWithRoom[];
    setBens: (bens: AssetWithRoom[]) => void;


    refreshBens: () => Promise<void>;
    refreshSalas: () => Promise<void>;


    isLoadingBens: boolean;
    isLoadingSalas: boolean;
}

const Context = createContext<PatrimonioProviderContext | null>(null);

export function PatrimonioProvider({ children }: PatrimonioProviderProps) {
    const [salas, setSalas] = useState<BaseRoom[]>([]);
    const [bens, setBens] = useState<AssetWithRoom[]>([]);
    
    const [isLoadingBens, setIsLoadingBens] = useState<boolean>(false);
    const [isLoadingSalas, setIsLoadingSalas] = useState<boolean>(false);
    

    useEffect(() => {
        refreshBens();
        refreshSalas();
    }, []);


    

    const refreshBens = async () => {
        setIsLoadingBens(true);
        await getAllAssets().then((res) => {
            setBens(res.data!);
        }).finally(() => {
            setIsLoadingBens(false);
        });
    };

    const refreshSalas = async () => {
        setIsLoadingSalas(true);
        await getAllRooms().then((res) => {
            setSalas(res.data!);
        }).finally(() => {
            setIsLoadingSalas(false);
        });
    };


    return (
        <Context.Provider value={{
            salas,
            setSalas,
            bens,
            setBens,
            refreshBens,
            refreshSalas,   
            isLoadingBens,
            isLoadingSalas     
        }}>
            {children}
        </Context.Provider>
    );
}

export const usePatrimonioProvider = () => {
    const context = useContext(Context);
    if (!context) {
        throw new Error("usePatrimonioProvider deve ser usado dentro de PatrimonioProvider");
    }
    return context;
};