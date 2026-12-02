import { SuppliesType } from "@/actions/suprimentos/supplies-actions";
import { Box, Boxes, Tags, TriangleAlert, type LucideIcon } from "lucide-react";
import { LOW_STOCK_LIMIT, SUPPLY_CATEGORIES } from "./constants";

interface SuppliesStatsProps {
    supplies: SuppliesType[];
}

interface StatCardItem {
    title: string;
    value: number | string;
    borderColor: string;
    iconBg: string;
    Icon: LucideIcon;
}

export function SuppliesStats({ supplies }: SuppliesStatsProps) {
    const totalUnits = supplies.reduce((acc, item) => acc + item.quantity, 0).toFixed();
    const lowStockCount = supplies.reduce(
        (acc, item) => (item.quantity < LOW_STOCK_LIMIT ? acc + 1 : acc),
        0
    );

    const stats: StatCardItem[] = [
        {
            title: "Total de Itens",
            value: supplies.length,
            borderColor: "border-l-[#003366]",
            iconBg: "bg-blue-50 text-[#003366]",
            Icon: Boxes,
        },
        {
            title: "Tipos de Suprimento",
            value: SUPPLY_CATEGORIES.length,
            borderColor: "border-l-[#F26522]",
            iconBg: "bg-orange-50 text-[#F26522]",
            Icon: Tags,
        },
        {
            title: "Qtd. Total Unidades",
            value: totalUnits,
            borderColor: "border-l-emerald-500",
            iconBg: "bg-emerald-50 text-emerald-600",
            Icon: Box,
        },
        {
            title: "Alertas (Baixo Estoque)",
            value: lowStockCount,
            borderColor: "border-l-amber-500",
            iconBg: "bg-amber-50 text-amber-600",
            Icon: TriangleAlert,
        },
    ];

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {stats.map(({ title, value, borderColor, iconBg, Icon }) => (
                <div
                    key={title}
                    className={`stat bg-base-100 rounded-xl shadow-sm border border-base-300 border-l-4 ${borderColor}`}
                >
                    <div className="stat-title text-xs font-semibold text-base-content/60 uppercase tracking-wider">
                        {title}
                    </div>
                    <div className="stat-value text-2xl text-base-content">{value}</div>
                    <div
                        className={`stat-figure w-12 h-12 rounded-full ${iconBg} flex items-center justify-center`}
                    >
                        <Icon size={22} />
                    </div>
                </div>
            ))}
        </div>
    );
}
