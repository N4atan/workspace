"use client";

import { useSuppliesContext } from "@/providers/suprimentos/SuppliesProvider";
import { format } from "date-fns";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import { MoveSupplyModal } from "../_components/MoveSupplyModal";
import { NewSupplyModal } from "../_components/NewSupplyModal";
import { SuppliesHistory } from "../_components/SuppliesHistory";
import { SuppliesStats } from "../_components/SuppliesStats";
import { SuppliesTable } from "../_components/SuppliesTable";
import { SuppliesToolbar } from "../_components/SuppliesToolbar";
import { Delete } from "lucide-react";
import { DeleteModal } from "../_components/DeleteModal";

export default function EstoquePage() {
    const router = useRouter();
    const pathname = usePathname();
    const searchParams = useSearchParams();

    const [schoolSelected, setSchoolSelected] = useState<string>("Unisinos");
    const [searchTerm, setSearchTerm] = useState<string>("");
    const [filters, setFilters] = useState<string[]>([]);
    const [selectedMonth, setSelectedMonth] = useState<string>("");
    const [isNewModalOpen, setIsNewModalOpen] = useState<boolean>(false);

    const {
        onHandleNewSupplier,
        cache,
        isLoadingSupplies,
        onHandleMovimentar,
        cacheLog,
    } = useSuppliesContext();

    const handleFilterChange = (category: string, isChecked: boolean) => {
        setFilters((prev) =>
            isChecked ? [...prev, category] : prev.filter((item) => item !== category)
        );
    };

    const filteredSupplies = useMemo(() => {
        const normalizedSearch = searchTerm.trim().toLowerCase();

        return cache.filter((item) => {
            if (schoolSelected && item.school !== schoolSelected) return false;
            if (filters.length > 0 && !filters.includes(item.category)) return false;
            if (
                normalizedSearch &&
                !item.name.toLowerCase().includes(normalizedSearch) &&
                !item.category.toLowerCase().includes(normalizedSearch)
            ) {
                return false;
            }
            return true;
        });
    }, [cache, schoolSelected, filters, searchTerm]);

    const filteredLogs = useMemo(() => {
        return cacheLog.filter((log) => {
            if (schoolSelected && log.school !== schoolSelected) return false;
            if (selectedMonth) {
                if (!log.createdAt) return false;
                if (format(new Date(log.createdAt), "yyyy-MM") !== selectedMonth) {
                    return false;
                }
            }
            return true;
        });
    }, [cacheLog, schoolSelected, selectedMonth]);

    const selectedItemId = searchParams.get("movimentar");
    const selectedItem = useMemo(
        () => cache.find((item) => item.id === selectedItemId) ?? null,
        [cache, selectedItemId]
    );

    const handleOpenMovimentarItem = (id: string) => {
        const params = new URLSearchParams(searchParams.toString());
        params.set("movimentar", id);
        router.push(`${pathname}?${params.toString()}`, { scroll: false });
    };

    const handleCloseMovimentarItem = () => {
        const params = new URLSearchParams(searchParams.toString());
        params.delete("movimentar");
        const query = params.toString();
        router.push(query ? `${pathname}?${query}` : pathname, { scroll: false });
    };

    return (
        <>
            <SuppliesToolbar
                schoolSelected={schoolSelected}
                onSchoolChange={setSchoolSelected}
                searchTerm={searchTerm}
                onSearchChange={setSearchTerm}
                filters={filters}
                onToggleFilter={handleFilterChange}
                onClearFilters={() => setFilters([])}
                onOpenNewItem={() => setIsNewModalOpen(true)}
            />

            <section className="max-w-6xl w-full mx-auto px-4 py-6 space-y-6">
                <SuppliesStats supplies={filteredSupplies} />
                <SuppliesTable
                    supplies={filteredSupplies}
                    schoolSelected={schoolSelected}
                    isLoading={isLoadingSupplies}
                    onMovimentarItem={handleOpenMovimentarItem}
                />
            </section>

            <SuppliesHistory
                logs={filteredLogs}
                schoolSelected={schoolSelected}
                selectedMonth={selectedMonth}
                onMonthChange={setSelectedMonth}
            />

            <NewSupplyModal
                isOpen={isNewModalOpen}
                onClose={() => setIsNewModalOpen(false)}
                onSubmit={onHandleNewSupplier}
            />

            <MoveSupplyModal
                isOpen={selectedItemId !== null}
                item={selectedItem}
                isLoadingItem={isLoadingSupplies}
                schoolSelected={schoolSelected}
                onClose={handleCloseMovimentarItem}
                onSubmit={onHandleMovimentar}
            />

            
        </>
    );
}
