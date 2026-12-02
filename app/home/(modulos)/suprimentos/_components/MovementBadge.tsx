import { Box, Minus, Plus, Trash2, type LucideIcon } from "lucide-react";

const MOVEMENT_BADGE_MAP: Record<
    string,
    { label: string; className: string; Icon: LucideIcon }
> = {
    ENTRADA: {
        label: "ENTRADA",
        className: "badge-success",
        Icon: Plus,
    },
    SAIDA: {
        label: "SAÍDA",
        className: "badge-error",
        Icon: Minus,
    },
    CADASTRO: {
        label: "CADASTRO",
        className: "badge-neutral",
        Icon: Box,
    },
    DELETADO: {
        label: "DELETADO",
        className: "badge-neutral",
        Icon: Trash2,
    },
};

interface MovementBadgeProps {
    type: string;
}

export function MovementBadge({ type }: MovementBadgeProps) {
    const config = MOVEMENT_BADGE_MAP[type];

    if (!config) {
        return (
            <span className="badge badge-soft badge-neutral text-xs font-semibold">
                {type}
            </span>
        );
    }

    const { label, className, Icon } = config;

    return (
        <span className={`badge badge-soft ${className} text-xs font-semibold`}>
            <Icon size={12} className="mr-1" /> {label}
        </span>
    );
}
