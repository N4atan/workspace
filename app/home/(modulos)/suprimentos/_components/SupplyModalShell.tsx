"use client";

import { X } from "lucide-react";
import { useEffect, type ReactNode } from "react";

interface SupplyModalShellProps {
    isOpen: boolean;
    onClose: () => void;
    title: string;
    icon: ReactNode;
    isSubmitting?: boolean;
    footer: ReactNode;
    children: ReactNode;
}

export function SupplyModalShell({
    isOpen,
    onClose,
    title,
    icon,
    isSubmitting = false,
    footer,
    children,
}: SupplyModalShellProps) {
    useEffect(() => {
        if (!isOpen) return;

        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape" && !isSubmitting) {
                onClose();
            }
        };

        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [isOpen, isSubmitting, onClose]);

    const handleSafeClose = () => {
        if (!isSubmitting) {
            onClose();
        }
    };

    return (
        <div
            className={`modal modal-bottom sm:modal-middle no-print 
                ${isOpen ? "modal-open" : ""}
            `}
            role="dialog"
            aria-modal={isOpen}
            aria-hidden={!isOpen}
        >
            <div className="modal-box max-w-md bg-base-100 p-6">
                <button
                    type="button"
                    onClick={handleSafeClose}
                    disabled={isSubmitting}
                    aria-label="Fechar modal"
                    className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2 text-base-content/50 hover:text-base-content"
                >
                    <X size={18} />
                </button>

                <h3 className="font-bold text-base flex items-center gap-2 text-base-content mb-6">
                    {icon}
                    {title}
                </h3>

                {children}

                <div className="modal-action border-t border-base-300 pt-4 mt-6">
                    {footer}
                </div>
            </div>

            <button
                type="button"
                className="modal-backdrop"
                onClick={handleSafeClose}
                aria-label="Fechar modal"
            />
        </div>
    );
}
