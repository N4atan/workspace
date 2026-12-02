"use client";

import { Box } from "lucide-react";
import { useRef, useState, type FormEvent } from "react";
import { SUPPLY_CATEGORIES, SUPPLY_MEASURES, SUPPLY_SCHOOLS } from "./constants";
import { SupplyModalShell } from "./SupplyModalShell";

interface NewSupplyModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSubmit: (e: FormEvent<HTMLFormElement>) => Promise<boolean>;
}

export function NewSupplyModal({
    isOpen,
    onClose,
    onSubmit,
}: NewSupplyModalProps) {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const formRef = useRef<HTMLFormElement>(null);

    const handleClose = () => {
        if (isSubmitting) return;
        formRef.current?.reset();
        onClose();
    };

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        if (isSubmitting) {
            e.preventDefault();
            return;
        }

        setIsSubmitting(true);
        const success = await onSubmit(e);
        setIsSubmitting(false);

        if (success) {
            onClose();
        }
    };

    return (
        <SupplyModalShell
            isOpen={isOpen}
            onClose={handleClose}
            title="Cadastro de Suprimento"
            icon={<Box size={18} className="text-[#F26522]" />}
            isSubmitting={isSubmitting}
            footer={
                <>
                    <button
                        type="button"
                        onClick={handleClose}
                        disabled={isSubmitting}
                        className="btn btn-sm bg-gray-100 hover:bg-gray-200 text-gray-700 border-none"
                    >
                        Cancelar
                    </button>
                    <button
                        form="form-new-supplier"
                        type="submit"
                        disabled={isSubmitting}
                        className="btn btn-sm bg-[#F26522] hover:bg-[#d95318] text-white border-none shadow"
                    >
                        {isSubmitting ? "Salvando..." : "Salvar Item"}
                    </button>
                </>
            }
        >
            <form
                ref={formRef}
                id="form-new-supplier"
                className="space-y-4"
                onSubmit={handleSubmit}
            >
                <div>
                    <label
                        htmlFor="name"
                        className="block text-xs font-semibold uppercase text-base-content/60 mb-1"
                    >
                        Nome do Item
                    </label>
                    <input
                        id="name"
                        name="name"
                        type="text"
                        placeholder="Ex: Resma Papel A4 75g"
                        required
                        className="input input-sm input-bordered w-full text-sm focus:outline-none focus:ring-2 focus:ring-[#003366] bg-base-100"
                    />
                </div>

                <div>
                    <label
                        htmlFor="category"
                        className="block text-xs font-semibold uppercase text-base-content/60 mb-1"
                    >
                        Tipo de Suprimento
                    </label>
                    <select
                        id="category"
                        name="category"
                        required
                        defaultValue=""
                        className="select select-sm select-bordered w-full text-sm focus:outline-none focus:ring-2 focus:ring-[#003366] bg-base-100"
                    >
                        <option value="" disabled>
                            Selecione a categoria...
                        </option>
                        {SUPPLY_CATEGORIES.map((cat) => (
                            <option key={cat.value} value={cat.value}>
                                {cat.value}
                            </option>
                        ))}
                    </select>
                </div>

                <div>
                    <label
                        htmlFor="school"
                        className="block text-xs font-semibold uppercase text-base-content/60 mb-1"
                    >
                        Qual a escola?
                    </label>
                    <select
                        id="school"
                        name="school"
                        required
                        defaultValue=""
                        className="select select-sm select-bordered w-full text-sm focus:outline-none focus:ring-2 focus:ring-[#003366] bg-base-100"
                    >
                        <option value="" disabled>
                            Selecione a escola...
                        </option>
                        {SUPPLY_SCHOOLS.map((school) => (
                            <option key={school.value} value={school.value}>
                                {school.shortLabel}
                            </option>
                        ))}
                    </select>
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label
                            htmlFor="quantity"
                            className="block text-xs font-semibold uppercase text-base-content/60 mb-1"
                        >
                            Quantidade
                        </label>
                        <input
                            id="quantity"
                            name="quantity"
                            type="number"
                            placeholder="0"
                            min="0"
                            required
                            className="input input-sm input-bordered w-full text-sm focus:outline-none focus:ring-2 focus:ring-[#003366] bg-base-100"
                        />
                    </div>
                    <div>
                        <label
                            htmlFor="measure"
                            className="block text-xs font-semibold uppercase text-base-content/60 mb-1"
                        >
                            Un. Medida
                        </label>
                        <select
                            id="measure"
                            name="measure"
                            required
                            defaultValue=""
                            className="select select-sm select-bordered w-full text-sm focus:outline-none focus:ring-2 focus:ring-[#003366] bg-base-100"
                        >
                            <option value="" disabled>
                                Selecione...
                            </option>
                            {SUPPLY_MEASURES.map((measure) => (
                                <option key={measure.value} value={measure.value}>
                                    {measure.label}
                                </option>
                            ))}
                        </select>
                    </div>
                </div>
            </form>
        </SupplyModalShell>
    );
}
